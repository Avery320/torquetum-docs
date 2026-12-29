---
title: "Substrate"
description: "在矩形內以固定 Seed 產生遇到邊界或已有線段即停止的分枝線網。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 360
inputs:
  - name: "Border Rectangle"
    type: "Curve"
    description: "Border Rectangle 的曲線。"
  - name: "Count"
    type: "Number"
    description: "項目數量，至少 0。"
    defaultValue: "32"
  - name: "Branch Angles (rad)"
    type: "Number List"
    description: "Branch Angles (rad) 的數值清單。"
    defaultValue: "[1.5707963267948966]"
  - name: "Angular Deviation (rad)"
    type: "Number"
    description: "Angular Deviation (rad) 的數值，至少 0。"
    defaultValue: "0"
  - name: "Seed"
    type: "Number"
    description: "隨機序列的固定種子。"
    defaultValue: "1"
outputs:
  - name: "Substrate"
    type: "Curve List"
    description: "Substrate 的曲線清單。"
---

## 使用方式

接入 Border Rectangle，Count 決定成長次數，Branch Angles 以弧度控制分枝轉向，Angular Deviation 加入角度變化。Seed 控制可重現的分枝結果。

## 輸入限制

Border 須為有效矩形，Count 非負整數。
