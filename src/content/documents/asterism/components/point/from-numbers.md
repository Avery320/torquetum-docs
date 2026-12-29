---
title: "Numbers to Points"
description: "依指定的座標軸次序將數值清單組合為點。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 190
inputs:
  - name: "Coordinates"
    type: "Number List"
    description: "依軸次序編排的數值清單，採 Project 長度單位。"
  - name: "Coordinate Order"
    type: "Text"
    description: "各點每組數字對應的座標軸次序。"
    defaultValue: "XYZ"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
---

## 使用方式

例如 Coordinate Order 為 YX，輸入 [2, 1, 5, 4] 會得到 (1, 2, 0) 與 (4, 5, 0)。沒有指定的座標軸補為 0。

## 輸入限制

數值個數必須是所選軸數量的整數倍，軸不可重複。
