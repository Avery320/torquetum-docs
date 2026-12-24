---
title: "Vector Length"
description: "計算 Vector 的歐氏長度，並依 Project 長度單位顯示。"
groupId: vector
group: Vector
groupOrder: 50
category: "Base"
order: 120
inputs:
  - name: "Vector"
    type: "Vector"
    description: "三分量有限向量。未連線時使用零向量。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Length"
    type: "Number"
    description: "√(X² + Y² + Z²) 的長度，零向量為 0。"
---

## 使用方式

將 Vector XYZ 接到 Vector Length，可直接量測位移向量的大小。例如 Project 單位為 cm 時，以 X = 3、Y = 4、Z = 0 建立的向量輸出 Length 為 5 cm。

## 輸入限制

輸入及計算結果須有限。量測兩個 Point 的位置差可使用 Point Distance。

## 相關 Node

[Vector XYZ](vector-xyz.md)、[Normalize](normalize.md)、[Point Distance](../point/point-distance.md)。
