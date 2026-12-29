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
Each file contains the date, Latin, English, and Chinese text, and an
`available` flag. The calendar currently includes every Gregorian date,
including February 29. Dates not yet transcribed from a selected edition are
clearly marked as such; they are not populated with guessed commemorations.

The December 29 page includes a concise rendering of the commemoration of
Saint Thomas Becket. Its wording is not a verbatim transcription of a named
edition. Update the Markdown files with a sourced edition and reviewed
translations when expanding the daily texts.