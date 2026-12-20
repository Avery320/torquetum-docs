---
title: "Unit Y"
description: "建立沿世界 Y 軸的向量，可依 Factor 縮放。"
groupId: vector
group: Vector
groupOrder: 50
category: "Create"
order: 30
inputs:
  - name: "Factor"
    type: "Number"
    description: "沿 Y 軸的有號長度。欄位與接線都使用專案長度單位。"
    defaultValue: "1 m"
outputs:
  - name: "Vector"
    type: "Vector"
    description: "輸出以公尺為基準的 Y 軸向量。負值反轉方向，0 產生零向量。"
---
