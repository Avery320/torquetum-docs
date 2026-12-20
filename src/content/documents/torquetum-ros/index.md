## 01 / Getting Started

torquetum-ros 是用於 ROS 2 Jazzy Jalisco 的 TypeScript 幾何資料轉換函式庫。提供標準 ROS 2 訊息的建立，以及點、姿態、點雲與碰撞形狀的資料讀取。

### Package

套件使用 ES Modules，匯入名稱為 `torquetm-ros`。可取得原始碼，於套件目錄執行 `pnpm install` 與 `pnpm build`，再將套件加入應用專案。

### Basic Usage

以下範例在 `world` 座標框架中建立一筆 PointStamped 訊息。

```ts
import { toPointStamped } from "torquetm-ros";

const frame = { frameId: "world", stamp: { sec: 0, nanosec: 0 } };
const message = toPointStamped([0.1, 0.2, 0.3], frame);
```

輸出包含 `header` 與 `point`，可交由呼叫端以 `geometry_msgs/msg/PointStamped` 發布。應用程式負責指定 Frame、資料時間戳、Topic 及實際通訊。

## 02 / Geometry Specification

套件以 `TorRosGeometry` 表達已求值的幾何資料。`TorRosGeometryItem` 包含物件識別 `id`、幾何 `geometry` 與選填的 `pose`。

### Geometry Types

| Geometry Type | 資料規格 |
| --- | --- |
| `point` | `position` 為三維點座標。 |
| `polyline` | `points` 為有序頂點，`closed` 定義是否閉合。 |
| `plane` | `origin`、`normal` 與 `direction` 定義原點、Z 軸及 X 軸方向。 |
| `primitive` | 支援 Box、Sphere、Cylinder、Cone，依形狀提供邊長、半徑或高度。 |
| `mesh` | `positions` 為頂點座標，選填 `indices` 為三角面索引。 |
| `group` | `members` 包含一組幾何項目，支援巢狀群組。 |

### Frame & Pose

- 長度與座標以公尺為單位，角度使用弧度。
- `TorRosPose` 使用 `position`（`[x, y, z]`）及 `orientation`（`[x, y, z, w]` 四元數）表示相對父座標的剛體姿態。省略時使用單位變換。
- `TorRosFrame` 提供 `frameId` 和 `stamp`（`sec`、`nanosec`），用於組裝帶有 Header 的訊息。
- `placedGeometry` 展開巢狀群組，保留各成員的識別與相對於根層座標的組合姿態。

縮放與其他非剛體變換應由幾何來源先套入資料。Mesh 使用非退化的三角面與有效的頂點索引。

## 03 / Message Conversion

依幾何資料及使用目的選擇對應的標準 ROS 2 訊息與轉換函式。

### Geometry, Pose & TF

| ROS 2 Message Type | API 與輸入 |
| --- | --- |
| `geometry_msgs/msg/PointStamped` | `toPointStamped` — 單點 |
| `geometry_msgs/msg/PolygonStamped` | `toPolygonStamped` — 單一閉合平面輪廓 |
| `shape_msgs/msg/Plane` | `toPlane` — 無限平面 |
| `shape_msgs/msg/SolidPrimitive` | `toSolidPrimitive` — 基本圖元 |
| `shape_msgs/msg/Mesh` | `toMesh` — 三角網格 |
| `geometry_msgs/msg/PoseStamped` | `toPoseStamped` — 單一 Plane |
| `geometry_msgs/msg/PoseArray` | `toPoseArray` — 一組 Pose |
| `nav_msgs/msg/Path` | `toPath` — 有序的 Pose 序列 |
| `geometry_msgs/msg/TransformStamped` | `toTransformStamped` — Plane 與父子 Frame |
| `tf2_msgs/msg/TFMessage` | `toTFMessage` — 一組 TransformStamped |

`planePosesInFrame` 可將 Plane 幾何轉為 Pose 序列，供 PoseArray 與 Path 使用。`readPoint` 和 `readPose` 可將 ROS 的點位與姿態欄位轉回 `TorRosPoint` 和 `TorRosPose`。

### Visualization

| ROS 2 Message Type | API |
| --- | --- |
| `visualization_msgs/msg/Marker` | `toMarker`、`toMarkerDelete` |
| `visualization_msgs/msg/MarkerArray` | `toMarkerArray` |

支援點（`POINTS`）、折線與座標軸（`LINE_STRIP`、`LINE_LIST`）、Box（`CUBE`）、Sphere（`SPHERE`）、Cylinder（`CYLINDER`）及三角網格（`TRIANGLE_LIST`）。Cone 使用來源提供的三角網格表示，包含多個標記的幾何群組使用 MarkerArray。

Marker 可設定顏色、點大小、線寬、座標軸長度與存續時間。以相同的 `ns` 和 `id` 更新既有標記，使用 `toMarkerDelete` 建立單一標記的移除訊息。

### Point Cloud & Binary Data

- `toPointCloud2` — 將一組 Point 轉為 `sensor_msgs/msg/PointCloud2`，使用 XYZ Float32 欄位。
- `readPointCloud2` — 依來源欄位、位元組順序與步距取得 XYZ，回傳 `frameId` 和 `positions`（`Float32Array`），略過無效座標。
- `readRosBytes` — 將位元組陣列、二進位緩衝區或 Base64 轉為 `Uint8Array`。

## 04 / Planning Scene

支援將幾何資料轉為 MoveIt 的世界碰撞物件與場景差量，訊息規格以 `moveit_msgs` 2.6.0 為準。

### Collision Objects

| API | 功能 |
| --- | --- |
| `toCollisionObject` | 將具名幾何組成 `moveit_msgs/msg/CollisionObject`。 |
| `toPlanningSceneDiff` | 建立 `moveit_msgs/msg/PlanningScene` 世界場景差量。 |
| `readCollisionShape` | 將 SolidPrimitive、Mesh 或 Plane 讀回共用幾何資料。 |

碰撞形狀支援基本圖元與三角網格，無限平面須啟用 `allowInfinitePlanes`。Point 與 Polyline 必須由呼叫端指定適合的碰撞形狀。物件姿態以參考 Frame 為基準，各成員形狀的姿態相對於該物件。

### Scene Updates

使用穩定的物件 ID 新增或更新場景中的幾何，移除時明確指定 ID。

```ts
import { toPlanningSceneDiff } from "torquetm-ros";

const frame = { frameId: "world", stamp: { sec: 0, nanosec: 0 } };
const scene = toPlanningSceneDiff({
  add: {
    frame,
    items: [{
      id: "fixture",
      geometry: { kind: "primitive", shape: "box", size: [0.4, 0.2, 0.1] },
    }],
  },
});
```

將回傳的資料放入 `moveit_msgs/srv/ApplyPlanningScene` 請求的 `scene` 欄位，由呼叫端送出 Service 並確認結果。移除同一物件時使用 `toPlanningSceneDiff({ remove: ["fixture"] })`。
