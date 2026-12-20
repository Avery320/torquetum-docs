透過 ROS Topics 選擇 Topic，使用 Add Topic 加入 Station Tree 的 Display。Inspector 顯示該 Topic 的資訊與屬性。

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
