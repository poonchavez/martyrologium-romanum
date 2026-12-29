import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const projectRoot = new URL("../", import.meta.url);
const readmePath = new URL("README.md", projectRoot);
const docsPath = new URL("src/pages/documentation/index.md", projectRoot);
const readme = (await readFile(readmePath, "utf8")).trim();
const documentation = [
  "---",
  "layout: ../../layouts/ContentPageLayout.astro",
  "title: Documentation",
  "---",
  "",
  readme,
  "",
].join("\n");

await writeFile(fileURLToPath(docsPath), documentation);
