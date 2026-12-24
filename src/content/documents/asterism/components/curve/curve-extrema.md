---
title: "Curve Extrema"
description: "取得 Curve 沿指定 Vector 的局部及全域極值點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 290
inputs:
  - name: "Curve"
    type: "Curve"
    description: "欲分析的 Curve。"
  - name: "Direction"
    type: "Vector"
    description: "判斷投影高度的非零方向向量，預設為世界 Z 軸。"
    defaultValue: "[0, 0, 1]"
outputs:
  - name: "Points"
    type: "Point List"
    description: "沿曲線方向排列的最高、最低或局部極值點。"
  - name: "Parameters"
    type: "Number List"
    description: "各極值對應的正規化曲線參數。"
  - name: "Maximum"
    type: "Boolean List"
    description: "各點為極大值時為 true，極小值時為 false。"
  - name: "Global"
    type: "Boolean List"
    description: "各點是該方向的全域極值時為 true。"
---

## 使用方式

例如對起伏曲線輸入世界 Z 軸，可取得波峰與波谷。搭配 Dispatch 依 Maximum 與 Global 選擇最高點、最低點或局部極值。開放曲線的端點也參與判定。

## 輸入限制

Direction 必須非零。連續等高區段由核心代表點描述。

## 相關 Node

[Curve Closest Point](curve-closest-point.md)、[Length Parameter](length-parameter.md)、[Dispatch](../list/dispatch.md)。
