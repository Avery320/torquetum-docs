# 撰寫 Asterism 節點指南

每個節點使用 `components/<groupId>/<node-slug>.md`。檔名以小寫英文和連字號命名，子分類以 `category` 指定。複製 [節點範本](node-template.md) 開始撰寫。

## 卡片資料

YAML frontmatter 以 `---` 起訖。填寫 `title`、`description`、`groupId`、`group`、`groupOrder`、`category` 與 `order`。`groupOrder` 為主題順序，`order` 為該主題內跨子分類的節點順序，兩者皆使用非負整數。分類、名稱與順序以 Asterism 的介面為準。沒有子分類的節點將 `category` 設為 `""`。

按產品介面順序列出 `inputs`、`outputs` 和 `controls`。每個欄位填寫 `name`、`type`、`description`，有設定時加上 `defaultValue` 或 `options`。顯示值以字串填寫，例如 `"0"` 或 `"false"`。Control 描述節點上的設定，Input 描述接線插槽。具物理量單位的欄位依 Project 長度單位換算（長度、面積、體積、面積二次矩及體積二次矩分別為長度單位的 1 至 5 次方），預設值記錄欄位顯示的數值。動態插槽記載編號起點、建立方式及資料形態。

網站用 `groupId` 與 `title` 取得相符的 [SVG 圖示](../../../../assets/torquetum-ui/asterism-icons.json)，沒有個別圖示的節點沿用共用 Geometry Node 圖示。

## 操作說明

從讀者要完成的操作開始，交代上游節點、接線方式及預期輸出。需要時補充單位、數值範圍、幾何條件、List／Data Tree 行為及一個可重現的範例。欄位規格放在卡片資料，正文聚焦於操作。相關節點使用相對連結。

共用的 Graph 求值、Canvas、預覽及 Flow 生命週期由 Torquetum 的 [Geometry & Modeling 指南](../../torquetum/geometry-modeling.md) 說明。依賴求值結果的元件應交代使用 Run Asterism 的時機，個別元件聚焦自己的操作條件及輸出。

建置指南時會逐份檢查[網站資料結構](../../../../content.config.ts)。[指南建置方式](../../../../../README.md)
