---
title: "Remove Consecutive Point Duplicates"
description: "依座標分量容差移除相鄰重複點，可另行檢查清單首尾。"
groupId: point
group: Point
groupOrder: 40
category: "Clean"
order: 130
inputs:
  - name: "Points"
    type: "Point List"
    description: "要整理的點清單，各 Data Tree 分支獨立處理。"
  - name: "Tolerance"
    type: "Number"
    description: "各座標分量的比較容差，必須為非負有限長度。"
    defaultValue: "0.0000001"
  - name: "Check First And Last"
    type: "Boolean"
    description: "整理相鄰項目後，再比較首尾；重複時移除最後一項。"
    defaultValue: "false"
outputs:
  - name: "Points"
    type: "Point List"
    description: "整理後的點清單；不提供原始索引對照。"
---

## 使用方式

接入有順序的點清單。此節點只比較相鄰項目，非相鄰的重複點仍可能保留，不會排序或進行整份清單去重。

Tolerance 比較各座標分量的差異，不是以三維球形距離搜尋鄰點。Tolerance 依專案長度單位計算，控制項預設值為 0.0000001。

## 輸入限制

Tolerance 必須大於或等於 0。空清單會輸出空清單；單一點會保留。其他清單依相鄰點的距離比較，近似重複點群所保留的項目可能不是第一個。

輸出可 Preview 或 Bake。若要建立封閉 Polyline，可將結果接到 Construct Polyline，再設定 Closed；此節點本身不建立曲線。

## 相關 Node

[Point 參數](../parameter/point.md)、[Average Point](average-point.md)。
