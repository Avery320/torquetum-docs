---
title: "Pocket"
description: "由封閉草圖輪廓在支撐面上切除實體特徵。"
order: 100
---

### 使用方式

執行 Pocket，選取一個草圖支撐面及其上的封閉輪廓或區域。依需要的切削方式選取 Length、Until Face 或 Through All，檢查切削後的凹槽或貫通區域再確認。

### 參數

- **Profiles** — 選取位於草圖支撐面上的封閉曲線輪廓或曲面區域。
- **Extent** — Length、Until Face 或 Through All，預設 Length。
- **Length** — Length 模式的正值拉伸長度，預設 1，使用 Project 長度單位。
- **Until Face** — Until Face 模式下選取同一來源物件的終止面。
- **Direction** — 選用。切削方向，未指定時採用草圖支撐面的反法線。

### 操作限制

支撐面與輪廓須能建立有效封閉區域。指定方向向量時須非零，Length 須大於 0。

### 相關工具

[Boss](#boss)。
