import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this module's directory from import.meta.url (Node-only, ESM).
const moduleDir = path.dirname(fileURLToPath(import.meta.url));
void moduleDir;

const entry = `import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

// One pass over the rows: the header prints once, unchanged, and each
// data row is kept only at its first occurrence, in original order.
const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const file = readdirSync(inDir).find((name) => name.endsWith('.in'));
const lines = readFileSync(\`\${inDir}/\${file}\`, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line
const [header, ...rows] = lines;
const seen = new Set();
const kept = [header];
for (const row of rows) {
  if (!seen.has(row)) { seen.add(row); kept.push(row); }
}
writeFileSync(\`\${outDir}/\${file.replace(/\\.in$/, '.out')}\`, kept.join('\\n') + '\\n');
`;

if (entry.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (entry.length > 1000) {
  throw new Error(`entry exceeds 1000 characters (${entry.length})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, "utf8");
