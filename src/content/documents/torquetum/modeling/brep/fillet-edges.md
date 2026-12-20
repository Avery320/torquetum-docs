---
title: "Fillet Edges"
description: "以共同或個別半徑替選定的 BRep 邊建立圓角。"
order: 51
---

### 使用方式

執行 Fillet Edges，選取需要圓角的邊並確認。設定 Radius，或在選取多個邊時設定 Edge Radii，檢查圓角預覽後套用。

### 參數

- **Radius** — 共同半徑，須大於 0，預設 1，使用 Project 長度單位。
- **Edge Radii** — 選用。依各邊選取順序輸入正值半徑清單，例如 `1, 2, 3`。
- **Tangent Chain** — 啟用時依切線條件擴充所選邊，預設 false。
- **Tangent Angle** — 切線角度容差，0 至 180 度，預設 1 度。

### 操作限制

使用 Edge Radii 時須關閉 Tangent Chain，半徑數量須與所選邊數相同。需要沿單一邊改變半徑時，可使用 Variable Fillet。

Fillet Edges 對應 Asterism 的 Fillet Edge 元件中 Blend 為 Fillet 的共用 Geometry 運算。

### 相關工具

[Chamfer Edges](#chamfer-edges)、[Variable Fillet](#variable-fillet)、[Tangent Chain](#tangent-chain)。
