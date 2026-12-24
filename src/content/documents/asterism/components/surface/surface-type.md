---
title: "Surface Type"
description: "辨識曲面的底層幾何類型。"
groupId: surface
group: Surface
groupOrder: 48
category: "Analysis"
order: 320
inputs:
  - name: "Surface"
    type: "Surface"
    description: "要辨識的單一曲面。"
outputs:
  - name: "Type"
    type: "Text"
    description: "原生曲面分類文字，例如 plane 或 bspline。"
---

## 使用方式

將 Surface 接入，查看 Type。也可將分類文字接入文字比較及資料篩選節點，依不同曲面類型安排後續分析。

## 輸入限制

需提供可取得單一原生曲面定義的幾何。

## 相關 Node

[Surface Curvature](surface-curvature.md)、[Surface Control Net](surface-control-net.md)。
