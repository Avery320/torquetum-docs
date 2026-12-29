---
title: "Discontinuity"
description: "依指定連續性層級尋找曲線的不連續位置。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 500
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Level"
    type: "Number"
    description: "細分層級，範圍 1 至 3。"
    defaultValue: "1"
outputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
  - name: "Parameters"
    type: "Number List"
    description: "依序排列的求值參數。"
---

## 使用方式

接入 Curve，透過 Level 選擇連續性檢查層級。輸出各不連續位置的點及來源曲線參數，可用於分段或檢查曲線接合品質。

## 輸入限制

Level 僅接受 1、2、3 三個整數。
