---
title: "Split Surface"
description: "使用曲線切割單一曲面並取得各個分割區域。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 220
inputs:
  - name: "Surface"
    type: "Surface"
    description: "待切割曲面。"
  - name: "Cutters"
    type: "Curve List"
    description: "位於待切割區域的切割曲線清單。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "分割後的曲面清單。"
---

## 使用方式

將 Curve 作為 Cutters 接入。結果可透過 List Item 逐片選取，也可接入 Area 量測不同的曲面區域。需要依封閉輪廓保留內側或外側時使用 Trim Surface。

## 輸入限制

至少提供一條有效切割曲線。曲線與曲面須具有可供原生曲面分割運算的幾何關係。

## 相關 Node

[Trim Surface](trim-surface.md)、[Project Curve](../curve/project-curve.md)、[Pull Curve](../curve/pull-curve.md)、[Area](area.md)。
