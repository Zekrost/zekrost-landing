import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const baseUrl = (process.env.AUDIT_BASE_URL || "http://127.0.0.1:3001").replace(/\/$/, "");
const outPath = process.env.AUDIT_OUT || "docs/qa/lighthouse-consolidation.json";
const chromeBin = process.env.CHROME_BIN || "/usr/bin/google-chrome";
const version = "13.7.0";

const pages = [
  ["home", "/"],
  ["engineering", "/engineering/"],
  ["solution-inventory", "/engineering/soluciones/inventario-y-almacenes/"],
  ["forma", "/productos/forma/"],
  ["contact", "/contacto/"],
];

const metricKeys = [
  "first-contentful-paint",
  "largest-contentful-paint",
  "total-blocking-time",
  "cumulative-layout-shift",
  "speed-index",
  "interactive",
  "max-potential-fid",
];

const tmp = mkdtempSync(join(tmpdir(), "zk-lh-"));
const results = [];

for (const [name, path] of pages) {
  const url = `${baseUrl}${path}`;
  const outFile = join(tmp, `${name}.json`);
  console.log(`lighthouse ${name}: ${url}`);
  execFileSync(
    "npx",
    [
      "--yes",
      `lighthouse@${version}`,
      url,
      "--quiet",
      `--chrome-flags=--headless --no-sandbox --disable-gpu`,
      "--output=json",
      `--output-path=${outFile}`,
      "--form-factor=mobile",
      "--screenEmulation.mobile",
      "--throttling-method=simulate",
    ],
    { stdio: ["ignore", "inherit", "inherit"], env: { ...process.env, CHROME_PATH: chromeBin } },
  );
  const report = JSON.parse(readFileSync(outFile, "utf8"));
  const categories = {};
  for (const [key, category] of Object.entries(report.categories)) {
    categories[key] = Math.round((category.score ?? 0) * 100);
  }
  const metrics = {};
  for (const key of metricKeys) {
    const audit = report.audits[key];
    if (!audit) continue;
    metrics[key] = {
      numericValue: audit.numericValue ?? null,
      displayValue: audit.displayValue ?? null,
      score: audit.score,
    };
  }
  results.push({ page: name, url, fetchTime: report.fetchTime, categories, metrics });
}

const categoryNames = ["performance", "accessibility", "best-practices", "seo"];
const score = (page, key) => page.categories[key] ?? 0;
const metricMax = (key) => Math.max(...results.map((page) => page.metrics[key]?.numericValue ?? 0));

const output = {
  tool: `Lighthouse ${version} (npx, temporary; not added as project dependency)`,
  baseUrl,
  environment: {
    node: process.version,
    chrome: execFileSync(chromeBin, ["--version"], { encoding: "utf8" }).trim(),
    formFactor: "mobile",
    note: "Local production build served by elur-kit preview. Lighthouse lab emulation; not field data.",
  },
  limitations: [
    "INP is a field metric and is not reported by these lab Lighthouse runs.",
    "A separate keyboard/pointer Event Timing approximation is recorded in docs/qa/interactions-consolidation.json; it is not a substitute for real-user INP.",
  ],
  summary: {
    pagesMeasured: results.length,
    minPerformanceScore: Math.min(...results.map((page) => score(page, "performance"))),
    minAccessibilityScore: Math.min(...results.map((page) => score(page, "accessibility"))),
    minBestPracticesScore: Math.min(...results.map((page) => score(page, "best-practices"))),
    minSeoScore: Math.min(...results.map((page) => score(page, "seo"))),
    maxLcpMs: Math.round(metricMax("largest-contentful-paint") * 10) / 10,
    maxCls: metricMax("cumulative-layout-shift"),
    maxTbtMs: Math.round(metricMax("total-blocking-time") * 10) / 10,
    maxPotentialFidMs: Math.round(metricMax("max-potential-fid") * 10) / 10,
  },
  pages: results,
  generatedAt: new Date().toISOString(),
};

writeFileSync(outPath, `${JSON.stringify(output, null, 2)}\n`);
console.log(`QA lighthouse report: ${outPath}`);
console.log(JSON.stringify(output.summary, null, 2));
