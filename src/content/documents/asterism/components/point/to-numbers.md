---
title: "Points to Numbers"
description: "依指定的 X、Y、Z 分量順序將點清單轉為數值清單。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 180
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Coordinate Order"
    type: "Text"
    description: "依序取出的座標軸，例如 XYZ 或 XY。"
    defaultValue: "XYZ"
outputs:
  - name: "Coordinates"
    type: "Number List"
    description: "各點依軸次序串接的座標值，使用 Project 長度單位。"
---

## 使用方式

例如使用 Coordinate Order 為 XY，將兩個點 (1, 2, 3) 與 (4, 5, 6) 轉成 [1, 2, 4, 5]。可與數值元件接線後再用 Numbers to Points 重建位置。

## 輸入限制

次序須由 X、Y、Z 中不重複的有效座標軸組成。
