import { REFERENCE_SOLUTIONS, SOLUTION_ENTRIES, solutionPaths, solutionPath, validateSolutions } from "../src/app/data/solutions.ts";
import { EDITORIAL_ENTRIES, validateEditorialEntries } from "../src/app/data/editorial.ts";

const errors = [];
if (REFERENCE_SOLUTIONS.length !== 6) errors.push(`expected 6 reference solutions, got ${REFERENCE_SOLUTIONS.length}`);
for (const item of REFERENCE_SOLUTIONS) {
  if (item.kind !== "reference_solution") errors.push(`${item.id}: expected reference_solution`);
  if (item.publication !== "reference") errors.push(`${item.id}: expected publication reference`);
  if (item.evidence !== null) errors.push(`${item.id}: reference solutions must not carry customer evidence`);
  for (const locale of ["es", "en"]) {
    const path = solutionPath(locale, item);
    if (!/^\/(en\/)?engineering\/(soluciones|solutions)\/[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(path)) {
      errors.push(`${item.id}: invalid ${locale} path ${path}`);
    }
  }
}


const demonstrationFixture = structuredClone(SOLUTION_ENTRIES[0]);
demonstrationFixture.kind = "demonstration";
demonstrationFixture.publication = "published";
demonstrationFixture.media = { ...demonstrationFixture.media, kind: "demo" };
demonstrationFixture.evidence = { repositoryUrl: "https://app.unpkg.com/@elurjs/universal-ui@0.7.1", version: "0.7.1" };
const entriesWithCandidate = (candidate) => SOLUTION_ENTRIES.map((item) => (item.id === candidate.id ? candidate : structuredClone(item)));
try {
  validateSolutions(entriesWithCandidate(demonstrationFixture));
} catch (error) {
  errors.push(`demonstration fixture should validate: ${error instanceof Error ? error.message : error}`);
}
try {
  validateSolutions(entriesWithCandidate({ ...structuredClone(demonstrationFixture), evidence: null }));
  errors.push("solution validation accepted a demonstration without repository/version evidence");
} catch {}
try {
  validateSolutions(entriesWithCandidate({ ...structuredClone(demonstrationFixture), media: { ...demonstrationFixture.media, kind: "concept" } }));
  errors.push("solution validation accepted a demonstration with conceptual media");
} catch {}
try {
  validateSolutions(entriesWithCandidate({ ...structuredClone(demonstrationFixture), media: { ...demonstrationFixture.media, src: "//cdn.example.com/demo.png", width: 1200, height: 800 } }));
  errors.push("solution validation accepted a protocol-relative media URL");
} catch {}
try {
  validateSolutions(entriesWithCandidate({ ...structuredClone(demonstrationFixture), kind: "case_study", media: { ...demonstrationFixture.media, kind: "actual" }, evidence: { sourceUrl: "https://zekrost.com/", publishedAt: "2026-12-17" } }));
  errors.push("solution validation accepted a case study without client permission");
} catch {}

const editorialFixture = {
  id: "example-demonstration",
  kind: "demonstration",
  status: "published",
  categoryKey: "engineering",
  author: { name: "Zekrost Engineering" },
  publishedAt: "2026-12-17",
  source: { type: "artifact", url: "https://app.unpkg.com/@elurjs/universal-ui@0.7.1", version: "0.7.1" },
  es: { slug: "demostracion-de-ejemplo", title: "Demostración de ejemplo", excerpt: "Resumen editorial de ejemplo.", category: "Demostraciones" },
  en: { slug: "example-demonstration", title: "Example demonstration", excerpt: "Example editorial summary.", category: "Demonstrations" },
};
try {
  validateEditorialEntries([editorialFixture]);
} catch (error) {
  errors.push(`editorial fixture should validate: ${error instanceof Error ? error.message : error}`);
}
try {
  validateEditorialEntries([{ ...editorialFixture, id: "invalid-demonstration", source: { type: "original" } }]);
  errors.push("editorial validation accepted a published demonstration without artifact metadata");
} catch {}
if (!Array.isArray(EDITORIAL_ENTRIES)) errors.push("EDITORIAL_ENTRIES is not an array");

const paths = solutionPaths();
if (new Set(paths).size !== 12) errors.push(`expected 12 unique localized solution paths, got ${new Set(paths).size}`);

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exit(1);
}
console.log(`content validation passed: ${REFERENCE_SOLUTIONS.length} reference solutions, ${paths.length} localized routes, editorial model ready`);
