---
layout: ../layouts/ContentPageLayout.astro
title: Documentation
---

# Martyrologium Romanum

A multilingual Astro calendar for the Roman Martyrology, with daily pages in
Latin, English, and Chinese.

## Development

### 1. Install dependencies

```sh
npm install
```

### 2. Start the development server

```sh
npm run dev
```

### 3. Build the site

```sh
npm run build
```

## Calendar content

Daily Markdown files live in `src/content/martyrologium/<month>/<day>/index.md`.
Keep the date, month, title, and available flag in YAML frontmatter. Each date
file has one Markdown section for Latin, English, and Chinese. Put all of that
day's text directly under the matching language heading; no saint-name headings
or manual table markup are needed. The site lays the three sections out as
columns and adds the V./R. conclusion automatically. Blank lines create separate
paragraphs. Set available to true when a date has transcribed content. The
calendar includes every Gregorian date, including February 29, and does not
populate missing commemorations with guesses.

The December 29 page includes the commemoration of Saint Thomas Becket and
other saints remembered that day. Update the Markdown files with sourced
editions and reviewed translations when expanding the daily texts.
