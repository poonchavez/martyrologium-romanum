---
layout: ../../layouts/ContentPageLayout.astro
title: Documentation
language: zh-Hant
---

# 羅馬殉道聖人錄

本網站以每日條目呈現羅馬殉道聖人錄，提供拉丁文、英文及中文，並設有全年日期日曆以供瀏覽。

## 專案概覽

本網站以 <span lang="en">Astro</span> 建置，並以靜態網站形式發佈於 <span lang="en">Cloudflare Pages</span>。每日條目以 <span lang="en">Markdown</span> 格式存放於此儲存庫，由 <span lang="en">Astro</span> 產生日期頁面及日曆。日期瀏覽器及首頁的 **開啟今日條目** 連結，會使用瀏覽器自動偵測的使用者本地時區。

日曆內容以 2004 年《<span lang="la">Editio typica altera</span>》為依據。拉丁文取自 [<span lang="en">Internet Archive</span> 所藏 2004 年拉丁文版本](https://archive.org/details/MartRom2004)，英文譯文取自 [<span lang="en">GCatholic</span> 的 2004 年殉道錄](https://gcatholic.org/saints/data/martyrology2004-1a)。中文則由 <span lang="en">ChatGPT</span> 譯為文言文。

## 簡史

- **早期年曆：** 殉道錄源自各地教會記錄殉道者及其他聖人紀念日的地方年曆。早期彙編包括敘利亞殉道錄及《耶柔米殉道錄》（<span lang="la">Martyrologium Hieronymianum</span>），其後亦有與比德、烏蘇阿德及阿多相關的殉道錄。([梵蒂岡，《<span lang="en">Directory on Popular Piety and the Liturgy</span>》，2001 年](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html))

- **羅馬殉道聖人錄：** 教宗額我略十三世於 1584 年頒布首部正式典型版本，編纂時參考了較早期的殉道錄資料。([梵蒂岡，《<span lang="en">Directory on Popular Piety and the Liturgy</span>》，2001 年](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html))

- **現代修訂：** 梵蒂岡第二次大公會議後，殉道錄經重新修訂，並於 2001 年出版新的典型版本；2004 年再出版修訂版《<span lang="la">editio typica altera</span>》。([聖禮部，《<span lang="la">Martyrologium Romanum</span>》，2004 年](https://www.cultodivino.va/en/formazione/pubblicazioni/libri-liturgici/aliae/martyrologium-romanum.html))

## 本機開發

### 系統需求

- <span lang="en">Node.js</span> 22.23.4 或更新版本
- <span lang="en">npm</span>

### 安裝相依套件

```sh
npm install
```

### 啟動開發伺服器

```sh
npm run dev
```

<span lang="en">Astro</span> 會在終端機顯示本機開發網址。請在瀏覽器開啟該網址預覽網站。開發期間修改原始檔案後，畫面會即時更新。

### 建置及預覽網站

```sh
npm run build
npm run preview
```

建置後的靜態網站會輸出至 `dist/`。`build` 指令亦會根據本 <span lang="en">README</span> 更新 `src/pages/documentation/index.md`。完成建置後，可用 `npm run preview` 在本機預覽產生的網站。

## 日曆內容

### 檔案結構

每個日期均有一個 <span lang="en">Markdown</span> 檔案，路徑為 `src/content/martyrologium/<month>/<day>/index.md`。月份資料夾使用小寫英文月份名稱，日期資料夾使用兩位數字。例如，12 月 9 日的檔案位於 `src/content/martyrologium/december/09/index.md`。

每個檔案開首均以 <span lang="en">YAML frontmatter</span> 記錄日期資料：

```yaml
month: "December"
monthSlug: "december"
day: "29"
title: "December 29"
available: true
```

`month` 是顯示用的月份名稱，`monthSlug` 是網址使用的小寫名稱，`day` 是兩位數日期，`title` 是頁面標題。條目完成謄錄及校訂後，將 `available` 設為 `true`；語言欄仍未填寫時則保持 `false`。

### 條目格式

內文請依下列次序分為三個部分：

```md
### Latin

該日期的拉丁文。

### English

該日期的英文。

### Chinese

該日期的中文。
```

段落之間請留一個空行，並將各語言全文置於對應標題之下。請勿加入聖人名稱標題或在 <span lang="en">Markdown</span> 檔案中自行建立表格；日期頁面會自動將三種語言排成欄位，並附上固定的 <span lang="la">V./R.</span> 結語。因此，條目內文毋須重複輸入該結語。

日曆涵蓋所有公曆日期，包括 2 月 29 日。若內容尚未備妥，請保留空白；不要推測或自行補入紀念日。新增或修訂內容時，請註明所據版本，並依據該版本校對謄錄及譯文。

### 建立缺少的日期檔案

執行 `scripts/generate-calendar.mjs` 可為尚未建立的日期產生檔案，並加入預設 frontmatter 及語言標題。此指令會略過已存在的檔案，不會覆寫其中內容。

## 網站結構

- `src/pages/` 存放首頁、日期頁面及其他網站頁面。
- `src/content/martyrologium/` 存放每日條目。
- `src/layouts/` 存放共用網站版面與內容頁版面，包括共用樣式及導覽。
- `scripts/` 存放建立日曆檔案及同步文件頁面的指令碼。

<span lang="en">GitHub</span> 儲存庫包含網站的原始碼、內容及資源檔案，並非另一個獨立發佈的網站。網站目前發佈於 [<span lang="en">Cloudflare Pages</span>](https://martyrologium-romanum.pages.dev/) 及 [<span lang="en">GitHub Pages</span>](https://poonchavez.github.io/martyrologium-romanum/)。

## 部署

<span lang="en">Cloudflare Pages</span> 以網域根目錄建置網站，因此路由及資源均由 `/` 提供。請將此儲存庫的 `main` 分支連接至 <span lang="en">Cloudflare Pages</span>，建置指令設為 `npm run build:cloudflare`，輸出資料夾設為 `dist`。

<span lang="en">GitHub Actions</span> 工作流程會在推送變更至 `main` 分支或手動執行時啟動。流程會同步文件、建置 <span lang="en">Cloudflare</span> 及 <span lang="en">GitHub Pages</span> 版本，並發佈 <span lang="en">GitHub Pages</span> 版本。<span lang="en">Cloudflare Pages</span> 仍連接此儲存庫，會在推送變更至 `main` 分支時發佈根目錄版本。儲存庫的「<span lang="en">Deployments</span>」區段會列出 `cloudflare-pages` 及 `github-pages` 環境，並連結至各自的正式網站。由於 <span lang="en">GitHub Pages</span> 網址使用儲存庫名稱作為路徑，該版本的基底路徑為 `/martyrologium-romanum/`。

<span lang="en">Cloudflare Pages</span> 仍會連接此儲存庫，並在 `main` 分支更新時使用根目錄路徑建置及部署。若要在本機建立正式版本，<span lang="en">Cloudflare Pages</span> 請執行 `npm run build:cloudflare`；<span lang="en">GitHub Pages</span> 請執行 `npm run build:github-pages`。

## 更新文件頁面

<span lang="en">README</span> 是網站英文文件頁面的來源。<span lang="en">GitHub Actions</span> 工作流程 `.github/workflows/site-check.yml` 會將其同步至 `src/pages/documentation/index.md`，並建置 <span lang="en">Cloudflare</span> 及 <span lang="en">GitHub Pages</span> 版本。修改英文文件時，請編輯 <span lang="en">README</span>；建置時會重新產生英文 Markdown 文件頁面，請勿直接修改產生的檔案。繁體中文譯文由人工維護於 `src/pages/documentation/zh.md`；英文文件有變更時，請一併更新相應的中文段落。

## 貢獻者

文件的自動更新由 [**github-actions\[bot\]**](https://github.com/poonchavez/martyrologium-romanum/commits?author=github-actions%5Bbot%5D) 提交。
