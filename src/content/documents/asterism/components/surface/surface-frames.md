---
title: "Surface Frames"
description: "在曲面的正規化 UV 格點上建立局部座標平面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 150
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面結果可先用 Deconstruct BRep 選出所需的面。"
  - name: "U Count"
    type: "Number"
    description: "U 方向的分格數，必須為正整數。"
    defaultValue: "10"
  - name: "V Count"
    type: "Number"
    description: "V 方向的分格數，必須為正整數。"
    defaultValue: "10"
outputs:
  - name: "Frames"
    type: "Plane Tree"
    description: "依 U 分支排列的 Plane。原點在格點，X 軸沿 U 方向，法線依 Face 朝向。"
  - name: "Parameters"
    type: "UV Tree"
    description: "與 Frames 位置對齊的 [0, 1] UV 參數。"
---

## 使用方式

使用與 [Divide Surface](divide-surface.md) 相同的 Surface 和分格數，就能對齊格點、法線與平面。孔洞和裁切範圍以外的項目會留空。球面極點等無法決定平面的位置保留 UV，Plane 項目留空。
