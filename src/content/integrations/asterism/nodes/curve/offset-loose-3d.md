---
title: "Offset Loose 3D"
description: "沿空間控制多邊形的局部轉折方向移動控制點。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 50
inputs:
  - name: "Curve"
    type: "Curve"
    description: "具有轉折的 Polyline，或具有可編輯控制點和轉折的 NURBS。"
  - name: "Distance"
    type: "Number"
    description: "沿偏移方向移動的帶正負號距離，使用專案長度單位。"
    defaultValue: "0.1 m"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "偏移後的空間曲線，保留曲線類型與 NURBS 次數。"
---

## 輸入限制

相鄰控制點須分離。連續線段在控制點掉頭，或無法從控制多邊形取得轉折方向時，節點會回報錯誤。
