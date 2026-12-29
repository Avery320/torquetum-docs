---
title: "Curve to Polyline"
description: "依弦距、角度及邊長條件將曲線離散成折線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 790
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Tolerance"
    type: "Number"
    description: "取樣折線偏離原曲線的弦距容差。"
    defaultValue: "1e-07"
  - name: "Angle Tolerance (rad)"
    type: "Number"
    description: "Angle Tolerance (rad) 的數值，範圍 0 至 3.141592653589793。"
    defaultValue: "0.1"
  - name: "Minimum Edge"
    type: "Number"
    description: "折線取樣的最小邊長，可為零。"
    defaultValue: "0"
  - name: "Maximum Edge"
    type: "Number"
    description: "選填的最大邊長。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
  - name: "Segments"
    type: "Curve List"
    description: "Segments 的曲線清單。"
---

## 使用方式

將任意可取樣 Curve 接入並設定 Tolerance、Angle Tolerance。可用最小或最大邊長調整線段取樣，輸出完整折線及個別 Segments。

## 輸入限制

距離及弧度角容差須大於 0，最大邊長若有提供不得小於最小邊長。
