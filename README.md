# ReserveHub

[![Live Demo](https://img.shields.io/badge/Live%20Demo-ReserveHub-0f766e)](https://reservehub-flame.vercel.app/demo)
[![GitHub Actions CI](https://github.com/yargWang/reservehub/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/yargWang/reservehub/actions/workflows/ci.yml)

**[開啟正式 Demo Portal](https://reservehub-flame.vercel.app/demo)** · [Customer Frontend](https://reservehub-flame.vercel.app/) · [Restaurant Dashboard](https://reservehub-flame.vercel.app/dashboard) · [Platform Admin](https://reservehub-flame.vercel.app/admin)

> **Development Preview · Mock Data**
>
> 顧客端提供靜態探索頁，管理區展示模擬資料。

ReserveHub 是餐廳預約與營運管理平台的前端。目前提供顧客入口、餐廳營運總覽與平台管理總覽。

## 快速開始

使用 Node.js 22.22.2 以上的 22.x，或 24.15 以上的 24.x。CI 與 Vercel 使用 Node.js 24.x。

```sh
npm ci
npm run dev
```

依 Vite 顯示的網址開啟本機網站。建議使用 VS Code 的 Vue (Official) 擴充套件。

| 區域                 | 路由                | 目前功能                                     |
| -------------------- | ------------------- | -------------------------------------------- |
| Customer             | `/`、`/restaurants` | 首頁、探索餐廳入口與靜態介紹                 |
| Restaurant Dashboard | `/dashboard`        | 模擬營運指標、可用鍵盤橫向捲動的近期預約表格 |
| Platform Admin       | `/admin`            | 模擬平台統計                                 |

餐廳列表、搜尋、預約建立與管理、後端資料串接及登入授權尚待實作。管理區路由目前可直接開啟。現有頁面可在沒有 API 或環境變數的情況下運行。

## 面試展示

從 `/demo` 開始，依序開啟顧客前台、餐廳營運後台與平台管理後台。顧客前台的首頁提供「作品展示」連結。兩個後台可用「返回前台」回到首頁，再回到展示入口。

顧客區提供靜態探索頁，管理區使用模擬資料。展示頁列出可操作的入口、目前功能的限制與 GitHub 儲存庫連結。

## 技術棧

Vue 3、TypeScript、Vite、Vue Router、Pinia、SCSS、Axios、date-fns、Lucide、Vitest、GitHub Actions 與 Vercel。Axios 服務與 Pinia 已配置，展示頁目前以靜態及模擬資料呈現。

## 架構

- Vue 3 Composition API、TypeScript、Vite 與 Vue Router 提供應用骨架。`src/router/index.ts` 定義三個區域，Dashboard 與 Admin 按路由載入。
- 管理區共用 `src/layouts/ManagementShell.vue` 的導覽與焦點處理，各區域自行定義導覽項目。側欄狀態屬於個別 Shell。
- `src/assets/styles/` 提供 SCSS 斷點、mixins 與設計 tokens。Pinia 已註冊，現有頁面使用元件本地狀態。
- `src/services/` 有 Axios client 與型別化餐廳讀取服務，尚未接入畫面。API client 讀取 `VITE_API_BASE_URL`。
- `/demo` 有獨立的按需載入路由。所有區域透過同一個跳轉連結與 SPA 焦點管理機制使用各自的主要地標。

## 驗證

```sh
npm run format
npm run lint
npm run type-check
npm run test:unit -- --run
npm run build
git diff --check
```

Vitest 搭配 Vue Test Utils 和 jsdom 驗證渲染、路由與事件。建置後可用 `npm run preview` 檢查正式成品。

GitHub Actions 針對以 `main` 為目標的 PR 和推送至 `main` 執行 `npm ci`、`npm run check:format`、`npm run check:lint`、型別檢查、單元測試與正式建置。這兩個 check 指令分別檢查 `src/` 格式與儲存庫 Lint，並保留上面可自動修正的開發指令。

## Vercel 部署

Vercel 已串接 GitHub 儲存庫。GitHub Actions 執行程式品質檢查，Vercel 的 Git 整合則依分支自動建置及發佈。

| 設定              | 值                                        |
| ----------------- | ----------------------------------------- |
| Framework Preset  | Vite                                      |
| Root Directory    | 儲存庫根目錄 `.`                          |
| Build Command     | `npm run build`                           |
| Output Directory  | `dist`                                    |
| Node.js Version   | `24.x`，符合 `engines.node` 的 `^24.15.0` |
| Production Branch | `main`                                    |

`vercel.json` 將 SPA 的網址回寫到 `/index.html`，保留原本網址供 `createWebHistory` 解析。Vite 仍會產出各區域的獨立 chunks。展示使用模擬資料，部署無需 API 金鑰或環境變數。

功能分支與 PR 會建立獨立的 Preview Deployment，連結的可存取範圍依 Deployment Protection 設定而定。合併至 `main` 會更新 Production。正式網站可免登入存取，已人工驗證首頁、Demo Portal、靜態探索頁與兩個管理區的直達及重新整理。

開發規則見 [AGENTS.md](AGENTS.md)。里程碑與待人工驗證事項見 [開發進度](docs/PROGRESS.md)，技術複習見 [學習紀錄](docs/LEARNING.md)。
