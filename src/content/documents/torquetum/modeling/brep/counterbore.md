---
title: "Counterbore"
description: "建立具有圓柱形沉孔的階梯孔。"
order: 70
---

### 使用方式

執行 Counterbore，選取加工面並指定孔中心。先設定基本孔徑與深度，再指定上層沉孔直徑與深度，檢查階梯孔的結果後確認。

### 參數

- **Hole Centers** — 在所選面指定一個或多個孔中心。
- **Diameter** — 孔徑，預設 1，須大於 0。
- **Depth** — 孔深，預設 0，0 表示貫通孔。
- **Tip Angle** — 孔底錐尖角度，預設 0 度，0 表示無錐尖，須小於 180 度。
- **Counterbore Diameter** — 上層沉孔直徑，預設 2，須大於 Diameter。
- **Counterbore Depth** — 上層沉孔深度，預設 0.5，須為正值。

### 操作限制

孔徑須大於 0，孔深非負。孔中心與方向須能有效切削來源實體。所有長度參數使用 Project 長度單位。 當 Depth 大於 0 時，Counterbore Depth 須小於 Depth。

### 相關工具

[Hole](#hole)、[Countersink](#countersink)。
