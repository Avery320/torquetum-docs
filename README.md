# Torquetum Docs

Torquetum 的操作指南、整合功能及版本說明。

## Document

[Torquetum](src/pages/integrations/torquetum/index.astro) 說明 Project、Workspace、幾何建模、Asterism 操作與機器人整合功能。

[Asterism 節點指南](src/content/documents/asterism/components/) 說明節點功能、輸入、輸出及操作方式。

[ROS2 指南](src/pages/integrations/ros2/index.astro) 說明 ROS 2 連線、Topic 顯示、發布與 Service、Action 操作。

[Semaphore 元件指南](src/content/documents/semaphore/components/) 說明在 Grasshopper 中訂閱與發布 ROS 2 資料的操作方式、輸入與輸出。

[tor-api](src/pages/integrations/tor-api/index.astro) 說明本機 HTTP 專案配對及 Asterism 幾何交換。

[torquetum-ros](src/pages/integrations/torquetum-ros/index.astro) 說明 ROS 2 Jazzy 幾何契約、標準訊息及 MoveIt 轉換。

## Blog

[文章](src/content/blog/) 記錄 Torquetum 與整合專案的發布消息。

## 本地預覽

使用 Node.js 及 pnpm 安裝依賴並啟動文件網站。

```sh
pnpm install
pnpm dev
```

使用 `pnpm build` 產生靜態網站至 `dist/`。

使用 `pnpm exec playwright install chromium webkit` 安裝測試瀏覽器，再以 `pnpm test` 建置並驗證文件網站。

## Studio 整合

`pnpm build:studio <輸出目錄>` 產生供 Studio 載入的靜態文件。Document 總覽與 Studio 側欄共用 [navigation.mjs](navigation.mjs) 中的頁面名稱、順序、路徑及分類。

圖示、字型及共用樣式的快照存放於 `src/assets/torquetum-ui/`，隨文件網站獨立建置。

Torquetum 主專案透過 Git submodule 固定本文件站的版本，Studio 的 Web 與 Desktop 建置共用這份操作指南。更新指南後，可在主專案執行 `pnpm --filter @torquetum/studio prepare:assets` 重新產生內嵌文件。模組的開發 API Reference 由 Torquetum 各 TypeScript 套件的 TypeDoc 管理。
