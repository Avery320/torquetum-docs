## <span id="section-01"></span>01 / Connection

在 Project Settings 的 ROS 區域設定與 ROS 2 系統的連線。

### Project Settings

| 欄位 | 說明 |
| --- | --- |
| Bridge type | 選擇 ROS Bridge、Foxglove Bridge 或 None。 |
| URL | 已啟動的 Bridge WebSocket 位址。 |
| ROSBridge URL | Foxglove 模式下的發布端點。留空時使用相同主機的 9091 port。 |

### Bridge

- **ROS Bridge** — 透過 rosbridge 連接 ROS 2，支援 Topic 訂閱、Service 與 Action。Publish 使用 ROSBridge 2.7。
- **Foxglove Bridge** — 支援 Topic 訂閱、Service、Action 及機器人資源取得。發布使用 ROSBridge 2.7 連線。

連線後，於 ROS Topics 面板確認可用的 Topic 與 Message Type。

## <span id="section-02"></span>02 / Topics & Display

透過 ROS Topics 選擇 Topic，使用 Add Topic 加入 Station Tree 的 Display。Inspector 顯示該 Topic 的資訊與屬性。使用 Asterism 的 Subscribe 元件時，若重新開啟專案或取消求值後 Graph 尚待求值，先 Run Asterism，再按 Subscribe。

### Supported Messages

| 功能 | ROS 2 Message Type |
| --- | --- |
| Transforms | `tf2_msgs/msg/TFMessage` |
| Camera | `sensor_msgs/msg/Image`、`sensor_msgs/msg/CompressedImage` |
| Markers | `visualization_msgs/msg/Marker`、`visualization_msgs/msg/MarkerArray` |
| Point Cloud | `sensor_msgs/msg/PointCloud2` |
| Point & Pose | `geometry_msgs/msg/PointStamped`、`geometry_msgs/msg/PoseStamped`、`geometry_msgs/msg/PoseArray` |
| Path | `nav_msgs/msg/Path` |
| Planning Scene | `moveit_msgs/msg/PlanningScene` |

### Display

- **Workspace** — 依 Project Frame 與 TF 顯示空間資料。
- **TF Graph** — 檢視收到的 Frame 父子關係。
- **Camera** — 檢視影像，Workspace 中的相機投影另需 CameraInfo 與 TF。
- **Robot Control** — 透過 `sensor_msgs/msg/JointState` 接收機器人的關節狀態。

## <span id="section-03"></span>03 / Publish

在 Workspace 或 Station Tree 選取資料後，可由 ROS2 Ribbon 的 Publish 群組發布。Asterism 亦可直接從資料流中發布相同類型的訊息，重新開啟或取消 Graph 求值後，須先 Run Asterism，再執行元件的 Publish。

### Publish Messages

| Torquetum 資料 | ROS 2 訊息 |
| --- | --- |
| Geometry | Marker、MarkerArray |
| Point | PointCloud2、PointStamped |
| Plane | PoseStamped、PoseArray |
| Plane Sequence / OLP Result | Path |
| Frame | TFMessage |
| Collision Geometry | PlanningScene |

### Quality of Service (QoS)

Publish 共用 Durability、Reliability、History 與 Depth，並依幾何快照、TF 與 PlanningScene 設定預設值。一般空間訊息可指定 Topic 與 Frame，TFMessage 使用 `/tf` 的父子 Frame 關係。

### Publication Management

- 再次 Publish 可更新原發布來源。
- 刪除自己發布的 Display 或其 Station 來源時，會釋放相應發布。
- Asterism 使用 Publish、Stop 管理發布，並可使用 Bake 將 Topic 加入 Display。

[Asterism ROS2 元件 →](../asterism/nodes/ros/index.html)

## <span id="section-04"></span>04 / Services & Actions

透過標準 ROS 2 Service 與 Action，Torquetum 可向已連線的 ROS 2 系統發出請求。

### Service

| 功能 | 說明 |
| --- | --- |
| Call Service | 指定 Service 名稱、型別與 Request，取得 Response。 |
| Apply / Remove Planning Scene | 透過 MoveIt Service 新增、更新或移除相關碰撞物件。 |

### Action

| 功能 | 說明 |
| --- | --- |
| Send Action | 指定 Action 名稱、型別與 Goal，送出執行請求並取得結果。 |
| MoveIt Plan & Execute | 使用目標關節姿態及 Planning Group 送出規劃與執行請求。 |

Call Service 與 Send Action 可從指令搜尋或 Asterism 操作。使用 Asterism 時，先完成 Graph 求值以取得目前的 Request 或 Goal。Asterism 的 Action 元件提供 Feedback、Result、Status 與 Cancel。MoveIt 的規劃與執行可透過 Robot Control 與 Asterism 使用。可用服務與動作依所連線的 ROS 2 系統及 Bridge 設定而定。
