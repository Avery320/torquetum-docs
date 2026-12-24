---
title: "Trim Surface"
description: "依曲面上的封閉曲線保留指定的內部或外部區域。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 230
inputs:
  - name: "Surface"
    type: "Surface"
    description: "要裁切的單一 Surface。"
  - name: "Boundaries"
    type: "Curve List"
    description: "曲面上的封閉裁切邊界清單。"
  - name: "Keep Inside"
    type: "Boolean"
    description: "true 保留邊界內側，false 保留邊界外側。"
    defaultValue: "true"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "保留區域的曲面清單。"
---

## 使用方式

將封閉輪廓接入 Boundaries，使用 Keep Inside 選擇保留內部或外部。例如在一張曲面上裁出開口時，將孔洞輪廓放在曲面上並關閉 Keep Inside。

## 輸入限制

至少一條有效封閉邊界，邊界須能在來源曲面上形成有效裁切區域。

## 相關 Node

[Split Surface](split-surface.md)、[Isotrim](isotrim.md)、[Untrim Surface](untrim-surface.md)、[Pull Curve](../curve/pull-curve.md)。
