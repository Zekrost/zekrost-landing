import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const baseUrl = (process.env.CAPTURE_BASE_URL || "http://127.0.0.1:3001").replace(/\/$/, "");
const outDir = process.env.CAPTURE_OUT_DIR || "docs/screenshots";
const captures = [
  ["home-desktop", "/", 1440, 1000],
  ["home-mobile", "/", 390, 844],
  ["studio-desktop", "/productos/studio/", 1440, 1000],
  ["studio-mobile", "/productos/studio/", 390, 844],
  ["cloud-desktop", "/productos/cloud/", 1440, 1000],
  ["universal-desktop", "/productos/universal/", 1440, 1000],
  ["forma-desktop", "/productos/forma/", 1440, 1000],
  ["preflight-desktop", "/productos/preflight/", 1440, 1000],
  ["engineering-desktop", "/engineering/", 1440, 1000],
  ["engineering-mobile", "/engineering/", 390, 844],
  ["solution-inventory-desktop", "/engineering/soluciones/inventario-y-almacenes/", 1440, 1000],
  ["solution-inventory-mobile", "/engineering/soluciones/inventario-y-almacenes/", 390, 844],
  ["solution-workflow-desktop", "/engineering/soluciones/automatizacion-de-procesos/", 1440, 1000],
  ["en-solution-inventory-desktop", "/en/engineering/solutions/inventory-and-warehouses/", 1440, 1000],
  ["contact-desktop", "/contacto/", 1440, 1000],
  ["contact-mobile", "/contacto/", 390, 844],
  ["en-home-desktop", "/en/", 1440, 1000],
  ["en-contact-mobile", "/en/contact/", 390, 844],
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || "/usr/bin/google-chrome",
  headless: true,
});
try {
  for (const [name, path, width, height] of captures) {
    const page = await (await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 })).newPage();
    await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    await page.screenshot({ path: join(outDir, `${name}.jpg`), fullPage: true, type: "jpeg", quality: 85 });
    await page.close();
    console.log(`${name}.jpg`);
  }
} finally {
  await browser.close();
}
