# ReserveHub 技術學習紀錄

## Sprint 0 · 開發環境

- **功能與位置** · `package.json` 的 scripts、`vite.config.ts`、`vitest.config.ts`、`tsconfig.*.json` 建立 Vue、TypeScript、SCSS 和測試環境。
- **架構取捨與問題** · Vite 負責轉譯和打包，`vue-tsc` 負責檢查 SFC 型別。保留獨立型別關卡，便於在開發和建置時定位錯誤。
- **面試與練習** · Vite build 和 vue-tsc 各自負責什麼？在實驗分支建立一個錯誤的 prop 呼叫，觀察型別檢查和轉譯的差異。

## Sprint 1 · 路由、版面、設計系統與可及性

| 技術               | 關鍵位置與取捨                                                                                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 巢狀路由、按需載入 | `src/router/index.ts` 定義三個區域及其頁面標題。管理區採動態匯入，顧客入口維持直接匯入。建置輸出可觀察各管理區的獨立 chunks。                                                                           |
| 元件組合與狀態隔離 | `src/layouts/ManagementShell.vue` 管理共用側欄狀態與事件。Dashboard 和 Admin 各自提供導覽設定。全域 store 會增加跨區域狀態耦合，目前以元件實例管理。                                                    |
| SCSS 與響應式      | `src/assets/styles/abstracts/_breakpoints.scss` 管理 media query，`src/assets/styles/base/_tokens.scss` 提供語意 tokens。`src/views/dashboard/DashboardOverviewView.vue` 將寬表格的捲動限制在命名區域。 |
| SPA 鍵盤焦點       | `src/App.vue` 跳至 main 並於路徑更換後安排焦點。使用 post-flush watcher 等待 DOM。初次載入和 query-only 更新保留原焦點。                                                                                |
| 無障礙測試         | `src/__tests__/App.spec.ts` 將路由標題、skip link、初始焦點與導覽焦點拆分。`src/__tests__/ManagementShell.spec.ts` 模擬元素失去 layout box，實際 1023/1024 px 行為由瀏覽器驗證。                        |
| 型別與測試工具     | Vue Test Utils 的 `get()` 會在找不到目標時拋錯，可直接檢查查到的元素。需檢查存在或消失時用 `find().exists()`。                                                                                          |
| 服務邊界           | `src/services/api.ts` 集中 Axios 基本設定，`src/services/restaurantApi.ts` 定義未接入 UI 的型別化請求。Dashboard 統計使用固定測試資料，實際 API 契約待需求確認。                                        |

- **遇到的問題** · 初次使用 Edge DevTools Protocol 調整視窗時，執行環境未模擬焦點，使跨斷點驗證出現假失敗。啟用頁面焦點模擬後，同一份正式成品通過雙向交接。
- **面試問題** · 為何 SPA 路由切換需要管理焦點？query-only 導覽為何應保留焦點？何時採用 composable 或 Pinia？如何讓寬表格維持表格語意和鍵盤操作？
- **實作練習** · 使用 Tab、Space、Escape 操作側欄並跨越 1023/1024 px。於 Accessibility Tree 比對表格 caption 與四個欄頭。新增測試路由並檢查初始載入、路徑導覽及 query 更新的焦點差異。

## Sprint 1.9 · 公開展示與 CI/CD

| 技術             | 關鍵位置與取捨                                                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SPA Deep Linking | `vercel.json` 讓靜態主機把 SPA 路徑交回 `index.html`，再由 `src/router/index.ts` 的 `createWebHistory` 解析。Hash 路由也能直接載入，但會改變現有網址形式。 |
| 展示與產品邊界   | `src/views/demo/DemoView.vue` 是獨立的 lazy route，沿用 BaseCard 和 tokens。用現有頁面連結展示三區，保留原本布局和業務導覽。                               |
| CI 與發佈        | `.github/workflows/ci.yml` 以唯讀權限在 PR 和 `main` 推送時驗證。Vercel Git 整合負責發佈，功能分支使用 Preview，`main` 使用 Production。                   |
| 可重現安裝       | `npm ci` 發現現有 lockfile 缺少 `@emnapi` 的選用依賴解析。用符合 engine 需求的 Node 24 更新 lockfile，並把 Node 下限與實際鎖定的測試套件對齊。             |
| 路由回歸         | `src/__tests__/App.spec.ts` 驗證展示頁的標題、skip link、三區入口與頁面切換後焦點。正式部署後另以直接導覽和重新整理驗證主機行為。                          |

- **面試問題** · 為何 Vue Router 的 history mode 在點擊連結正常，重新整理深層網址卻可能得到 404？CI 檢查為何應避免 `--fix`？
- **實作練習** · 在本機執行唯讀 CI 指令，比較 Git 工作樹。Vercel 發佈後，在無痕視窗直接貼上三區網址、重新整理，再從 `/demo` 用鍵盤依序進入三區。

### 正式部署結案

- **Vercel Deployment 與 GitHub Actions** · Vercel 以 Vite preset 執行 `npm run build` 並發佈 `dist`。GitHub Actions 對 PR 和 `main` 執行 Node 24、`npm ci`、唯讀格式與 Lint、型別、測試與建置。PR 的 CI 通過與 Vercel 成功部署各自需要確認。
- **npm ci 與 lockfile** · `npm ci` 依照 lockfile 安裝，缺少選用的 `@emnapi` 解析時會因 lockfile 不一致而停止。以符合 engine 的 Node 更新 lockfile 後，再用乾淨安裝確認 Windows、本機 npm 與 Linux runner 的解析結果。
- **Node.js Version Override** · Vercel 專案選 24.x，並以 `package.json` 的 `engines.node` 限制支援範圍。Vercel 的 engine 版本選擇可覆蓋儀表板設定。實際執行版本應以建置環境輸出的 `node -v` 為準。
- **Preview、Production 與 Deployment Protection** · Preview 對應功能分支及 PR，適合審查。Production 由 `main` 更新，公開作品集使用正式網域。Deployment Protection 決定訪客是否需要驗證，應以無痕視窗確認 Production 可免登入存取。
- **SPA Rewrite 與 Deep Linking** · 伺服器交回 `index.html` 後，Vue Router 依原始網址渲染頁面。人工驗證包含直接開啟並重新整理五條路由、從 Demo Portal 進入三區。結案也另外確認五條路由都以公開 HTTP 200 回傳 SPA 入口。[正式 Demo Portal](https://reservehub-flame.vercel.app/demo)
