---
title: "Shell"
description: "移除指定面並以厚度建立中空實體。"
order: 50
---

### 使用方式

在 BRep 上執行 Shell，選取要形成開口的面，指定壁厚。檢查中空實體及開口的預覽，確認後套用。

### 參數

- **Thickness** — 非零壁厚，使用 Project 長度單位，預設 -1。負值向內偏移，正值向外。
- **Tolerance** — 正值長度容差，預設 0.001。
- **Join Type** — Arc 或 Intersection，控制偏移面接合形式，預設 Arc。
- **Remove Internal Edges** — 選擇是否去除內部邊，預設 false。

### 操作限制

厚度必須非零，容差大於 0。曲率、窄區域或過大壁厚可能使殼體無法形成。

### 相關工具

[Remove Faces](#remove-faces)。
