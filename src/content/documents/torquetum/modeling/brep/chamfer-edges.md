---
title: "Chamfer Edges"
description: "以共同或個別距離替選定的 BRep 邊建立倒角面。"
order: 52
---

### 使用方式

執行 Chamfer Edges，選取需要倒角的邊並確認。設定 Distance，或以 Edge Distances 指定各邊的不同尺寸。檢查倒角預覽後套用。

### 參數

- **Distance** — 共同倒角距離，須大於 0，預設 1，使用 Project 長度單位。
- **Edge Distances** — 選用。依邊選取順序輸入個別正值距離清單。
- **Tangent Chain** — 啟用時依切線條件擴充所選邊，預設 false。
- **Tangent Angle** — 切線角度容差，0 至 180 度，預設 1 度。

### 操作限制

使用 Edge Distances 時須關閉 Tangent Chain，距離數量須與邊數相同。距離須符合來源幾何條件。

Chamfer Edges 對應 Asterism 的 Fillet Edge 元件中 Blend 為 Chamfer 的共用 Geometry 運算。

### 相關工具

[Fillet Edges](#fillet-edges)、[Tangent Chain](#tangent-chain)。
