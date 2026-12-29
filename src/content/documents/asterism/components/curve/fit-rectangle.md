---
title: "Fit Rectangle (TwoByFourJam)"
description: "在四邊封閉區域內以指定寬度取樣方向與位置，擬合矩形。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 240
inputs:
  - name: "Room"
    type: "Curve"
    description: "Room 的曲線。"
  - name: "Width"
    type: "Number"
    description: "寬度，使用 Project 長度單位。"
    defaultValue: "1"
  - name: "Samples"
    type: "Number"
    description: "取樣數量或取樣結果，至少 1。"
    defaultValue: "64"
outputs:
  - name: "Rectangle"
    type: "Curve"
    description: "Rectangle 的曲線。"
---

## 使用方式

將封閉四邊 Room 接入並設定 Width。Samples 控制候選方向及位置的搜尋密度，元件回傳符合區域的矩形。

## 輸入限制

Room 須為有效封閉四邊輪廓，Width 為正數，Samples 為正整數。搜尋密度會影響結果。
