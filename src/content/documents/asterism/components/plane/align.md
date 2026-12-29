---
title: "Align Plane"
description: "在原平面內旋轉 X 軸，使其朝向參考向量。"
groupId: plane
group: Plane
groupOrder: 45
category: "Edit"
order: 70
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Guide Direction"
    type: "Vector"
    description: "決定對齊方向的向量。"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Rotation (rad)"
    type: "Number"
    description: "以弧度表示的旋轉量。"
---

## 使用方式

將 Plane 和 Guide Direction 接入，元件將參考向量投影至平面並決定 X 軸方向。原點與法向量保持一致，Rotation 回傳平面內的有符號旋轉角（弧度）。

## 輸入限制

參考向量若沒有有效平面內投影，回傳原平面及旋轉量 0。
