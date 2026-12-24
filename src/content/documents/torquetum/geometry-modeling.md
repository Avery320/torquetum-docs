---
title: Geometry & Modeling
order: 3
---

在 Workspace 建立及編輯幾何，用於工作站設計、工件與治具建構，以及後續的空間座標和運動目標設定。

### Geometry Types

| 類型 | 用途 |
| --- | --- |
| Point / Plane | 定義位置與空間方向。 |
| Curve | 建立線、折線、圓弧及 NURBS 等曲線。 |
| Mesh | 建立及編輯三角網格。 |
| Surface | 建立曲面及擷取 UV 座標、法向量等資料。 |
| BRep | 使用面、邊與頂點描述形體及其拓撲。 |

### Modeling Tools

可從 Ribbon 或指令搜尋啟動建模工具，在目前 Workspace 選取物件、面或邊，依指令取點及輸入參數。建立或編輯幾何時，可先預覽結果再提交到 Project。

- **Point / Plane / Curve** — 建立基本幾何、曲線與控制點。
- **Mesh / Surface / BRep** — 建構形體，進行 Extrude、Loft、Boolean、Fillet 或 Chamfer 等操作。
- **Intersect / Transform** — 計算幾何交集、移動、旋轉及其他空間變換。
- **Gumball / Points On** — 操作物件位姿及可編輯的控制點。

### Model Import

支援匯入 `.3dm` 的 Mesh、Curve 與 Point 顯示資料，依來源單位轉換尺寸並保留圖層階層。

### Asterism

Asterism 使用節點與 Data Tree 組織幾何參數及運算，透過 Workspace Reference 引用專案物件。Preview 顯示求解結果，Bake 將結果建立為 Station Tree 中的正式幾何。一般幾何 Bake 預設加入 Display 群組。

幾何節點支援曲線建立與分割、曲面掃掠及控制點編輯、BRep 加工、Mesh 拓撲分析，以及平面區域布林與 Voronoi 等幾何圖樣。各元件說明包含輸入、輸出、參數及使用方式。

可透過 [Match Trees](../asterism/nodes/list/index.html#match-trees) 設定逐分支的項目配對方式，使用 Longest、Shortest 或 Cross Reference 組織後續幾何運算的資料。

[Asterism 元件指南 →](../asterism/nodes/index.html)
