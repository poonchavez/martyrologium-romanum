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
Keep the date, month, title, and `available` flag in the YAML frontmatter. Put
commemorations in the Markdown body under a saint heading, with `### Latin`,
`### English`, and `### Chinese` headings beneath it. Add another saint with
another saint heading and repeat the language headings. Dates not yet
transcribed can keep an empty body and `available: false`. The calendar includes
every Gregorian date, including February 29, and does not populate missing
commemorations with guesses.

The December 29 page includes a concise rendering of the commemoration of
Saint Thomas Becket. Its wording is not a verbatim transcription of a named
edition. Update the Markdown files with a sourced edition and reviewed
translations when expanding the daily texts.
