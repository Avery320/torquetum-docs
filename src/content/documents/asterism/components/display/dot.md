---
title: "Dot Display"
description: "於 Workspace 以固定螢幕像素直徑顯示實心圓點。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 230
inputs:
  - name: "Point"
    type: "Point"
    description: "位置點。"
  - name: "Color"
    type: "Color"
    description: "色彩值。"
    defaultValue: "#ffffffff"
  - name: "Diameter (px)"
    type: "Number"
    description: "螢幕像素直徑，須為正值。"
    defaultValue: "8"
---

## 使用方式

接入 Point，指定 Color 和 Diameter (px)。點大小使用螢幕像素，因此改變視角或縮放不會改變指定的螢幕直徑。
