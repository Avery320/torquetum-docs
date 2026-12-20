---
title: "Color Swatch"
description: "使用專案共用色彩控制項建立一個 Color，可連接顏色或 Material 輸入。"
groupId: display
group: Display
groupOrder: 70
category: "Color"
order: 10
outputs:
  - name: "Color"
    type: "Color"
    description: "正規化為 #rrggbbaa 的專案色彩。"
controls:
  - name: "Color"
    type: "Color Picker"
    description: "選擇色彩與透明度。"
    defaultValue: "#ffffffff"
---

## 使用方式

調整色彩後，將 Color 接到 Custom Preview 的 Material 或 Cloud Display 的 Colours。預設為不透明白色。

色彩使用專案共用格式，正式值為小寫 #rrggbbaa，Alpha 在最後兩碼。可接受 3／4／6／8 碼十六進位輸入並正規化，未指定 Alpha 時為不透明；不接受一般 CSS 色名或 rgb() 文字。

## 輸入限制

空色不是有效 Color；需要完全透明時將 Alpha 設為 0。此節點只輸出色彩資料，本身沒有幾何 Preview 或 Bake。

## 相關 Node

[Colour RGB](colour-rgb.md)、[Split ARGB](split-argb.md)、[Custom Preview](custom-preview.md)。
