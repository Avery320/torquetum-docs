---
title: ROS2 Integration
order: 6
---

ROS2 功能將 Project 中的設計幾何與外部機器人系統的即時資料建立連結，支援 Topic 訂閱與發布，以及 Service 與 Action。

### Connection

在 Project Settings 設定 ROS Bridge 或 Foxglove Bridge 的連線位址。透過 ROS Topics 確認可用的 Topic 與 Message Type。

### Live Data & Display

- **TF** — 解析外部 Frame 的座標關係，將可對齊的空間資料帶入 Project。
- **Geometry & Sensors** — 顯示 Marker、點雲、相機影像、Pose、Path 與 Planning Scene 等資料。
- **Robot Feedback** — 接收 JointState 更新機器人姿態，並可在本機調整目標姿態時透過 ROS Feedback Ghost 對照回報。

選擇 ROS Topics 中的 Topic 並使用 Add Topic，可將顯示項目加入 Station Tree 的 Display。

### Publish & Control

透過 ROS2 Ribbon 或 Asterism 將幾何、Frame、姿態序列與已求解的 OLP 路徑發布給外部 ROS 2 系統。使用 Asterism 的 Publish、Service 或 Action 前，若重新開啟的 Graph 尚待求值，先 Run Asterism 取得接線資料。可透過 Service 更新 MoveIt 的 Planning Scene，或使用 MoveIt Plan & Execute 提交目標關節值，由外部 MoveIt 進行規劃與執行。

[ROS2 操作指南 →](../ros2/index.html)
