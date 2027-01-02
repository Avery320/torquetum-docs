---
title: Collaboration & Extensions
order: 7
---

### Project Sync

在區域網路透過 Share Project 分享已儲存的 Project。其他裝置可由 Available Projects 選擇專案、Request Connection，經分享者核准後加入。

共享內容包含 Station 編輯、幾何資產、Robot 來源與 TCP，以及 ROS 連線設定。各裝置可保有自己的 Workspace 視角、版面配置、Asterism 節點圖與 Saved Preview，並各自執行 Graph 求值及連線至 ROS Bridge。

### AR Viewer

在支援 WebXR immersive-ar 的裝置上，透過 AR Viewer 將 Project 的機器人、幾何模型及 ROS 顯示放置於實際空間中觀察。

### External Connections

- **Tor API** — 經 Project Settings 的 External Connections 配對，透過 Asterism 的 Geometry Input 與 Geometry Output，使用 Read 或 Send 與外部程式交換幾何 Data Tree。重開專案後先 Run Asterism 取得資料結果，再使用 Send。
- **Semaphore** — 在 Rhino / Grasshopper 中取得機器人與感測資料，或透過 ROS 2 發布設計幾何及場景資料。

[Semaphore 元件指南 →](../semaphore/components/index.html)
