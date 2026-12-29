---
title: "Patch"
description: "依曲線及點取樣擬合曲面 Patch，可選擇裁切邊界。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 120
inputs:
  - name: "Curves"
    type: "Curve List"
    description: "曲線清單。"
    defaultValue: "[]"
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
    defaultValue: "[]"
  - name: "Spans"
    type: "Number"
    description: "Spans 的數值，範圍 1 至 64。"
    defaultValue: "8"
  - name: "Flexibility"
    type: "Number"
    description: "Flexibility 的數值，至少 0。"
    defaultValue: "1"
  - name: "Trim"
    type: "Boolean"
    description: "Trim 的布林值。"
    defaultValue: "true"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "求值後的曲面。"
---

## 使用方式

可單獨或同時接入 Curves 和 Points；曲線會按設定取樣。Spans 控制曲面跨度數、Flexibility 控制擬合彈性。Trim 開啟時使用提供的封閉輪廓作為裁切條件。

## 輸入限制

取樣資料需足以擬合平面及曲面。Spans 為 1 至 64 的整數。
