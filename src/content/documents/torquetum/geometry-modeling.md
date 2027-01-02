---
title: Geometry & Modeling
order: 3
---

Geometry 提供 Torquetum 的共用幾何資料與運算。Modeling 將運算封裝為 Workspace 的手動建模指令及直接編輯操作，Asterism 則以節點和 Data Tree 組織參數化設計。兩種方式共用幾何核心，完成的幾何可用於工作站設計、工件、治具及機器人運動目標設定。

### Geometry Types

| 類型 | 用途 |
| --- | --- |
| Point / Plane | 定義位置與空間方向。 |
| Curve | 建立線、折線、圓弧及 NURBS 等曲線。 |
| Mesh | 離散網格，支援邏輯三角面、四邊面、頂點色彩與拓撲分析。 |
| Surface | 建立曲面及擷取 UV 座標、法向量等資料。 |
| BRep | 使用面、邊與頂點描述精確形體及其拓撲。 |
| Cross Section | 保存平面截面、外輪廓及內部孔洞。 |
| Geometry Group | 將多個不同類型的 Geometry 保存在同一組資料。 |

### Modeling Tools

可從 Ribbon 或指令搜尋啟動建模工具，在目前 Workspace 選取物件、面或邊，依指令取點及輸入參數。建立或編輯幾何時，可先預覽結果再提交到 Project。

- **Point / Plane / Curve** — 建立基本幾何、曲線與控制點。
- **Mesh / Surface / BRep** — 建構形體，進行 Extrude、Loft、Boolean、Fillet 或 Chamfer 等操作。
- **Intersect / Transform** — 計算幾何交集、移動、旋轉及其他空間變換。Split Mesh By Plane 支援分割開放及封閉 Mesh。
- **Gumball / Points On** — 操作物件位姿及可編輯的控制點。

### Model Import

支援匯入 `.3dm` 的 Mesh、Curve 與 Point 顯示資料，依來源單位轉換尺寸並保留圖層階層。

### Asterism

Asterism 使用節點與 Data Tree 組織幾何參數及運算，透過 Workspace Reference 引用專案物件。Preview 顯示求解結果，Bake 將結果建立為 Station Tree 中的正式幾何。一般幾何 Bake 預設加入 Display 群組。

幾何及相關資料節點依照下列主題使用，完整輸入、輸出與限制見各元件指南。

| 主題 | 運算與操作 |
| --- | --- |
| [Point](../asterism/nodes/point/index.html) / [Plane](../asterism/nodes/plane/index.html) | 基本座標、平面建立及對齊、點雲的屬性與查詢。 |
| [Curve](../asterism/nodes/curve/index.html) | 曲線擬合、NURBS 控制資料、圓弧與切線建立、曲面上的曲線及曲線編輯。 |
| [Mesh](../asterism/nodes/mesh/index.html) | 三角及四邊面建立、鄰接關係、網格修整、網格取樣與頂點配色。 |
| [Surface / SubD](../asterism/nodes/surface/index.html) | Loft、Sweep、Pipe、UV 分析、曲面裁切、細分曲面的控制網格與平滑結果。 |
| [BRep](../asterism/nodes/brep/index.html) | 精確形體、拓撲選取、實體加工及質量性質分析。 |
| [Vector / Field](../asterism/nodes/vector/index.html) | 向量、Grid、Voronoi、Delaunay、向量場、場線及區域分析。 |
| [Intersect](../asterism/nodes/intersect/index.html) | 曲線及形體交集、網格切割、截面輪廓及形體碰撞查詢。 |
| [Transform](../asterism/nodes/transform/index.html) | 空間變換、陣列、對齊、投影及幾何形變。 |
| [Math](../asterism/nodes/math/index.html) / [List](../asterism/nodes/list/index.html) | 運算式、序列與集合、矩陣、分支映射及資料流分派。 |
| [Display](../asterism/nodes/display/index.html) | 色彩、圖樣填充、尺寸標註、投影圖面及資料圖表。 |

#### 幾何流程

- **SubD** — 將具有有效拓撲的 Mesh 接入 [SubD from Mesh](../asterism/nodes/surface/index.html#subd-from-mesh)，設定折痕與角點，再以 [Mesh from SubD](../asterism/nodes/surface/index.html#mesh-from-subd) 生成指定細分程度的 Mesh，可預覽或 Bake。
- **向量場** — 使用 [Point Charge](../asterism/nodes/vector/index.html#point-charge) 等場來源建立 Field，再取樣、整合或計算場線，將結果提供後續幾何設計。
- **製圖** — 以 Make2D 視圖元件指定正投影或透視視圖，將 Geometry 與 View 接入 [Make2D](../asterism/nodes/display/index.html#make-2d)，依曲線的可見性及來源索引整理圖面。Display 的 Dimension 元件可加入尺寸標註。

#### Canvas 操作

- 在空白處雙擊或按 Space 開啟元件搜尋。搜尋支援名稱、分類、功能說明及拼字容錯，結果附元件圖示，可用方向鍵及 Enter 或滑鼠新增。Workbench 的指令搜尋沿用相同搜尋規則。
- 滑鼠右鍵拖曳或觸控板滑動可平移，滾輪或雙指捏合可縮放，左鍵拖曳空白處可框選。右側工具列提供 Zoom All、Zoom Selected 及 Minimap。Minimap 尺寸為 120 × 120 px，可拖曳視窗範圍或雙擊定位。節點右鍵可選 Locate Upstream／Downstream，檢視相連的上下游節點。
- 大量元件會依 Canvas 縮放倍率與可視範圍自動精簡呈現。放大並移至元件所在位置即可恢復詳細控制，原有的元件位置、選取範圍及接線維持一致。
- Desktop App 可從 Asterism 頁籤右側的 Open Asterism in Window 切換至獨立視窗，關閉後返回 Dock。兩種視窗共用同一個 Project 的節點圖、Undo／Redo、預覽及操作狀態，切換視窗及調整 Dock 尺寸時維持 Canvas 中心與縮放倍率。

#### Graph 求值

- 重新開啟已有節點的 Project 時先還原 Graph。Asterism 會顯示 Graph ready 或 Saved preview，使用工具列的 **Run Asterism** 開始求值。完成後編輯參數或連線會自動更新受影響的節點，手動 Run 可重新求值完整 Graph。需要 Bake、Geometry Output 的 Send 或啟動 Flow 時，須先取得求值結果。Geometry Input 的 Read 可先接收資料，等 Run 後再更新下游。
- Run 或貼上元件等批次編輯需要等待求值時，Working 對話框顯示進度與目前處理的節點，工作區操作暫停。使用 **Cancel** 中止該輪運算，清理完成後可繼續編輯與儲存，待下一次 Run 才開始求值。拖曳 Slider 與執行中的 Flow 採連續更新，正在求值時可使用工具列上的 Cancel evaluation 中止。
- Flow 使用各事件來源上的 Run Flow、Trigger 與 Stop Flow。手動 Run、取消求值、移除節點或修改接線會停止執行中的 Flow 並清理來源的暫態輸出，相關依賴集中於同一求值流程處理。完成修改及求值後可重新啟動需要的事件來源。

#### Data Tree

在資料連接埠的 Input 或 Output 上按右鍵，即可設定 Flatten、Graft 或 Simplify。Input 先合併接線資料再套用修飾，Output 在節點求值後套用。Flatten 與 Graft 互斥，Simplify 可獨立或在其後使用。再次點選已啟用的修飾即可取消。

可透過 [Match Trees](../asterism/nodes/list/index.html#match-trees) 設定逐分支的項目配對方式，使用 Longest、Shortest 或 Cross Reference 組織後續幾何運算的資料。[Path Mapper](../asterism/nodes/list/index.html#path-mapper) 可用於調整分支路徑及項目順序，Stream Filter、Stream Gate 與其他 List 元件可控制資料分派。

#### Graph 組織

- 使用 [Relay](../asterism/nodes/parameter/index.html#relay) 與 [Receiver](../asterism/nodes/parameter/index.html#receiver) 整理接線。連接埠右鍵選單可直接插入 Relay 或建立 Receiver。
- 選取相容的 Dataflow 節點並使用 Cluster Selection 建立 [Cluster](../asterism/nodes/parameter/index.html#cluster)，系統依接線建立外部接口。使用 Expand Cluster 可展開內部節點並恢復原有的外部連線與動態插槽順序。
- 複製、剪下與貼上選取的子圖時，系統一併處理其內部連線。貼上的節點及其受影響的依賴使用同一批求值，可透過 Undo／Redo 還原批次編輯。
- [Data Dam](../asterism/nodes/parameter/index.html#data-dam) 可手動或依秒數更新下游的 Data Tree，適合控制預覽及運算結果的更新頻率。

[Asterism 元件指南 →](../asterism/nodes/index.html)
