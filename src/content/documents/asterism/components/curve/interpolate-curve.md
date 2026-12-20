---
title: "Interpolate Curve"
description: "依序穿過指定的點，建立平滑的插值曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 100
inputs:
  - name: "Points"
    type: "Point List"
    description: "曲線依序經過的點，每個分支分開建立。"
  - name: "Periodic"
    type: "Boolean"
    description: "啟用時建立週期封閉曲線。"
    defaultValue: "false"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "通過輸入點的插值曲線。"
---

## 使用方式

將依路徑排列的點接入 Points。Periodic 為 false 時建立開放曲線，為 true 時建立首尾相接的週期曲線。結果支援 Preview、Bake 與後續曲線操作。

## 輸入限制

開放曲線至少需要兩點，週期曲線至少需要三點。請避免重複或退化的點列，閉合時不需要再次加入第一點。

## 相關 Node

[NURBS Curve](nurbs-curve.md)、[Construct Polyline](construct-polyline.md)、[Divide Curve](divide-curve.md)。
