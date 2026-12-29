---
layout: ../layouts/ContentPageLayout.astro
title: Documentation
---

# Martyrologium Romanum

A multilingual Astro calendar for the Roman Martyrology, with daily entries in Latin, English, and Chinese.

## Quick start

Use Node.js 22.23.4 or later.

### 1. Install dependencies

```sh
npm install
```

### 2. Start the development server

```sh
npm run dev
```

Astro prints the local address in the terminal. Open it in a browser to preview changes.

### 3. Build the site

```sh
npm run build
```

The build creates the static site in `dist/`. The build command also refreshes the Documentation page from this README.

## Calendar content

Each date has a Markdown file at `src/content/martyrologium/<month>/<day>/index.md`. Month folders use lowercase names, and the day folder uses two digits, such as `december/09`.

The YAML frontmatter stores calendar metadata:

```yaml
month: "December"
monthSlug: "december"
day: "29"
title: "December 29"
available: true
```

Keep the three language sections in the Markdown body. Paste the day's full text under its matching heading; do not add a saint-name heading or manually build a table.

```md
### Latin

Latin text for the date.

### English

English text for the date.

### Chinese

Chinese text for the date.
```

Blank lines separate paragraphs. The date page automatically places the three sections in Latin, English, and Chinese columns and adds the V./R. conclusion at the bottom. Do not type the conclusion into the daily entry.

Set `available: true` once a date has transcribed content. Keep it `false` while the sections are empty. The calendar has an entry for every Gregorian date, including February 29; missing commemorations are left blank rather than guessed. When expanding an entry, use a named edition as the source and review each translation.

The `scripts/generate-calendar.mjs` script creates missing date files with the standard metadata and language headings. It skips files that already exist, so it will not replace edited content.

## Site pages and deployment

Page components live in `src/pages/`, and shared layout and styling live in `src/layouts/`.

The site is available at both [GitHub Pages](https://poonchavez.github.io/martyrologium-romanum/) and [Cloudflare Pages](https://martyrologium-romanum.pages.dev/). The GitHub Pages build uses the `/martyrologium-romanum/` base path; the Cloudflare Pages build uses the domain root so its routes and assets resolve correctly.

Use `npm run build` for the GitHub Pages base path, or `npm run build:cloudflare` for the Cloudflare Pages root path. In Cloudflare Pages project settings, use `npm run build:cloudflare` as the build command and `dist` as the output directory.

The GitHub Actions workflow in `.github/workflows/astro.yml` builds and deploys to GitHub Pages when changes reach `main`. It also regenerates `src/pages/documentation.md` from this README and commits that generated page as `github-actions[bot]` when the content changes. Edit this README to update the Documentation page; the generated Markdown file should not be edited directly.
