import { chromium } from "playwright-core";
import { createRequire } from "node:module";
import { writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");

const BASE_URL = (process.env.AUDIT_BASE_URL || "http://127.0.0.1:5173").replace(/\/$/, "");
const OUT_FILE = process.env.AUDIT_OUT || "/tmp/zk-browser-report.json";
const MODE = process.argv[2] || "all";
const CHROME_BIN = process.env.CHROME_BIN || "/usr/bin/google-chrome";

const ES_ROUTES = [
  "/",
  "/productos/",
  "/productos/studio/",
  "/productos/cloud/",
  "/productos/universal/",
  "/productos/forma/",
  "/productos/preflight/",
  "/tecnologia-elur/",
  "/engineering/",
  "/empresa/",
  "/recursos/",
  "/contacto/",
  "/privacidad/",
  "/terminos/",
];
const EN_ROUTES = [
  "/en/",
  "/en/products/",
  "/en/products/studio/",
  "/en/products/cloud/",
  "/en/products/universal/",
  "/en/products/forma/",
  "/en/products/preflight/",
  "/en/elur-technology/",
  "/en/engineering/",
  "/en/company/",
  "/en/resources/",
  "/en/contact/",
  "/en/privacy/",
  "/en/terms/",
];
const ROUTES = [...ES_ROUTES, ...EN_ROUTES];
const VIEWPORTS = [320, 375, 390, 768, 1024, 1440, 1920];

function normalizePath(path) {
  return path.endsWith("/") ? path : `${path}/`;
}

function expectedLocale(path) {
  return path === "/en" || path.startsWith("/en/") ? "en" : "es";
}

function routeAlternate(path) {
  const index = ES_ROUTES.indexOf(path);
  if (index >= 0) return EN_ROUTES[index];
  const enIndex = EN_ROUTES.indexOf(path);
  return enIndex >= 0 ? ES_ROUTES[enIndex] : null;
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
    const analytics = await postJson("/api/analytics", { event: "product_explore", page: "/productos/", locale: "es", params: { target: "studio" } }, "198.51.100.44");
    interactionResult(results, "analytics event accepted without PII response", analytics.status === 204, `status ${analytics.status}`);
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
    interactionResult(results, "zoom simulation width has no horizontal overflow", !overflow, "720px layout check");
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
