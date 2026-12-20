---
title: "Hole"
description: "在選定面的指定位置建立孔洞。"
order: 60
---

### 使用方式

執行 Hole，選取加工面，確認後在工作區指定一個或多個孔中心。設定 Diameter、Depth 與 Tip Angle，檢查孔洞預覽，確認後從來源實體切除。

### 參數

- **Hole Centers** — 在所選面指定一個或多個孔中心。
- **Diameter** — 孔徑，預設 1，須大於 0。
- **Depth** — 孔深，預設 0，0 表示貫通孔。
- **Tip Angle** — 孔底錐尖角度，預設 0 度，0 表示無錐尖，須小於 180 度。

### 操作限制

孔徑須大於 0，孔深非負。孔中心與方向須能有效切削來源實體。所有長度參數使用 Project 長度單位。

### 相關工具

[Counterbore](#counterbore)、[Countersink](#countersink)。
