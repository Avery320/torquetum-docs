## 01 / Getting Started

Tor API V0.0 提供本機 HTTP 專案配對、狀態查詢與 Asterism 幾何交換。使用 Torquetum Desktop App 或由 Torquetum Server 提供的本機 Web，於 Project Settings 的 External Connections 複製 Pairing code。外部程式透過配對取得專案的 Endpoint 與授權，開啟專案後即可交換幾何。

Grasshopper 可使用 [Nuncius](https://github.com/Avery320/nuncius) 進行配對、發送及接收。

## 02 / Geometry Exchange

- **[Geometry Input](../asterism/nodes/exchange/index.html#geometry-input)** — 外部程式發送 Geometry Collection 至指定 ID，Asterism 使用相同 ID 按 Read 取用，必要時再 Bake 到 Station。
- **[Geometry Output](../asterism/nodes/exchange/index.html#geometry-output)** — 接入幾何後按 Send，外部程式讀取指定 ID 的快照並確認該次接收。

若重新開啟專案或取消求值後 Asterism 尚待求值，可先按 Read 接收外部資料，再使用 Run Asterism 更新 Graph。Send 使用已完成求值的幾何結果。

Geometry Collection 使用公尺制的 Project 座標，以分支 Path 與 Items 保存混合幾何。Input／Output 連接埠的 Flatten、Graft、Simplify 會改變求值後的樹結構，外部程式可依原有 Collection 格式接收結果。

HTTP 介面使用 V0.0，目前 Geometry Collection 支援 `schemaVersion` 0.0 及 0.1。0.1 擴充精確 Circle、Arc、NURBS，以及保留三角面、四邊面、頂點法向量與顏色的 Mesh。外部程式可透過 `GET /v0.0/project` 的 `collectionVersions` 和 `kinds` 確認相容的格式。

## 03 / API Reference

完整 HTTP 請求、授權、回執、幾何型別與傳輸限制由 Torquetum API 儲存庫維護。

- [Tor API 使用指南](https://github.com/Avery320/torquetum-api#readme)
- [OpenAPI 契約](https://github.com/Avery320/torquetum-api/blob/main/contracts/openapi.yaml)
- [Geometry Collection Schema](https://github.com/Avery320/torquetum-api/blob/main/contracts/geometry-collection.schema.json)
