---
title: "Cloud Display"
description: "將 Point 以有柔邊、可個別著色與調整像素大小的點雲方式顯示。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 130
inputs:
  - name: "Points"
    type: "Point"
    description: "以逐項方式接收點；可連入點清單與 Data Tree。"
  - name: "Colours"
    type: "Color"
    description: "每點顏色，含透明度；單色可供整串點共用。"
    defaultValue: "#ffffffff"
  - name: "Size"
    type: "Number"
    description: "正的有限像素尺寸，不使用專案 m／cm／mm 換算。"
    defaultValue: "20"
---

## 使用方式

Points、Colours、Size 採逐項配對，較短清單重複最後一項；不是循環套用色彩清單。Size 使用畫面像素，與相機距離無關，不代表世界空間中的球半徑。

此節點只產生暫時的 Workspace 預覽，沒有資料輸出與 Bake；不修改輸入幾何或建立可保存的顯示模型。要保存幾何，應從上游幾何節點 Bake。

## 輸入限制

接入 Point 或 Plane，Plane 會顯示在其原點。Size 須大於 0，色彩須有效。Alpha 為 0 的點不可見。

## 相關 Node

[Color Swatch](color-swatch.md)、[Point List](point-list.md)、[Point Order](point-order.md)。
