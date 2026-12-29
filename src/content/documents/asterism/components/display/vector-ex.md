---
title: "Vector Display Ex"
description: "使用自訂顏色及線寬顯示向量或向量場的取樣值。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 260
inputs:
  - name: "Anchor"
    type: "Point"
    description: "向量箭頭的起點及取樣位置。"
  - name: "Vector"
    type: "Vector"
    description: "方向及分量向量。"
  - name: "Field"
    type: "Field"
    description: "可選的向量場資料。"
  - name: "Color"
    type: "Color"
    description: "色彩值。"
    defaultValue: "#ffffffff"
  - name: "Line width"
    type: "Number"
    description: "以模型長度設定的箭頭線寬。"
    defaultValue: "0.01"
---

## 使用方式

接入 Anchor 與 Vector 或 Field，設定 Color 和 Line width。若有 Field 則於 Anchor 取樣，並使用所得向量繪製箭頭。

## 輸入限制

線寬需為正值，零長向量不產生可見預覽。
