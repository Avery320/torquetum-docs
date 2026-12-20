---
title: "Offset Curve Loose"
description: "移動平面控制點，保留曲線的控制點結構。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 40
inputs:
  - name: "Curve"
    type: "Curve"
    description: "Line、Polyline 或具有可編輯控制點的 NURBS。控制點必須共面。"
  - name: "Distance"
    type: "Number"
    description: "沿偏移方向移動的帶正負號距離，使用專案長度單位。"
    defaultValue: "0.1 m"
  - name: "Plane"
    type: "Plane"
    description: "選用的參考平面。指定時，曲線的控制點須位於該平面。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "偏移後的曲線，保留曲線類型與 NURBS 次數。"
---

## 使用方式

Distance 作用在控制點。需要沿原曲線作平面等距偏移時，使用 [Offset Curve](offset-curve.md)。
