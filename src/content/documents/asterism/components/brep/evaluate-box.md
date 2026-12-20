---
title: "Evaluate Box"
description: "以正規化 UVW 求出盒內位置和同向平面。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 110
inputs:
  - name: "Box"
    type: "Box"
    description: "由 Center Box 或 Bounding Box 建立的盒子。"
  - name: "U"
    type: "Number"
    description: "沿盒子局部 X 軸的位置比例，範圍 [0, 1]。"
    defaultValue: "0.5"
  - name: "V"
    type: "Number"
    description: "沿盒子局部 Y 軸的位置比例，範圍 [0, 1]。"
    defaultValue: "0.5"
  - name: "W"
    type: "Number"
    description: "沿盒子局部 Z 軸的位置比例，範圍 [0, 1]。"
    defaultValue: "0.5"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "保留盒子方向，原點移到求值位置的平面。"
  - name: "Point"
    type: "Point"
    description: "UVW 對應的空間位置。"
  - name: "Include"
    type: "Boolean"
    description: "收到的 U、V、W 都在 [0, 1] 時為 true。"
---

## 使用方式

三個欄位填 0.5 可取盒子中心，0 和 1 對應各軸的兩端。超出區間時取最近的端點。若接線送入超界值，Point 會落在盒子邊界，Include 為 false。
