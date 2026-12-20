---
title: "Countersink"
description: "建立具有錐形入口的沉頭孔。"
order: 80
---

### 使用方式

執行 Countersink，選取加工面並指定孔中心。設定基本孔徑、孔深及錐形入口的直徑與角度，檢查沉頭形狀後確認。

### 參數

- **Hole Centers** — 在所選面指定一個或多個孔中心。
- **Diameter** — 孔徑，預設 1，須大於 0。
- **Depth** — 孔深，預設 0，0 表示貫通孔。
- **Tip Angle** — 孔底錐尖角度，預設 0 度，0 表示無錐尖，須小於 180 度。
- **Countersink Diameter** — 錐形入口直徑，預設 2，須大於 Diameter。
- **Countersink Angle** — 錐形入口角度，預設 90 度，須大於 0 且小於 180 度。

### 操作限制

孔徑須大於 0，孔深非負。孔中心與方向須能有效切削來源實體。所有長度參數使用 Project 長度單位。 沉頭角度與孔深須能形成有效幾何。

### 相關工具

[Hole](#hole)、[Counterbore](#counterbore)。
