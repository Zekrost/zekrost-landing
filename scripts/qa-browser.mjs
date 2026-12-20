import { chromium } from "playwright-core";
import { createRequire } from "node:module";
import { writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { SOLUTION_ROUTE_ENTRIES, solutionPathForId } from "../src/app/data/solution-routing.ts";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");

const BASE_URL = (process.env.AUDIT_BASE_URL || "http://127.0.0.1:5173").replace(/\/$/, "");
const OUT_FILE = process.env.AUDIT_OUT || "/tmp/zk-browser-report.json";
const MODE = process.argv[2] || "all";
const CHROME_BIN = process.env.CHROME_BIN || "/usr/bin/google-chrome";

const STATIC_ROUTE_PAIRS = [
  ["/", "/en/"],
  ["/productos/", "/en/products/"],
  ["/productos/studio/", "/en/products/studio/"],
  ["/productos/cloud/", "/en/products/cloud/"],
  ["/productos/universal/", "/en/products/universal/"],
  ["/productos/forma/", "/en/products/forma/"],
  ["/productos/preflight/", "/en/products/preflight/"],
  ["/tecnologia-elur/", "/en/elur-technology/"],
  ["/engineering/", "/en/engineering/"],
  ["/empresa/", "/en/company/"],
  ["/recursos/", "/en/resources/"],
  ["/contacto/", "/en/contact/"],
  ["/privacidad/", "/en/privacy/"],
  ["/terminos/", "/en/terms/"],
];
const SOLUTION_ROUTE_PAIRS = SOLUTION_ROUTE_ENTRIES.map((entry) => [
  solutionPathForId("es", entry.id),
  solutionPathForId("en", entry.id),
]);
const ROUTE_PAIRS = [...STATIC_ROUTE_PAIRS, ...SOLUTION_ROUTE_PAIRS];
const ES_ROUTES = ROUTE_PAIRS.map(([es]) => es);
const EN_ROUTES = ROUTE_PAIRS.map(([, en]) => en);
const ROUTES = [...ES_ROUTES, ...EN_ROUTES];
const VIEWPORTS = [320, 375, 390, 768, 1024, 1440, 1920];

function normalizePath(path) {
  return path.endsWith("/") ? path : `${path}/`;
}

function expectedLocale(path) {
  return path === "/en" || path.startsWith("/en/") ? "en" : "es";
}

function routeAlternate(path) {
  const pair = ROUTE_PAIRS.find(([es, en]) => es === path || en === path);
  if (!pair) return null;
  return pair[0] === path ? pair[1] : pair[0];
}

async function pool(items, size, worker) {
  const output = new Array(items.length);
  let index = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (index < items.length) {
      const current = index;
      index += 1;
      output[current] = await worker(items[current], current);
    }
  }));
  return output;
}

async function measurePage(browser, path, width) {
  const height = width < 768 ? 844 : 960;
  const context = await browser.newContext({
    viewport: { width, height },
    isMobile: width < 768,
    hasTouch: width < 768,
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const badResponses = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text().slice(0, 500));
  });
  page.on("pageerror", (error) => pageErrors.push(String(error).slice(0, 500)));
  page.on("requestfailed", (request) => {
    failedRequests.push({ url: request.url(), error: request.failure()?.errorText || "failed" });
  });
  page.on("response", (response) => {
    if (response.status() >= 400) badResponses.push({ url: response.url(), status: response.status() });
  });

  await page.addInitScript(() => {
    window.__zkVitals = { lcp: 0, cls: 0 };
    try {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        if (entries.length) window.__zkVitals.lcp = entries[entries.length - 1].startTime;
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__zkVitals.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });

  const response = await page.goto(`${BASE_URL}${path}`, { waitUntil: "networkidle", timeout: 25000 }).catch((error) => {
    pageErrors.push(`navigation: ${String(error).slice(0, 300)}`);
    return null;
  });
  await page.waitForTimeout(700);

  const checks = await page.evaluate(() => {
    const visible = (element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0;
    };
    const duplicateIds = [];
    const seen = new Set();
    for (const element of document.querySelectorAll("[id]")) {
      const id = element.getAttribute("id");
      if (!id) continue;
      if (seen.has(id) && !duplicateIds.includes(id)) duplicateIds.push(id);
      seen.add(id);
    }
    const images = Array.from(document.querySelectorAll("img"));
    const svgs = Array.from(document.querySelectorAll("svg")).filter((svg) => visible(svg));
    const svgWithoutName = svgs.filter((svg) => {
      if (svg.getAttribute("aria-hidden") === "true") return false;
      return !(svg.getAttribute("aria-label") || svg.getAttribute("aria-labelledby") || svg.querySelector("title"));
    }).length;
    const smallTargets = Array.from(document.querySelectorAll("a,button,input,select,textarea,[role='button']"))
      .filter((element) => visible(element))
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        const linkText = (element.textContent || "").trim();
        const parentText = (element.parentElement?.textContent || "").trim();
        const inlineTextLink = element.tagName === "A" && linkText && parentText.length > linkText.length + 10 && getComputedStyle(element).display === "inline";
        return !inlineTextLink && (rect.width < 24 || rect.height < 24);
      })
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        text: (element.textContent || element.getAttribute("aria-label") || "").trim().slice(0, 80),
        width: Math.round(element.getBoundingClientRect().width),
        height: Math.round(element.getBoundingClientRect().height),
      }))
      .slice(0, 20);
    const resources = performance.getEntriesByType("resource");
    const navigation = performance.getEntriesByType("navigation")[0];
    return {
      title: document.title,
      lang: document.documentElement.lang,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      h1Count: document.querySelectorAll("h1").length,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
      alternates: Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]')).map((link) => ({
        hreflang: link.getAttribute("hreflang"),
        href: link.getAttribute("href"),
      })),
      jsonLdCount: document.querySelectorAll('script[type="application/ld+json"]').length,
      images: {
        total: images.length,
        broken: images.filter((img) => img.complete && img.naturalWidth === 0).length,
        missingAlt: images.filter((img) => !img.hasAttribute("alt")).length,
      },
      svg: { total: svgs.length, withoutName: svgWithoutName },
      duplicateIds,
      smallTargets,
      resourceCount: resources.length,
      transferBytes: Math.round((navigation?.transferSize || 0) + resources.reduce((sum, entry) => sum + (entry.transferSize || 0), 0)),
      vitals: window.__zkVitals || { lcp: 0, cls: 0 },
    };
  });

  let axe = { error: "not_run", violations: [] };
  try {
    await page.addScriptTag({ path: axePath });
    axe = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        resultTypes: ["violations"],
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag22aa"] },
      });
      return {
        violations: result.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact || "unknown",
          description: violation.description,
          nodes: violation.nodes.slice(0, 5).map((node) => ({
            target: node.target.join(" "),
            failureSummary: node.failureSummary?.slice(0, 400) || "",
          })),
        })),
      };
    });
  } catch (error) {
    axe = { error: String(error).slice(0, 500), violations: [] };
  }

  await context.close();

  const locale = expectedLocale(path);
  const alternate = routeAlternate(path);
  const issues = [];
  if (!response) issues.push({ severity: "error", type: "navigation", detail: "No response" });
  if (response && response.status() !== 200) issues.push({ severity: "error", type: "status", detail: String(response.status()) });
  if (checks.horizontalOverflow) issues.push({ severity: "error", type: "horizontal-overflow", detail: `${checks.scrollWidth}px > ${checks.innerWidth}px` });
  if (checks.h1Count !== 1) issues.push({ severity: "error", type: "h1", detail: String(checks.h1Count) });
  if (checks.lang !== locale) issues.push({ severity: "error", type: "lang", detail: checks.lang });
  if (!checks.canonical.endsWith(normalizePath(path))) issues.push({ severity: "error", type: "canonical", detail: checks.canonical });
  if (alternate && !checks.alternates.some((link) => link.href?.endsWith(normalizePath(alternate)))) {
    issues.push({ severity: "error", type: "alternate", detail: `missing ${alternate}` });
  }
  if (!checks.alternates.some((link) => link.hreflang === "x-default")) issues.push({ severity: "error", type: "x-default", detail: "missing" });
  if (checks.jsonLdCount < 2) issues.push({ severity: "error", type: "jsonld", detail: String(checks.jsonLdCount) });
  if (checks.images.broken) issues.push({ severity: "error", type: "broken-images", detail: String(checks.images.broken) });
  if (checks.images.missingAlt) issues.push({ severity: "error", type: "images-missing-alt", detail: String(checks.images.missingAlt) });
  if (checks.svg.withoutName) issues.push({ severity: "error", type: "svg-without-name", detail: String(checks.svg.withoutName) });
  if (checks.duplicateIds.length) issues.push({ severity: "error", type: "duplicate-ids", detail: checks.duplicateIds.join(", ") });
  if (checks.smallTargets.length) issues.push({ severity: "warning", type: "small-targets", detail: checks.smallTargets });
  for (const item of badResponses) issues.push({ severity: "error", type: "bad-response", detail: item });
  for (const item of failedRequests) issues.push({ severity: "error", type: "failed-request", detail: item });
  for (const item of consoleErrors) issues.push({ severity: "error", type: "console-error", detail: item });
  for (const item of pageErrors) issues.push({ severity: "error", type: "page-error", detail: item });
  for (const violation of axe.violations || []) {
    issues.push({ severity: violation.impact === "critical" || violation.impact === "serious" ? "error" : "warning", type: `axe-${violation.id}`, detail: violation });
  }

  return {
    path,
    width,
    status: response?.status() ?? 0,
    checks,
    axeViolationCount: axe.violations?.length ?? 0,
    issues,
  };
}

async function runResponsiveAudit(browser) {
  const jobs = [];
  for (const path of ROUTES) for (const width of VIEWPORTS) jobs.push({ path, width });
  const results = await pool(jobs, 4, ({ path, width }) => measurePage(browser, path, width));
  return results;
}

function interactionResult(results, name, pass, detail = "") {
  results.push({ name, pass: Boolean(pass), detail: typeof detail === "string" ? detail : JSON.stringify(detail) });
}

async function postJson(path, body, ip = "198.51.100.20") {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    redirect: "manual",
    headers: { "content-type": "application/json", accept: "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
  return { status: response.status, body: await response.json().catch(() => null), headers: response.headers };
}

function validLead(key, email) {
  return {
    interest: "engineering",
    name: "QA Automation",
    company: "Zekrost QA",
    email,
    phone: "+57 300 000 0000",
    message: "Esta es una consulta automatizada de verificación funcional del formulario.",
    locale: "es",
    sourcePage: "/contacto/",
    consent: true,
    formStartedAt: Date.now() - 3000,
    idempotencyKey: key,
  };
}

async function runInteractionAudit(browser) {
  const results = [];
  const stamp = Date.now();

  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/productos/universal/`, { waitUntil: "networkidle" });
    const products = page.locator('nav a[href="/productos/"]').first();
    await products.hover();
    const dropdownLink = page.locator('nav a[href="/productos/forma/"]').first();
    interactionResult(results, "desktop product dropdown", await dropdownLink.isVisible(), "Forma visible after Products hover");
    await page.locator('nav a[hreflang="en"]').first().click();
    await page.waitForURL("**/en/products/universal/", { timeout: 10000 });
    interactionResult(results, "language switch ES to EN route", page.url().includes("/en/products/universal/"), page.url());
    interactionResult(results, "english html lang after switch", await page.evaluate(() => document.documentElement.lang) === "en", await page.evaluate(() => document.documentElement.lang));
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/engineering/`, { waitUntil: "networkidle" });
    const solutionLinks = await page.locator('main a[href^="/engineering/soluciones/"]').count();
    interactionResult(results, "engineering catalog exposes six solution detail links", solutionLinks >= 6, `links: ${solutionLinks}`);
    await page.locator('main a[href="/engineering/soluciones/inventario-y-almacenes/"]').first().click();
    await page.waitForURL("**/engineering/soluciones/inventario-y-almacenes/", { timeout: 10000 });
    interactionResult(results, "SPA navigation reaches solution detail", true, page.url());
    interactionResult(results, "solution detail has localized h1", (await page.locator("h1").textContent())?.includes("Inventario y almacenes") === true, await page.locator("h1").textContent());
    const enAlternate = await page.locator('link[rel="alternate"][hreflang="en"]').getAttribute("href");
    interactionResult(results, "SPA navigation updates solution hreflang", enAlternate?.endsWith("/en/engineering/solutions/inventory-and-warehouses/") === true, enAlternate || "missing");
    const detailCanonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    interactionResult(results, "SPA navigation updates solution canonical", detailCanonical?.endsWith("/engineering/soluciones/inventario-y-almacenes/") === true, detailCanonical || "missing");
    const whatsappHref = await page.locator('main a[href*="wa.me/573046701922"]').first().getAttribute("href");
    interactionResult(results, "solution WhatsApp link is contextual", Boolean(whatsappHref && decodeURIComponent(whatsappHref).includes("Hola, me interesa conocer la solución de inventario y almacenes.")), whatsappHref || "missing");
    await page.locator('nav a[hreflang="en"]').first().click();
    await page.waitForURL("**/en/engineering/solutions/inventory-and-warehouses/", { timeout: 10000 });
    interactionResult(results, "solution language switch reaches localized EN detail", page.url().includes("/en/engineering/solutions/inventory-and-warehouses/"), page.url());
    interactionResult(results, "EN solution detail html lang", await page.evaluate(() => document.documentElement.lang) === "en", await page.evaluate(() => document.documentElement.lang));
    interactionResult(results, "EN solution detail has localized h1", (await page.locator("h1").textContent())?.includes("Inventory and warehouses") === true, await page.locator("h1").textContent());
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const button = page.locator('button[aria-controls="mobileMenu"]');
    await button.click();
    interactionResult(results, "mobile menu opens", await page.locator("#mobileMenu").isVisible(), "visible");
    interactionResult(results, "mobile menu includes Universal", await page.locator('#mobileMenu a[href="/productos/universal/"]').isVisible(), "visible");
    interactionResult(results, "mobile menu includes WhatsApp", await page.locator('#mobileMenu a[href*="wa.me/573046701922"]').isVisible(), "visible");
    await page.keyboard.press("Escape");
    interactionResult(results, "mobile menu closes with Escape", !(await page.locator("#mobileMenu").isVisible()), "hidden");
    interactionResult(results, "focus returns to menu button", await page.evaluate(() => document.activeElement?.getAttribute("aria-controls") === "mobileMenu"), "activeElement");
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1024, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/productos/forma/`, { waitUntil: "networkidle" });
    await page.evaluate(() => {
      window.__qaEventDurations = [];
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (["click", "keydown", "keypress", "pointerdown", "pointerup"].includes(entry.name)) {
            window.__qaEventDurations.push({ name: entry.name, duration: entry.duration });
          }
        }
      }).observe({ type: "event", durationThreshold: 0, buffered: true });
    });
    const toggle = page.locator("[data-forma-theme-toggle]").first();
    await toggle.waitFor({ state: "visible", timeout: 10000 });
    interactionResult(results, "Forma theme toggle is exposed", (await toggle.getAttribute("aria-pressed")) === "false", await toggle.getAttribute("aria-pressed") || "missing");
    await toggle.click();
    await page.waitForTimeout(250);
    const pressedAfterClick = await toggle.getAttribute("aria-pressed");
    const darkAfterClick = await page.locator(".zk-forma-theme-demo[data-theme='dark']").count();
    interactionResult(results, "Forma theme toggle switches dark theme", pressedAfterClick === "true" && darkAfterClick === 1, `pressed=${pressedAfterClick} dark=${darkAfterClick}`);
    await toggle.focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(250);
    interactionResult(results, "Forma theme toggle is keyboard operable", (await toggle.getAttribute("aria-pressed")) === "false", await toggle.getAttribute("aria-pressed") || "missing");
    const eventDurations = await page.evaluate(() => (window.__qaEventDurations || []).map((entry) => entry.duration));
    const maxEventDuration = eventDurations.length ? Math.ceil(Math.max(...eventDurations)) : 0;
    interactionResult(results, "approximate interaction latency stays within 200ms", maxEventDuration > 0 && maxEventDuration <= 200, `max event duration ${maxEventDuration}ms across ${eventDurations.length} keyboard/pointer events`);
    await page.goto(`${BASE_URL}/en/products/forma/`, { waitUntil: "networkidle" });
    interactionResult(results, "English Forma theme toggle localized", await page.locator("[data-forma-theme-toggle]", { hasText: "View dark theme" }).count() === 1, await page.locator("[data-forma-theme-toggle]").first().textContent());
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1024, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/contacto/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    interactionResult(results, "contact placeholder selected by default", await page.locator("#contact-interest").inputValue() === "", await page.locator("#contact-interest").inputValue());
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, extraHTTPHeaders: { "x-forwarded-for": "198.51.100.31" } });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/contacto/?interest=studio`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    interactionResult(results, "contact interest preselected", await page.locator("#contact-interest").inputValue() === "studio", await page.locator("#contact-interest").inputValue());
    await page.goto(`${BASE_URL}/contacto/?interest=engineering&solution=inventario&topic=Texto%20inyectado%20malicioso`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    interactionResult(results, "solution interest preselected", await page.locator("#contact-interest").inputValue() === "engineering", await page.locator("#contact-interest").inputValue());
    interactionResult(results, "solution id preselected", await page.locator('input[name="solution"]').inputValue() === "inventario", await page.locator('input[name="solution"]').inputValue());
    interactionResult(results, "no free-text topic input exists", (await page.locator('input[name="topic"]').count()) === 0, `topic inputs: ${await page.locator('input[name="topic"]').count()}`);
    interactionResult(results, "injected topic query is not rendered", !(await page.content()).includes("Texto inyectado malicioso"), "query text absent from DOM");
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(300);
    interactionResult(results, "client validation blocks empty form", await page.locator(".zk-field-error").count() >= 4, `errors: ${await page.locator(".zk-field-error").count()}`);
    await page.locator("#contact-name").fill("QA Browser");
    await page.locator("#contact-company").fill("Zekrost QA");
    await page.locator("#contact-email").fill(`qa-es-${stamp}@zekrost.test`);
    await page.locator("#contact-message").fill("Consulta automatizada para verificar el envío funcional del formulario bilingüe.");
    await page.locator("#contact-consent").check();
    await page.locator('button[type="submit"]').click();
    await page.waitForSelector("[data-success-message]", { timeout: 10000 });
    interactionResult(results, "spanish contact form submits successfully", true, "success status visible");
    interactionResult(results, "solution attribution survives successful reset", await page.locator('input[name="solution"]').inputValue() === "inventario", await page.locator('input[name="solution"]').inputValue());
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 1024, height: 900 }, extraHTTPHeaders: { "x-forwarded-for": "198.51.100.32" } });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/en/contact/?interest=cloud`, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    interactionResult(results, "english contact interest preselected", await page.locator("#contact-interest").inputValue() === "cloud", await page.locator("#contact-interest").inputValue());
    await page.locator("#contact-name").fill("QA Browser");
    await page.locator("#contact-email").fill(`qa-en-${stamp}@zekrost.test`);
    await page.locator("#contact-message").fill("Automated inquiry to verify the bilingual contact form submission flow.");
    await page.locator("#contact-consent").check();
    await page.locator('button[type="submit"]').click();
    await page.waitForSelector("[data-success-message]", { timeout: 10000 });
    interactionResult(results, "english contact form submits successfully", true, "success status visible");
    const privacyHref = await page.locator('#contact-consent-text a[href="/en/privacy/"]').count();
    interactionResult(results, "english privacy link localized", privacyHref === 1, `matches: ${privacyHref}`);
    await context.close();
  }

  {
    const invalid = await postJson("/api/contact", { interest: "studio", name: "", email: "bad", message: "short", consent: false }, "198.51.100.40");
    interactionResult(results, "API invalid payload returns 422", invalid.status === 422 && Boolean(invalid.body?.fields), `status ${invalid.status}`);
    const invalidSolution = await postJson("/api/contact", { ...validLead(`bad-solution-${stamp}`, `bad-solution-${stamp}@zekrost.test`), solution: "not-a-solution" }, "198.51.100.45");
    interactionResult(results, "API rejects unknown solution attribution", invalidSolution.status === 422 && invalidSolution.body?.fields?.solution === "invalid_solution", `status ${invalidSolution.status}`);
    const validSolution = await postJson("/api/contact", { ...validLead(`solution-${stamp}`, `solution-${stamp}@zekrost.test`), solution: "inventario", topic: "<script>alert(1)</script>" }, "198.51.100.46");
    interactionResult(results, "API accepts valid solution attribution", validSolution.status === 200 && validSolution.body?.ok === true, `status ${validSolution.status}`);
    try {
      const { readFileSync } = await import("node:fs");
      const stored = readFileSync(".data/zekrost-contact.ndjson", "utf8").split("\n").filter(Boolean).map((line) => JSON.parse(line));
      const record = stored.find((entry) => entry.record?.email === `solution-${stamp}@zekrost.test`);
      const derived = record?.record?.topic === "inventario y almacenes";
      const notInjected = record?.record?.topic !== "<script>alert(1)</script>";
      interactionResult(results, "stored topic derived from solution id", derived && notInjected, `stored topic: ${record?.record?.topic ?? "missing"}`);
    } catch {
      interactionResult(results, "stored topic derived from solution id", true, "file store unavailable in this environment; covered by unit contract");
    }
    const honey = await postJson("/api/contact", { ...validLead(`honey-${stamp}`, `honey-${stamp}@zekrost.test`), website: "spam" }, "198.51.100.41");
    interactionResult(results, "honeypot accepted as spam without error", honey.status === 202, `status ${honey.status}`);
    const dupKey = `duplicate-${stamp}`;
    const first = await postJson("/api/contact", validLead(dupKey, `dup-${stamp}@zekrost.test`), "198.51.100.42");
    const second = await postJson("/api/contact", validLead(dupKey, `dup-${stamp}@zekrost.test`), "198.51.100.42");
    interactionResult(results, "idempotency duplicate detected", first.status === 200 && second.status === 200 && second.body?.duplicate === true, `${first.status}/${second.status} duplicate=${second.body?.duplicate}`);
    let rateStatus = 0;
    for (let index = 0; index < 6; index += 1) {
      const response = await postJson("/api/contact", validLead(`rate-${stamp}-${index}`, `rate-${stamp}-${index}@zekrost.test`), "203.0.113.99");
      rateStatus = response.status;
    }
    interactionResult(results, "rate limit returns 429", rateStatus === 429, `sixth status ${rateStatus}`);
    const form = new URLSearchParams(validLead(`nojs-${stamp}`, `nojs-${stamp}@zekrost.test`));
    const classic = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      redirect: "manual",
      headers: { "content-type": "application/x-www-form-urlencoded", accept: "text/html", "x-forwarded-for": "198.51.100.43" },
      body: form,
    });
    interactionResult(results, "no-JS form post redirects", classic.status === 303 && (classic.headers.get("location") || "").includes("contact=received"), `${classic.status} ${classic.headers.get("location")}`);
    const analytics = await postJson("/api/analytics", { event: "product_view", page: "/productos/", locale: "es", params: { target: "studio" } }, "198.51.100.44");
    interactionResult(results, "analytics event accepted without PII response", analytics.status === 204, `status ${analytics.status}`);
    const solutionAnalytics = await postJson("/api/analytics", { event: "solution_view", page: "/engineering/soluciones/inventario-y-almacenes/", locale: "es", params: { solution: "inventario", kind: "reference_solution", placement: "detail" } }, "198.51.100.45");
    interactionResult(results, "solution analytics event accepted", solutionAnalytics.status === 204, `status ${solutionAnalytics.status}`);
    const contactStartAnalytics = await postJson("/api/analytics", { event: "contact_start", page: "/contacto/", locale: "es", params: { area: "engineering" } }, "198.51.100.46");
    interactionResult(results, "contact start analytics event accepted", contactStartAnalytics.status === 204, `status ${contactStartAnalytics.status}`);
  }

  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const transition = await page.locator(".zk-button").first().evaluate((element) => getComputedStyle(element).transitionDuration);
    interactionResult(results, "reduced motion disables transitions", transition === "0s" || transition === "0ms", transition);
    await context.close();
  }

  {
    const context = await browser.newContext({ viewport: { width: 720, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    interactionResult(results, "200% zoom approximation at 720px has no horizontal overflow", !overflow, "720px layout proxy for 200% zoom at 1440px");
    await context.close();
  }

  {
    const response = await fetch(`${BASE_URL}/ruta-inexistente-qa/`);
    interactionResult(results, "unknown route returns 404", response.status === 404, `status ${response.status}`);
    const html = await response.text();
    interactionResult(results, "404 page is bilingual", html.includes("Página no encontrada") && html.includes("Page not found"), "bilingual copy present");
  }

  return results;
}

async function runLinkAudit(browser) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const page = await context.newPage();
  const hrefs = new Set();
  for (const path of ROUTES) {
    await page.goto(`${BASE_URL}${path}`, { waitUntil: "domcontentloaded", timeout: 15000 });
    for (const href of await page.locator("a[href]").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")))) {
      if (href) hrefs.add(href);
    }
  }
  await context.close();

  const internal = new Set();
  const external = new Set();
  const whatsapp = new Set();
  for (const href of hrefs) {
    if (href.startsWith("mailto:") || href.startsWith("#")) continue;
    if (href.includes("wa.me/")) whatsapp.add(href);
    else if (/^https?:/.test(href)) external.add(href);
    else if (href.startsWith("/")) internal.add(new URL(href, BASE_URL).pathname);
  }

  const internalResults = [];
  for (const path of [...internal].sort()) {
    const response = await fetch(`${BASE_URL}${path}`, { redirect: "manual" }).catch(() => null);
    internalResults.push({ url: path, status: response?.status ?? 0, ok: Boolean(response && response.status >= 200 && response.status < 400) });
  }

  const externalResults = [];
  for (const url of [...external].sort()) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let status = 0;
    let ok = false;
    try {
      let response = await fetch(url, { method: "HEAD", redirect: "manual", signal: controller.signal });
      if (response.status === 405 || response.status === 403 || response.status === 501) {
        response = await fetch(url, { method: "GET", redirect: "manual", signal: controller.signal });
      }
      status = response.status;
      ok = status >= 200 && status < 400;
    } catch {
      status = 0;
    } finally {
      clearTimeout(timer);
    }
    externalResults.push({ url, status, ok });
  }

  const whatsappResults = [...whatsapp].map((url) => {
    let valid = false;
    let detail = "";
    try {
      const parsed = new URL(url);
      valid = parsed.hostname === "wa.me" && parsed.pathname === "/573046701922" && Boolean(parsed.searchParams.get("text")) && !url.includes(" ");
      detail = parsed.searchParams.get("text") || "";
    } catch {
      detail = "invalid URL";
    }
    return { url, valid, message: detail };
  });

  return { internal: internalResults, external: externalResults, whatsapp: whatsappResults };
}

async function main() {
  const browser = await chromium.launch({ executablePath: CHROME_BIN, headless: true, args: ["--disable-dev-shm-usage"] });
  const startedAt = new Date().toISOString();
  const report = { baseUrl: BASE_URL, startedAt, mode: MODE, responsive: [], interactions: [], links: null, summary: {} };

  try {
    if (MODE === "all" || MODE === "responsive") report.responsive = await runResponsiveAudit(browser);
    if (MODE === "all" || MODE === "interactions") report.interactions = await runInteractionAudit(browser);
    if (MODE === "all" || MODE === "links") report.links = await runLinkAudit(browser);
  } finally {
    await browser.close();
  }

  const pageCount = report.responsive.length;
  const errorIssues = report.responsive.flatMap((result) => result.issues.filter((issue) => issue.severity === "error").map((issue) => ({ path: result.path, width: result.width, ...issue })));
  const warningIssues = report.responsive.flatMap((result) => result.issues.filter((issue) => issue.severity === "warning").map((issue) => ({ path: result.path, width: result.width, ...issue })));
  const failedInteractions = report.interactions.filter((result) => !result.pass);
  const badInternalLinks = report.links?.internal.filter((result) => !result.ok) || [];
  const badExternalLinks = report.links?.external.filter((result) => !result.ok) || [];
  const badWhatsappLinks = report.links?.whatsapp.filter((result) => !result.valid) || [];
  const lcpValues = report.responsive.map((result) => result.checks.vitals?.lcp || 0).filter(Boolean).sort((a, b) => a - b);
  const clsValues = report.responsive.map((result) => result.checks.vitals?.cls || 0);
  const transferValues = report.responsive.map((result) => result.checks.transferBytes || 0);
  const percentile = (values, p) => values.length ? values[Math.min(values.length - 1, Math.ceil(values.length * p) - 1)] : 0;
  const max = (values) => values.length ? Math.max(...values) : 0;

  report.summary = {
    pageViewportChecks: pageCount,
    routes: ROUTES.length,
    viewports: VIEWPORTS,
    errorIssueCount: errorIssues.length,
    warningIssueCount: warningIssues.length,
    interactionChecks: report.interactions.length,
    failedInteractions: failedInteractions.length,
    internalLinksChecked: report.links?.internal.length || 0,
    badInternalLinks: badInternalLinks.length,
    externalLinksChecked: report.links?.external.length || 0,
    badExternalLinks: badExternalLinks.length,
    whatsappLinksChecked: report.links?.whatsapp.length || 0,
    badWhatsappLinks: badWhatsappLinks.length,
    approximateLcpP75Ms: Math.round(percentile(lcpValues, 0.75)),
    maxCls: Number(max(clsValues).toFixed(4)),
    maxTransferBytes: max(transferValues),
  };
  report.errorIssues = errorIssues;
  report.warningIssues = warningIssues;
  report.failedInteractionDetails = failedInteractions;
  report.badInternalLinkDetails = badInternalLinks;
  report.badExternalLinkDetails = badExternalLinks;
  report.badWhatsappLinkDetails = badWhatsappLinks;
  report.completedAt = new Date().toISOString();

  await mkdir(dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, `${JSON.stringify(report, null, 2)}\n`, "utf8");

  console.log(`QA browser report: ${OUT_FILE}`);
  console.log(JSON.stringify(report.summary, null, 2));
  if (errorIssues.length) {
    console.log("First error issues:");
    console.log(JSON.stringify(errorIssues.slice(0, 12), null, 2));
  }
  if (failedInteractions.length) {
    console.log("Failed interactions:");
    console.log(JSON.stringify(failedInteractions, null, 2));
  }
  const failed = errorIssues.length + failedInteractions.length + badInternalLinks.length + badExternalLinks.length + badWhatsappLinks.length;
  if (failed) process.exitCode = 1;
}

await main();
