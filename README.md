# Martyrologium Romanum

A multilingual Astro calendar for the Roman Martyrology, with daily pages in
Latin, English, and Chinese.

## Development

```sh
npm install
npm run dev
```

Build the static site with `npm run build`.

## Calendar content

Daily Markdown files live in `src/content/martyrologium/<month>/<day>/index.md`.
Keep the date, month, title, and available flag in YAML frontmatter. Add each
commemoration to the Markdown body with a level two heading for its name, then
level three headings for Latin, English, and Chinese. The site turns each
commemoration heading into a table row and adds the V./R. conclusion
automatically. Repeat the heading structure for each commemoration. Set
available to true when a date has transcribed content. Dates without content
can keep an empty body and available set to false. The calendar includes every
Gregorian date, including February 29, and does not populate missing
commemorations with guesses.

The December 29 page includes the commemoration of Saint Thomas Becket and
other saints remembered that day. Update the Markdown files with sourced
editions and reviewed translations when expanding the daily texts.
