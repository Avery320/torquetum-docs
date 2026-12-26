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

## 03 / Standard Messages & Conversion

以下依 ROS 2 Jazzy 的標準訊息定義整理幾何資料欄位、轉換 API 與目前的實作範圍。

### Header & Data Types

`std_msgs/msg/Header` 提供空間訊息的參考座標與時間。套件由 `TorRosFrame` 組裝 Header，要求有效的時間戳與非空 Frame ID。

| 欄位 | 標準資料型別 | 定義 |
| --- | --- | --- |
| `frame_id` | `string` | 資料所依據的座標框架。 |
| `stamp` | `builtin_interfaces/msg/Time` | `sec` 為 int32 秒數，`nanosec` 為 uint32 奈秒數，範圍 0 至 999,999,999。 |

幾何資料使用以下 `geometry_msgs/msg` 基本型別。

| 型別 | 標準資料欄位 | 定義 |
| --- | --- | --- |
| Point | `float64 x, y, z` | 三維點位置。 |
| Point32 | `float32 x, y, z` | 單精度三維點位置，用於 Polygon 等訊息。 |
| Vector3 | `float64 x, y, z` | 三維向量，例如 Transform 的平移量。 |
| Quaternion | `float64 x, y, z, w` | 四元數旋轉。套件於姿態轉換時將其正規化。 |

### Point & Polygon

| ROS 2 Message | 標準資料欄位 | 轉換 API |
| --- | --- | --- |
| `geometry_msgs/msg/PointStamped` | `header`、`point`（Point） | `toPointStamped` |
| `geometry_msgs/msg/PolygonStamped` | `header`、`polygon`（Polygon） | `toPolygonStamped` |

- `toPointStamped` 接收單一 Point，可套用物件姿態後取得指定 Frame 中的點座標。`readPoint` 將 Point 欄位讀為 `TorRosPoint`。
- Polygon 以 `Point32[] points` 表達一條有序輪廓，首尾隱含相連。`toPolygonStamped` 接收閉合的 Polyline，要求至少三個非共線的共平面頂點，輸出會移除與起點相同的末點。
- 開放曲線可使用 Marker 顯示，多個輪廓可使用 MarkerArray。具有孔洞的填充形狀可由來源幾何提供三角網格。

### Pose, Path & TF

| ROS 2 Message | 標準資料欄位 | 轉換 API |
| --- | --- | --- |
| `geometry_msgs/msg/Pose` | `position`（Point）、`orientation`（Quaternion） | `readPose` |
| `geometry_msgs/msg/PoseStamped` | `header`、`pose`（Pose） | `toPoseStamped` |
| `geometry_msgs/msg/PoseArray` | `header`、`poses`（Pose[]） | `toPoseArray` |
| `nav_msgs/msg/Path` | `header`、`poses`（PoseStamped[]） | `toPath` |
| `geometry_msgs/msg/Transform` | `translation`（Vector3）、`rotation`（Quaternion） | TransformStamped 的組成欄位。 |
| `geometry_msgs/msg/TransformStamped` | `header`、`child_frame_id`、`transform`（Transform） | `toTransformStamped` |
| `tf2_msgs/msg/TFMessage` | `transforms`（TransformStamped[]） | `toTFMessage` |

Plane 的原點與座標軸可建立剛體姿態。`toPoseStamped` 轉換單一 Plane，`planePosesInFrame` 依序展開 Plane 群組並套用其擺放。`toPoseArray` 與 `toPath` 接收 `TorRosPose[]`，皆接受空序列。`readPose` 將 Pose 的位置與旋轉欄位還原為 `TorRosPose`。

PoseArray 使用共同 Header 描述一組 Pose。Path 中的每個項目為 PoseStamped，目前 `toPath` 使用呼叫端提供的共同 Frame 與時間戳組裝有序姿態。

`toTransformStamped` 表達 Child Frame 相對於 Header Frame 的平移與旋轉。父子 Frame ID 必須不同，且須為不含前導斜線或空白的名稱。使用 `toTFMessage` 可組裝多筆 TransformStamped。

### Shape Messages

| ROS 2 Message | 標準資料欄位 | 轉換 API |
| --- | --- | --- |
| `shape_msgs/msg/Plane` | `coef`（float64[4]） | `toPlane` |
| `shape_msgs/msg/Mesh` | `vertices`（Point[]）、`triangles`（MeshTriangle[]） | `toMesh` |
| `shape_msgs/msg/SolidPrimitive` | `type`（uint8）、`dimensions`（float64[<=3]）、`polygon`（Polygon） | `toSolidPrimitive` |

這三種訊息記錄幾何形狀，參考 Frame 與擺放姿態由外層訊息或呼叫端提供。CollisionObject 以形狀訊息與對應的 Pose 保存物件擺放，Marker 則透過其顯示類型、尺寸及點座標表達相應的幾何。`readCollisionShape` 依 `primitive`、`mesh` 或 `plane` 類型驗證及解碼形狀，還原為共用幾何資料。

#### SolidPrimitive

| 標準 Type | 值 | Dimensions | 目前轉換支援 |
| --- | --- | --- | --- |
| BOX | 1 | X、Y、Z 軸邊長 | 支援 |
| SPHERE | 2 | Radius | 支援 |
| CYLINDER | 3 | Height、Radius | 支援 |
| CONE | 4 | Height、Radius | 支援 |
| PRISM | 5 | Height，底面為 `polygon` 的逆時針 XY 頂點 | 尚未實作 |

Jazzy 的基本圖元以包圍盒中心作為局部原點。Cylinder 與 Cone 的高度方向沿局部 Z 軸，Cone 的頂點位於正 Z 方向。

`toSolidPrimitive` 目前轉換 Box、Sphere、Cylinder 及 Cone，尺寸須為正且有限的數值。這四種輸出的 `polygon.points` 為空集合。

#### Plane & Mesh

- Plane 使用 `[a, b, c, d]` 表示無限平面方程式 `ax + by + cz + d = 0`。例如法向量沿正 Z 軸且 Z 為 3 的平面，經 `toPlane` 轉換後的係數為 `[0, 0, 1, -3]`。需要保留 Plane 的原點及座標軸方向時，可使用 PoseStamped 或 TransformStamped 表達其姿態。
- Mesh 的 `vertices` 保存頂點，MeshTriangle 的 `vertex_indices`（uint32[3]）保存零起算的三個頂點索引。`toMesh` 接收三角網格，可使用索引或依序提供每個三角面的三個頂點。編碼與解碼共用座標、索引及三角面面積檢查。

### Visualization

`visualization_msgs/msg/Marker` 用於三維幾何顯示。MarkerArray 的 `markers` 由多筆 Marker 構成，每筆 Marker 都有自己的 Header。

| Marker 欄位 | 定義 |
| --- | --- |
| `header` | 顯示所在的參考 Frame 與時間戳。 |
| `ns`、`id` | 名稱空間與 int32 整數 ID，組成標記的識別值。 |
| `type`、`action` | int32 顯示類型及操作。標準操作包含 ADD / MODIFY（0）、DELETE（2）及 DELETEALL（3）。 |
| `pose`、`scale` | 物件姿態與各軸顯示尺度。 |
| `color`、`colors` | 整體及逐點的 RGBA 顏色。色彩欄位的值為 0 至 1，逐點顏色可為空集合或與點數相同。 |
| `points` | Point[]，由各顯示類型決定用途。 |
| `lifetime`、`frame_locked` | 存續時間（Duration）及是否持續依據來源 Frame 更新變換。 |
| `text`、`texture_resource`、`texture`、`uv_coordinates`、`mesh_resource`、`mesh_file`、`mesh_use_embedded_materials` | 文字、貼圖及網格資源欄位。 |

目前 `toMarker` 與 `toMarkerArray` 產生以下顯示類型。

| Marker Type | 值 | 幾何與尺度定義 |
| --- | --- | --- |
| CUBE | 1 | Box，`scale` 為 X、Y、Z 軸邊長。 |
| SPHERE | 2 | Sphere，`scale` 各軸使用直徑。 |
| CYLINDER | 3 | Cylinder，`scale.x`、`scale.y` 使用直徑，`scale.z` 使用高度。 |
| LINE_STRIP | 4 | 連續折線，閉合時補上起點。`scale.x` 為線寬。 |
| LINE_LIST | 5 | 成對線段及 Plane 座標軸，`scale.x` 為線寬。 |
| POINTS | 8 | 點位，`scale.x`、`scale.y` 為點的顯示尺寸。 |
| TRIANGLE_LIST | 11 | 三角網格，依面索引展開為每三點一面，`scale` 為 [1, 1, 1]。 |

Cone 的顯示轉換需提供來源的三角網格。套件的文字、網格資源與貼圖欄位使用預設空資料，三角網格透過 TRIANGLE_LIST 提供。

`toMarker` 用於單一幾何標記，`toMarkerArray` 可將非空的群組或多筆幾何展開為一組標記。可設定 `color`、`pointSize`、`lineWidth`、`planeAxisLength` 及 `lifetime`，預設 lifetime 為零（持續顯示），frame_locked 為 false。

套件以 `namespace` 及各物件的穩定 ID 建立標記身分。重用相同的 `ns`、`id` 可透過 ADD（0）更新既有標記。`toMarkerDelete` 組裝移除指定標記的 DELETE（2）訊息。

### Point Cloud & Binary Data

`sensor_msgs/msg/PointCloud2` 使用二進位資料保存點雲，透過 PointField 描述每個點的欄位配置。

| 標準欄位 | 定義 |
| --- | --- |
| `header` | 點雲的參考 Frame 與資料時間。 |
| `height`、`width` | uint32 列數與每列點數。 |
| `fields` | PointField[]，記錄每個資料欄位的名稱、位元組偏移、型別及元素數。 |
| `is_bigendian` | 位元組順序。 |
| `point_step`、`row_step` | uint32 單點與每列所占的位元組數。 |
| `data` | uint8[]，依每列步距排列的二進位資料。 |
| `is_dense` | 是否所有點皆有效。 |

PointField 的 `name` 為 string、`offset` 及 `count` 為 uint32，`datatype` 為 uint8。Jazzy 定義 INT8（1）、UINT8（2）、INT16（3）、UINT16（4）、INT32（5）、UINT32（6）、FLOAT32（7）及 FLOAT64（8）。

`toPointCloud2` 將一組 Point 轉換到指定 Frame，使用 height 為 1、width 為點數的點雲格式。現行 XYZ 輸出配置如下。

| PointField | Offset | Datatype | Count |
| --- | --- | --- | --- |
| x | 0 | FLOAT32（7） | 1 |
| y | 4 | FLOAT32（7） | 1 |
| z | 8 | FLOAT32（7） | 1 |

輸出使用 little-endian 位元組順序，`point_step` 為 12 bytes，`row_step` 為點數乘以 12，`is_dense` 為 true。

- `readPointCloud2` 依 XYZ 欄位的資料型別、偏移、位元組順序與每列步距解析點雲，XYZ 欄位的 `count` 須各為 1，非空點雲的資料長度須符合 `row_step × height`。回傳 `frameId` 與 XYZ `Float32Array positions`，略過無效座標。
- `readRosBytes` 將位元組陣列、二進位緩衝區或 Base64 轉為 `Uint8Array`。JSON 陣列的值須為 0 至 255 的整數。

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
