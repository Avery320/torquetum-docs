---
title: "Normal From Three Points"
description: "由三個點的順序計算單位法向量，可選擇反轉方向。"
groupId: point
group: Point
groupOrder: 40
category: "Create"
order: 20
inputs:
  - name: "Point 1"
    type: "Point"
    description: "第一個點；未連線時使用原點。"
    defaultValue: "(0, 0, 0)"
  - name: "Point 2"
    type: "Point"
    description: "第二個點；與 Point 1 形成第一條方向。"
    defaultValue: "(0, 0, 0)"
  - name: "Point 3"
    type: "Point"
    description: "第三個點；與 Point 1 形成第二條方向。"
    defaultValue: "(0, 0, 0)"
  - name: "Reverse Normal"
    type: "Boolean"
    description: "反轉計算得到的法向量。"
    defaultValue: "false"
outputs:
  - name: "Normal"
    type: "Vector"
    description: "兩條方向叉積後單位化的向量；退化三點不輸出結果。"
---

## 使用方式

依序接入三個不共線的 Point。方向由 `(Point 2 − Point 1) × (Point 3 − Point 1)` 決定；交換後兩個點或勾選 Reverse Normal 會反轉方向。

## 輸入限制

三點重合或共線時沒有唯一法向量，該筆資料不產生 Normal，不會以零向量代替。三個輸入都未連線時預設同為原點，因此也沒有結果。

輸出為 Vector；此節點本身不提供幾何 Preview 或 Bake。需要 Plane 時可接入 Construct Plane 的 Normal。

## 範例

三點為 `(0, 0, 0)`、`(1, 0, 0)`、`(0, 1, 0)` 時，Normal 為 `(0, 0, 1)`。
