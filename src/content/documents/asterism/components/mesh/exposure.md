---
title: "Exposure"
description: "計算 Mesh 每個頂點的射線入射能量與遮蔽結果。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 310
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "離散網格。"
  - name: "Obstructions"
    type: "Mesh List"
    description: "Obstructions 的網格清單。"
    defaultValue: "[]"
  - name: "Ray Directions"
    type: "Vector List"
    description: "入射射線的行進方向。"
  - name: "Ray Energy"
    type: "Number List"
    description: "可選的各射線能量。"
    defaultValue: "[]"
  - name: "Lambertian Weighting"
    type: "Boolean"
    description: "Lambertian Weighting 的布林值。"
    defaultValue: "true"
outputs:
  - name: "Vertex Exposure"
    type: "Number List"
    description: "依 Mesh 渲染頂點次序排列的曝露量。"
  - name: "Exposure Range"
    type: "Interval"
    description: "Exposure Range 的數值區間。"
---

## 使用方式

接入 Mesh、照射方向與可選 Energy 清單。元件考慮 Mesh 的自遮蔽與 Obstructions，Lambertian Weighting 依頂點法向量與入射方向加權；回傳各頂點曝露量及整體數值區間。

## 輸入限制

射線方向非零、能量非負。Energy 可省略、共用一個值或每方向一個值。
