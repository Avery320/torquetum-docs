---
title: "OcTree"
description: "將三維點集依八分樹分配至空間葉節點 Box。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 380
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Cubic Cells"
    type: "Boolean"
    description: "Cubic Cells 的布林值。"
    defaultValue: "true"
  - name: "Points per Leaf"
    type: "Number"
    description: "Points per Leaf 的數值，至少 1。"
    defaultValue: "1"
outputs:
  - name: "Leaf Cells"
    type: "BRep List"
    description: "Leaf Cells 的BRep清單。"
  - name: "Points per Leaf"
    type: "Point Tree"
    description: "Points per Leaf 的點，保留 Data Tree 分支。"
  - name: "Point Indices"
    type: "Number Tree"
    description: "Point Indices 的數值，保留 Data Tree 分支。"
---

## 使用方式

指定 Points per Leaf 與 Cubic Cells，將點集反覆分區，輸出各葉節點的 Box、對應點及原始索引。適合空間分組與密度分析。
