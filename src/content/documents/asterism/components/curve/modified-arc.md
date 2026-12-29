---
title: "Modified Arc"
description: "在原圓弧平面上修改半徑或角度區間。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 220
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Radius"
    type: "Number"
    description: "半徑，使用 Project 長度單位。"
  - name: "Angle Domain (rad)"
    type: "Interval"
    description: "以弧度表示的起止角區間。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "求值後的曲線。"
---

## 使用方式

將 Arc 或 Circle 接到 Curve，選填 Radius 或 Angle Domain。未提供的設定沿用來源資料。角度區間為弧度，完整 2π 產生圓，其餘區間產生圓弧。

## 輸入限制

半徑須為正數，角度區間遞增且跨度至多 2π。
