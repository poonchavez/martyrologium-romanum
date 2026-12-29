import { access, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const months = [
  ["January", "january", 31],
  ["February", "february", 29],
  ["March", "march", 31],
  ["April", "april", 30],
  ["May", "may", 31],
  ["June", "june", 30],
  ["July", "july", 31],
  ["August", "august", 31],
  ["September", "september", 30],
  ["October", "october", 31],
  ["November", "november", 30],
  ["December", "december", 31],
];

const root = new URL("../src/content/martyrologium/", import.meta.url);

for (const [month, monthSlug, days] of months) {
  for (let day = 1; day <= days; day += 1) {
    const dayNumber = String(day).padStart(2, "0");
    const filePath = join(root.pathname, monthSlug, dayNumber, "index.md");
    try {
      await access(filePath);
      continue;
    } catch {}

    const markdown = [
      "---",
      "month: \"" + month + "\"",
      "monthSlug: \"" + monthSlug + "\"",
      "day: \"" + dayNumber + "\"",
      "title: \"" + month + " " + day + "\"",
      "available: false",
      "---",
      "",
      "### Latin",
      "",
      "### English",
      "",
      "### Chinese",
      "",
    ].join("\n");
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, markdown);
  }
}
