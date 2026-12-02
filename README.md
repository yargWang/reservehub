# ReserveHub

ReserveHub 是餐廳預約與營運管理平台的前端。目前提供顧客入口、餐廳營運總覽與平台管理總覽。

## 快速開始

使用 Node.js 22.18 以上的 22.x，或 Node.js 24.12 以上版本。

```sh
npm ci
npm run dev
```

依 Vite 顯示的網址開啟本機網站。建議使用 VS Code 的 Vue (Official) 擴充套件。

| 區域 | 路由 | 目前功能 |
| --- | --- | --- |
| Customer | `/`、`/restaurants` | 首頁、探索餐廳入口與靜態介紹 |
| Restaurant Dashboard | `/dashboard` | 模擬營運指標、可用鍵盤橫向捲動的近期預約表格 |
| Platform Admin | `/admin` | 模擬平台統計 |

餐廳列表、搜尋、預約建立與管理、後端資料串接及登入授權尚待實作。管理區路由目前可直接開啟。現有頁面可在沒有 API 或環境變數的情況下運行。

## 架構

- Vue 3 Composition API、TypeScript、Vite 與 Vue Router 提供應用骨架。`src/router/index.ts` 定義三個區域，Dashboard 與 Admin 按路由載入。
- 管理區共用 `src/layouts/ManagementShell.vue` 的導覽與焦點處理，各區域自行定義導覽項目。側欄狀態屬於個別 Shell。
- `src/assets/styles/` 提供 SCSS 斷點、mixins 與設計 tokens。Pinia 已註冊，現有頁面使用元件本地狀態。
- `src/services/` 有 Axios client 與型別化餐廳讀取服務，尚未接入畫面。API client 讀取 `VITE_API_BASE_URL`。
- 部署靜態成品時，將應用路徑回退至 `index.html`，以支援直接開啟 SPA 路由。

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

開發規則見 [AGENTS.md](AGENTS.md)。里程碑與待人工驗證事項見 [開發進度](docs/PROGRESS.md)，技術複習見 [學習紀錄](docs/LEARNING.md)。
