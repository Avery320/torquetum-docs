---
title: "Draft"
description: "相對中性平面替選取面建立拔模斜度。"
order: 40
---

### 使用方式

執行 Draft，選取需形成斜度的面，接著選取作為 Neutral Plane 依據的參考面。設定 Angle、Pull Direction 及 Standard Side，檢查斜度方向後確認。

### 參數

- **Neutral Plane** — 由選取的參考面提供拔模基準座標。
- **Angle** — 拔模角度，預設 5 度，絕對值須大於 0 且小於 90 度。
- **Pull Direction** — 選用。拔模方向向量，未指定時採用中性平面的法線。
- **Standard Side** — 控制拔模側，預設為 true。

### 操作限制

方向須非零，選定面與中性平面組合須能形成有效拔模幾何。

### 相關工具

[Push/Pull Faces](#push-pull-faces)。
