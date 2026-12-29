---
title: "QuadTree"
description: "將平面上的點依四分樹結構分配至葉節點矩形。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 370
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
  - name: "Square Cells"
    type: "Boolean"
    description: "Square Cells 的布林值。"
    defaultValue: "true"
  - name: "Points per Leaf"
    type: "Number"
    description: "Points per Leaf 的數值，至少 1。"
    defaultValue: "1"
outputs:
  - name: "Leaf Cells"
    type: "Curve List"
    description: "Leaf Cells 的曲線清單。"
  - name: "Points per Leaf"
    type: "Point Tree"
    description: "Points per Leaf 的點，保留 Data Tree 分支。"
  - name: "Point Indices"
    type: "Number Tree"
    description: "各葉節點包含的原始點索引。"
---

## 使用方式

Points per Leaf 控制每個葉節點的點數目標，Square Cells 開啟時使用正方形分區。Leaf Cells、Points per Leaf 與 Point Indices 依葉節點順序對應，可進行分區分析。
