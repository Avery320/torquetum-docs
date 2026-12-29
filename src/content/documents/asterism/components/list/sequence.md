---
title: "Sequence"
description: "以數值運算式和初始資料建立遞迴序列。"
groupId: list
group: List
groupOrder: 80
category: "Sequence"
order: 590
inputs:
  - name: "Count"
    type: "Number"
    description: "項目數量，至少 0。"
    defaultValue: "10"
  - name: "Notation"
    type: "Text"
    description: "用於計算下一項的遞推運算式。"
    defaultValue: "x1+x2"
  - name: "Initial"
    type: "Value List"
    description: "按順序排列的初始有限數值。"
outputs:
  - name: "List"
    type: "Value List"
    description: "有序資料清單。"
---

## 使用方式

Initial=[0,1]、Notation=x1+x2 可建立費波那契序列。x1 為前一項、x2 為前二項，n 為目前零起算索引；以 x3 等變數也可引用更早項目。

## 輸入限制

Initial 需要足夠的有限數值，才能引用各前項。Count 須為非負整數，運算式及其結果須有效。
