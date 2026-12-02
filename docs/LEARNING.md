# ReserveHub 技術學習紀錄

## Sprint 0 · 開發環境

- **功能與位置** · `package.json` 的 scripts、`vite.config.ts`、`vitest.config.ts`、`tsconfig.*.json` 建立 Vue、TypeScript、SCSS 和測試環境。
- **架構取捨與問題** · Vite 負責轉譯和打包，`vue-tsc` 負責檢查 SFC 型別。保留獨立型別關卡，便於在開發和建置時定位錯誤。
- **面試與練習** · Vite build 和 vue-tsc 各自負責什麼？在實驗分支建立一個錯誤的 prop 呼叫，觀察型別檢查和轉譯的差異。

## Sprint 1 · 路由、版面、設計系統與可及性

| 技術 | 關鍵位置與取捨 |
| --- | --- |
| 巢狀路由、按需載入 | `src/router/index.ts` 定義三個區域及其頁面標題。管理區採動態匯入，顧客入口維持直接匯入。建置輸出可觀察各管理區的獨立 chunks。 |
| 元件組合與狀態隔離 | `src/layouts/ManagementShell.vue` 管理共用側欄狀態與事件。Dashboard 和 Admin 各自提供導覽設定。全域 store 會增加跨區域狀態耦合，目前以元件實例管理。 |
| SCSS 與響應式 | `src/assets/styles/abstracts/_breakpoints.scss` 管理 media query，`src/assets/styles/base/_tokens.scss` 提供語意 tokens。`src/views/dashboard/DashboardOverviewView.vue` 將寬表格的捲動限制在命名區域。 |
| SPA 鍵盤焦點 | `src/App.vue` 跳至 main 並於路徑更換後安排焦點。使用 post-flush watcher 等待 DOM。初次載入和 query-only 更新保留原焦點。 |
| 無障礙測試 | `src/__tests__/App.spec.ts` 將路由標題、skip link、初始焦點與導覽焦點拆分。`src/__tests__/ManagementShell.spec.ts` 模擬元素失去 layout box，實際 1023/1024 px 行為由瀏覽器驗證。 |
| 型別與測試工具 | Vue Test Utils 的 `get()` 會在找不到目標時拋錯，可直接檢查查到的元素。需檢查存在或消失時用 `find().exists()`。 |
| 服務邊界 | `src/services/api.ts` 集中 Axios 基本設定，`src/services/restaurantApi.ts` 定義未接入 UI 的型別化請求。Dashboard 統計使用固定測試資料，實際 API 契約待需求確認。 |

- **遇到的問題** · 初次使用 Edge DevTools Protocol 調整視窗時，執行環境未模擬焦點，使跨斷點驗證出現假失敗。啟用頁面焦點模擬後，同一份正式成品通過雙向交接。
- **面試問題** · 為何 SPA 路由切換需要管理焦點？query-only 導覽為何應保留焦點？何時採用 composable 或 Pinia？如何讓寬表格維持表格語意和鍵盤操作？
- **實作練習** · 使用 Tab、Space、Escape 操作側欄並跨越 1023/1024 px。於 Accessibility Tree 比對表格 caption 與四個欄頭。新增測試路由並檢查初始載入、路徑導覽及 query 更新的焦點差異。
