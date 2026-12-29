---
title: "Boundary Volume"
description: "由相交的原生界面形成封閉的實體分區。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 260
inputs:
  - name: "Boundary Faces or BReps"
    type: "Surface or BRep List"
    description: "Boundary Faces or BReps 的曲面或 BRep清單。"
outputs:
  - name: "Bounded Solids"
    type: "BRep List"
    description: "Bounded Solids 的BRep清單。"
---

## 使用方式

將 Boundary Faces or BReps 接入，核心找出相交邊界所圍成的有限空間並輸出各 Bounded Solids。可接 Volume 對各實體分析。

## 輸入限制

輸入面須能圍成有效封閉區域，空間未閉合時沒有有效 Solid 結果。
