---
title: "Sporph"
description: "依來源及目標曲面的 UV 錨點在兩個參數空間間傳遞幾何。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 340
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
  - name: "Source Surface"
    type: "Surface"
    description: "Source Surface 的曲面。"
  - name: "Source UV"
    type: "UV or Point"
    description: "Source UV 的UV 參數或點的 XY。"
    defaultValue: "[0.5, 0.5]"
  - name: "Target Surface"
    type: "Surface"
    description: "Target Surface 的曲面。"
  - name: "Target UV"
    type: "UV or Point"
    description: "Target UV 的UV 參數或點的 XY。"
    defaultValue: "[0.5, 0.5]"
  - name: "Rigid"
    type: "Boolean"
    description: "Rigid 的布林值。"
    defaultValue: "false"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "參與運算的幾何。"
---

## 使用方式

接入 Source、Target Surface 及各自的 UV 錨點。Rigid 開啟時使用錨點局部平面進行剛體對齊，關閉時依曲面參數空間映射。

## 輸入限制

來源與目標取樣位置需有效且適合映射。
