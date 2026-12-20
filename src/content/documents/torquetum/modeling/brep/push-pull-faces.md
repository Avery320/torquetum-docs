---
title: "Push/Pull Faces"
description: "沿選定面的外法線移動面，並更新周圍幾何。"
order: 20
---

### 使用方式

執行 Push/Pull Faces，選取要移動的 BRep 面，確認選取後指定移動距離。可用量測與數值欄位調整距離，檢查預覽並確認後套用幾何編輯。

### 參數

- **Distance** — 共同移動距離，使用 Project 長度單位，預設 1，可為正或負。
- **Face Distances** — 選用。依目前選取的面順序提供各面的距離。

### 操作限制

個別距離的數量須與所選面數一致。移動後須能形成有效幾何，過大距離或不相容的相鄰面可能使操作失敗。

### 相關工具

[Remove Faces](#remove-faces)、[Draft](#draft)。
