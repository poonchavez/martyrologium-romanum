import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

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
const unavailable = {
  latin: "Huius diei martyrologii textus nondum in hanc editionem digitalem translatus est.",
  english: "The entries for this day have not yet been transcribed into this digital edition.",
  chinese: "本數位版尚未錄入本日的殉道聖人錄內容。",
};
const thomasBecket = {
  latin: "Cantuariae in Anglia, commemoratio sancti Thomae Becket, episcopi et martyris, qui pro Ecclesiae libertate passus est.",
  english:
    "At Canterbury in England, the commemoration of Saint Thomas Becket, bishop and martyr, who suffered for the freedom of the Church.",
  chinese:
    "在英格蘭坎特伯雷，紀念主教、殉道者聖托馬斯·貝克特；他為教會的自由而受難。",
};

for (const [month, monthSlug, days] of months) {
  for (let day = 1; day <= days; day += 1) {
    const dayNumber = String(day).padStart(2, "0");
    const isToday = monthSlug === "december" && dayNumber === "29";
    const text = isToday ? thomasBecket : unavailable;
    const title = `${month} ${day}`;
    const markdown = `---
month: "${month}"
monthSlug: "${monthSlug}"
day: "${dayNumber}"
title: "${title}"
latin: "${text.latin}"
english: "${text.english}"
chinese: "${text.chinese}"
available: ${isToday}
---

${isToday ? "A concise commemorative rendering for the date. Wording and commemorations can vary by edition." : "This calendar date is ready for its entries from a chosen edition of the Roman Martyrology."}
`;
    const directory = join(root.pathname, monthSlug, dayNumber);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, "index.md"), markdown);
  }
}
