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

#### Canvas 操作

- 在空白處雙擊或按 Space 開啟元件搜尋。搜尋支援名稱、分類、功能說明及拼字容錯，結果附元件圖示，可用方向鍵及 Enter 或滑鼠新增。Workbench 的指令搜尋沿用相同搜尋規則。
- 滑鼠右鍵拖曳或觸控板滑動可平移，滾輪或雙指捏合可縮放，左鍵拖曳空白處可框選。右側工具列提供 Zoom All、Zoom Selected 及 Minimap。Minimap 尺寸為 120 × 120 px，可拖曳視窗範圍或雙擊定位。節點右鍵可選 Locate Upstream／Downstream，檢視相連的上下游節點。
- Desktop App 可從 Asterism 頁籤右側的 Open Asterism in Window 切換至獨立視窗，關閉後返回 Dock。兩種視窗共用同一個 Project 的節點圖、Undo／Redo 與預覽，切換視窗及調整 Dock 尺寸時維持 Canvas 中心與縮放倍率。

#### Data Tree

在資料連接埠的 Input 或 Output 上按右鍵，即可設定 Flatten、Graft 或 Simplify。Input 先合併接線資料再套用修飾，Output 在節點求值後套用。Flatten 與 Graft 互斥，Simplify 可獨立或在其後使用。再次點選已啟用的修飾即可取消。

可透過 [Match Trees](../asterism/nodes/list/index.html#match-trees) 設定逐分支的項目配對方式，使用 Longest、Shortest 或 Cross Reference 組織後續幾何運算的資料。

[Asterism 元件指南 →](../asterism/nodes/index.html)
