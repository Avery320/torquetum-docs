---
title: "Text Tag"
description: "在點的位置顯示面向鏡頭的文字。縮放視窗時，標籤維持固定的螢幕大小。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 110
inputs:
  - name: "Location"
    type: "Point"
    description: "標籤在工作區的錨點。"
    defaultValue: "(0, 0, 0)"
  - name: "Text"
    type: "Text or Number"
    description: "顯示的文字或有限數值，空白內容略過。"
    defaultValue: "空字串"
  - name: "Color"
    type: "Color"
    description: "標籤的顏色與透明度。"
    defaultValue: "#ffffffff"
---

## 使用方式

將 Point 接到 Location，再輸入文字或接上數值清單。位置、文字和顏色依 Data Tree 分支配對，一個文字值可以重複標示同一分支中的多個點。轉動視角時，標籤會跟著轉向鏡頭。

標籤屬於 Workspace 預覽，可用節點的 Preview 開關控制顯示。

## 相關 Node

[Text Tag 3D](text-tag-3d.md)、[Point List](point-list.md)、[Color Swatch](color-swatch.md)。
