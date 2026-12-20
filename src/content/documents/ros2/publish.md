在 Workspace 或 Station Tree 選取資料後，可由 ROS2 Ribbon 的 Publish 群組發布。Asterism 亦可直接從資料流中發布相同類型的訊息。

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
