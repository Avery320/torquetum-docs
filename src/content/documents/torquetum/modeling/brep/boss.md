---
title: "Boss"
description: "由封閉草圖輪廓在支撐面上增加凸起實體特徵。"
order: 90
---

### 使用方式

執行 Boss，選取一個草圖支撐面，再選取其上的封閉輪廓或區域。依照特徵高度與終止方式選取 Extent，設定長度或終止面，確認增加的凸起幾何。

### 參數

- **Profiles** — 選取位於草圖支撐面上的封閉曲線輪廓或曲面區域。
- **Extent** — Length、Until Face 或 Through All，預設 Length。
- **Length** — Length 模式的正值拉伸長度，預設 1，使用 Project 長度單位。
- **Until Face** — Until Face 模式下選取同一來源物件的終止面。
- **Direction** — 選用。特徵方向，未指定時採用草圖支撐面的法線。

### 操作限制

支撐面與輪廓須能建立有效封閉區域。指定方向向量時須非零，Length 須大於 0。

### 相關工具

[Pocket](#pocket)。
