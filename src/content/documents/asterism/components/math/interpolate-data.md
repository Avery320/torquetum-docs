---
title: "Interpolate Data"
description: "依正規化位置對相鄰的同型態數值資料線性插值。"
groupId: math
group: Math
groupOrder: 60
category: "Util"
order: 440
inputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
  - name: "Parameter"
    type: "Number"
    description: "求值位置的參數。"
    defaultValue: "0.5"
outputs:
  - name: "Result"
    type: "Value"
    description: "運算結果。"
---

## 使用方式

Parameter 0 對應清單開頭，1 對應末尾，中間值依相對位置在相鄰項目間插值。支援同型態的數值、Point、向量與複數。

## 輸入限制

Parameter 介於 0 與 1，需有可供插值的資料。
