---
layout: ../../layouts/ContentPageLayout.astro
title: Documentation
---

# Martyrologium Romanum

A multilingual, day-by-day calendar of the Roman Martyrology. The site presents entries in Latin, English, and Chinese and provides a browsable calendar for every date of the year.

## Project overview

The site is built with Astro and published as a static website on Cloudflare Pages. Daily entries are stored as Markdown content in the repository; Astro uses that content to create the date pages and calendar. The date browser and the home page's **Open Today** link use the visitor's local timezone detected by the browser.

The calendar text is based on the 2004 *Editio typica altera*. The Latin text is sourced from the [2004 Latin edition on Internet Archive](https://archive.org/details/MartRom2004), and the English translation is sourced from [GCatholic's 2004 martyrology](https://gcatholic.org/saints/data/martyrology2004-1a). The Chinese text was translated into Classical Chinese by ChatGPT.

## A brief history

- **Early calendars:** The martyrologies developed from local calendars that recorded the anniversaries of martyrs and other saints. Early compilations included the Syriac Martyrology and the *Martyrologium Hieronymianum*, followed by works associated with Bede, Usuard, and Ado. ([Vatican, *Directory on Popular Piety and the Liturgy*, 2001](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html))
  
- **The Roman Martyrology:** Pope Gregory XIII promulgated its first official typical edition in 1584, drawing on earlier martyrological sources. ([Vatican, *Directory on Popular Piety and the Liturgy*, 2001](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html))
  
- **Modern revision:** Following the Second Vatican Council, the Martyrology was revised and a new typical edition was published in 2001. A revised *editio typica altera* followed in 2004. ([Dicastery for Divine Worship, *Martyrologium Romanum*, 2004](https://www.cultodivino.va/en/formazione/pubblicazioni/libri-liturgici/aliae/martyrologium-romanum.html))

## Local development

### Requirements

- Node.js 22.23.4 or later
- npm

### Install dependencies

```sh
npm install
```

### Start the development server

```sh
npm run dev
```

Astro prints the local development address in the terminal. Open that address in a browser to preview the site. Changes to source files are reflected during development.

### Build and preview the site

```sh
npm run build
npm run preview
```

The build writes the static site to `dist/`. The `build` command also refreshes `src/pages/documentation/index.md` from this README. After building, `npm run preview` serves the generated site locally.

## Calendar content

### File organization

Each date has a Markdown file at `src/content/martyrologium/<month>/<day>/index.md`. Month folder names are lowercase English month names, and day folders use two digits. For example, December 9 is stored in `src/content/martyrologium/december/09/index.md`.

Each file starts with YAML frontmatter containing the date metadata:

```yaml
month: "December"
monthSlug: "december"
day: "29"
title: "December 29"
available: true
```

`month` is the display name, `monthSlug` is the lowercase URL segment, `day` is the two-digit day number, and `title` is the page heading. Set `available` to `true` when the entry has been transcribed and reviewed; leave it `false` while the language sections are empty.

### Entry format

Keep the body in three sections, in this order:

```md
### Latin

Latin text for the date.

### English

English text for the date.

### Chinese

Chinese text for the date.
```

Use blank lines to separate paragraphs. Enter each day's text under its corresponding language heading. Do not add saint-name headings or create a table in the Markdown file: the date page formats the language sections into columns automatically. It also appends the standard V./R. conclusion, so do not repeat that conclusion in an entry.

The calendar includes every Gregorian date, including February 29. Leave entries blank when content is not available; do not infer or invent commemorations. When adding or revising text, keep the source edition identifiable and review the transcription and translation against that source.

### Generate missing date files

Run `scripts/generate-calendar.mjs` to create any missing date files with the expected frontmatter and language headings. The script skips files that already exist, preserving their content.

## Site structure

- `src/pages/` contains the home page, date routes, and supporting pages.
- `src/content/martyrologium/` contains the daily entries.
- `src/layouts/` contains the shared site and content page layouts, including shared styling and navigation.
- `scripts/` contains scripts for generating calendar files and syncing the documentation page.

The GitHub repository contains the site's source, content, and assets. It is not a separately published website. The live sites are [Martyrologium Romanum on Cloudflare Pages](https://martyrologium-romanum.pages.dev/) and [Martyrologium Romanum on GitHub Pages](https://poonchavez.github.io/martyrologium-romanum/).

## Deployment

Cloudflare Pages builds from the domain root, so routes and assets are served from `/`. Connect this repository and the `main` branch to Cloudflare Pages, set the build command to `npm run build:cloudflare`, and set the output directory to `dist`.

The GitHub Actions workflow runs when changes are pushed to `main` or when manually dispatched. It syncs the documentation, builds both hosting versions, and publishes the GitHub Pages version. Cloudflare Pages remains connected to the repository and publishes its root-path build from pushes to `main`. The repository's Deployments section lists the `cloudflare-pages` and `github-pages` environments, each linking to its live site. The GitHub Pages build uses `/martyrologium-romanum/` as its base path because it is hosted under the repository name.

Cloudflare Pages remains connected to the repository and deploys its root-path build from pushes to `main`. For local production builds, use `npm run build:cloudflare` for Cloudflare Pages or `npm run build:github-pages` for GitHub Pages.

## Updating the documentation page

This README is the source for the English Documentation page. The GitHub Actions workflow in `.github/workflows/site-check.yml` syncs it to `src/pages/documentation/index.md` and builds both hosting versions. Edit this README when changing English documentation; the generated English Markdown file is refreshed by the build and should not be edited directly. The Traditional Chinese translation is maintained manually in `src/pages/documentation/zh.md`; update the corresponding Chinese sections when the English documentation changes.

## Contributors

Automated documentation updates are committed by [**github-actions\[bot\]**](https://github.com/poonchavez/martyrologium-romanum/commits?author=github-actions%5Bbot%5D).
