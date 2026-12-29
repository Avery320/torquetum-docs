---
title: "Adjust Plane"
description: "以最小旋轉讓 Plane 法向量朝向新的方向。"
groupId: plane
group: Plane
groupOrder: 45
category: "Edit"
order: 90
inputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "New Normal"
    type: "Vector"
    description: "目標法向量。"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
---

## 使用方式

接入既有 Plane 與 New Normal，元件保留原點，透過最小旋轉將其正交基底轉向目標法向量。適合更新局部平面姿態並降低不必要的軸向扭轉。

## 輸入限制

New Normal 必須為有限且非零的向量。
