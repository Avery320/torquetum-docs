---
title: "Curve Side"
description: "依曲線方向及參考平面判斷點位於哪一側。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 470
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Point"
    type: "Point"
    description: "位置點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "Side"
    type: "Number"
    description: "Side 的數值。"
  - name: "Left"
    type: "Boolean"
    description: "Left 的布林值。"
  - name: "Right"
    type: "Boolean"
    description: "Right 的布林值。"
---

## 使用方式

接入 Curve 和 Point，可指定 Plane 作為左右判斷的參考。元件利用曲線最近位置與方向求得 Side，並以 Left、Right 布林值輸出判斷結果。

## 輸入限制

未指定 Plane 時需要可推導平面的曲線。在曲線上的點不屬於左右兩側。
