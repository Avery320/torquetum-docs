---
title: "Construct Transform"
description: "組合指定中心的縮放、旋轉及平移，建立可重複使用的 Transform。"
groupId: transform
group: Transform
groupOrder: 55
category: "Matrix"
order: 430
inputs:
  - name: "Center"
    type: "Point"
    description: "縮放中心及旋轉軸通過的位置。"
    defaultValue: "{\"kind\": \"point\", \"value\": [0, 0, 0]}"
  - name: "Axis"
    type: "Vector"
    description: "有限、非零的旋轉軸方向。"
    defaultValue: "[0, 0, 1]"
  - name: "Angle"
    type: "Number"
    description: "旋轉角度，以度表示。"
    defaultValue: "0"
  - name: "Scale"
    type: "Number"
    description: "均勻縮放倍率，必須為有限非零值。"
    defaultValue: "1"
  - name: "Motion"
    type: "Vector"
    description: "縮放與旋轉完成後的平移向量。"
    defaultValue: "[0, 0, 0]"
outputs:
  - name: "Transform"
    type: "Transform"
    description: "依序包含縮放、旋轉與平移的仿射矩陣。"
---

## 使用方式

設定 Center、Axis、Angle、Scale 與 Motion。所有輸入使用預設值時，得到單位矩陣。可將同一 Transform 接到不同 Apply Transform 節點，或與其他矩陣依序合成。

此節點輸出矩陣資料，接到 Apply Transform 後才產生可 Preview 或 Bake 的新幾何。

## 相關 Node

[Apply Transform](apply-transform.md)、[Compound Transforms](compound-transforms.md)、[Inverse Transform](inverse-transform.md)。
