---
title: "Text Tag 3D"
description: "將文字沿 Plane 放在模型中，可設定行高、顏色與對齊位置。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 270
inputs:
  - name: "Location"
    type: "Plane"
    description: "Plane 的原點是錨點，X 與 Y 軸決定文字方向。接 Point 時使用世界 XY 朝向。"
    defaultValue: "World XY"
  - name: "Text"
    type: "Text or Number"
    description: "顯示的文字或有限數值，空白內容略過。"
    defaultValue: ""
  - name: "Size"
    type: "Number"
    description: "文字行高，須為正值。控制項依專案長度單位顯示。"
    defaultValue: "0.1"
  - name: "Color"
    type: "Color"
    description: "標籤的顏色與透明度。"
    defaultValue: "#ffffffff"
  - name: "Justification"
    type: "Text"
    description: "對齊方式決定文字區塊的哪一處落在 Plane 原點。"
    defaultValue: "Bottom Left"
    options: "Top Left / Top Center / Top Right / Middle Left / Middle Center / Middle Right / Bottom Left / Bottom Center / Bottom Right。接線值依序為 top-left / top-center / top-right / middle-left / middle-center / middle-right / bottom-left / bottom-center / bottom-right。"
---

## 使用方式

接入 Plane 並填入文字。選擇 Middle Center，可將文字區塊置中於 Plane 原點。轉動 Plane 會改變文字方向，縮放視角時文字會隨模型縮放，並可被前方幾何遮擋。

標籤屬於 Workspace 預覽，可用節點的 Preview 開關控制顯示。

## 相關 Node

[Text Tag](text-tag.md)、[XY Plane](../plane/xy-plane.md)、[Color Swatch](color-swatch.md)。
