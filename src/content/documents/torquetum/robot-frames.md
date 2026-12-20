---
title: Robot & Frames
order: 2
---

Robot 功能以 URDF 描述的 Link 與 Joint 建立機器人模型，並透過 Project 的座標系統與周圍環境建立空間關係。

### Robot Source

在 Project Settings 的 Robot source 選擇模型來源。

- **Library** — 從機器人模型庫載入。
- **Local Robot** — 選擇包含 URDF 及相關資源的本機資料夾。
- **Foxglove Bridge** — 從已連線且提供機器人描述的 ROS 2 系統取得模型。

### Joint & Forward Kinematics

在 Robot Control 的 Joint Sliders 調整關節值。正向運動學（FK）依據 URDF 的運動鏈計算各 Link 與 TCP 的位置及方向。可使用 Robot Ribbon 的 Collision Meshes 檢視 URDF 的碰撞網格。

### Frames

| 座標 | 用途 |
| --- | --- |
| Project Frame | 專案的空間基準。載入機器人時以 URDF 根 Link 對齊，純幾何專案可指定 ROS 參考 Frame。 |
| Frame | 使用者建立的局部座標，可依父 Frame 設定相對位置與方向。 |
| Tool Frame / TCP | 從 URDF 選擇作為工具中心點的 Link。 |
| Fixed Frame | 個別 Workspace 的觀察座標。 |

使用 IK Ribbon 的 Plane 指令，可在 Workspace 建立 Frame，或由既有的幾何 Plane 取得位姿。這些 Frame 可用於配置工件、治具與機器人程式的參考座標。
