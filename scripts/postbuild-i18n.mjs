import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../dist/en", import.meta.url).pathname;
const files = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else if (entry.endsWith(".html")) files.push(path);
  }
}

try {
  walk(root);
} catch (error) {
  if (error && error.code === "ENOENT") process.exit(0);
  throw error;
}

for (const file of files) {
  const html = readFileSync(file, "utf8");
  const updated = html.replace('<html lang="es"', '<html lang="en"');
  if (updated !== html) writeFileSync(file, updated);
}

console.log(`postbuild-i18n: adjusted html lang in ${files.length} English page(s)`);
