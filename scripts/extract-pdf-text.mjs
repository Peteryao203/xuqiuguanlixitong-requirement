import fs from "node:fs/promises";
import path from "node:path";
import { getDocument } from "/Users/yaoshuo/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/pdfjs-dist/legacy/build/pdf.mjs";

const pdfPath = process.argv[2];
const outPath = process.argv[3];

if (!pdfPath || !outPath) {
  console.error("Usage: node extract-pdf-text.mjs <pdf> <output-json>");
  process.exit(1);
}

const data = new Uint8Array(await fs.readFile(pdfPath));
const doc = await getDocument({ data, disableWorker: true }).promise;
const pages = [];

for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber += 1) {
  const page = await doc.getPage(pageNumber);
  const content = await page.getTextContent();
  const text = content.items
    .map((item) => item.str)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  pages.push({ page: pageNumber, text });
}

await fs.mkdir(path.dirname(outPath), { recursive: true });
await fs.writeFile(outPath, JSON.stringify(pages, null, 2), "utf8");
