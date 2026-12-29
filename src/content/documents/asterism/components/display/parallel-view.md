---
title: "Make2D Parallel View"
description: "由參考平面建立 Make2D 使用的平行投影視圖。"
groupId: display
group: Display
groupOrder: 70
category: "Drawing"
order: 380
inputs:
  - name: "Image plane"
    type: "Plane"
    description: "Image plane 的平面。"
outputs:
  - name: "View"
    type: "View"
    description: "平行投影的視圖定義。"
---

## 使用方式

Image plane 的原點及 X、Y 軸決定圖面座標，法向量朝觀看者。將 View 接至 Make2D，可在固定方向製作正投影圖。
