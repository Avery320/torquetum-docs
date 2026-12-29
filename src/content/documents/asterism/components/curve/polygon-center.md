---
title: "Polygon Center"
description: "分別計算多邊形的頂點中心、邊長加權中心及面積形心。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 460
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
outputs:
  - name: "Vertex Center"
    type: "Point"
    description: "Vertex Center 的點。"
  - name: "Edge Center"
    type: "Point"
    description: "Edge Center 的點。"
  - name: "Area Center"
    type: "Point"
    description: "Area Center 的點。"
---

## 使用方式

將直線段構成的 Curve 接入。Vertex Center 使用頂點分布，Edge Center 反映各邊長度，封閉區域可另外回傳 Area Center。各中心通常會因形狀不對稱而不同。

## 輸入限制

Curve 須由直線段構成。面積形心需有效封閉區域。
