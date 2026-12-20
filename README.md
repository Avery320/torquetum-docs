# Torquetum Docs

Torquetum 的操作指南、整合功能及版本說明。

## Document

[Torquetum](src/pages/integrations/torquetum/index.astro) 說明可視化、機器人整合與幾何建構功能。

[Asterism 節點指南](src/content/integrations/asterism/nodes/) 說明節點功能、輸入、輸出及操作方式。

[ROS2 指南](src/pages/integrations/ros2/index.astro) 說明 ROS 2 可視化流程與 [Topic 規格](src/content/integrations/ros2/topics/)。

[Semaphore 元件指南](src/content/integrations/semaphore/components/) 說明在 Grasshopper 中訂閱與發布 ROS 2 資料的操作方式、輸入與輸出。

[tor-api](src/pages/integrations/tor-api/index.astro)

[torquetum-ros](src/pages/integrations/torquetum-ros/index.astro)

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
