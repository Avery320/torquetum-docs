---
title: "Image Sampler"
description: "以正規化 UV 取樣點陣影像中最近像素的 RGBA 顏色。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Util"
order: 190
inputs:
  - name: "RGBA Image"
    type: "Value"
    description: "選填的影像資料，包括寬、高及 RGBA 像素清單。"
  - name: "U"
    type: "Number"
    description: "U 方向參數。"
    defaultValue: "0.5"
  - name: "V"
    type: "Number"
    description: "V 方向參數。"
    defaultValue: "0.5"
outputs:
  - name: "Color"
    type: "Color"
    description: "色彩值。"
controls:
  - name: "Image"
    type: "Image"
    description: "選擇並保存點陣影像。"
    defaultValue: ""
---

## 使用方式

透過 Image 控制項選擇影像，或接入 RGBA Image 資料。U、V 介於 0 到 1，原點位於左下角，結果為該位置最近像素的 Color，適合將影像色彩映射至幾何點。

## 輸入限制

支援 PNG、JPEG、WebP 或 GIF 點陣影像及有效 RGBA 緩衝資料，UV 超界時限制在端點。
