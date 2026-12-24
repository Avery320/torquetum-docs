---
title: "Curvature Graph"
description: "沿 Curve 等弧長取樣，建立用於檢查曲率變化的梳狀曲線。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 270
inputs:
  - name: "Curve"
    type: "Curve"
    description: "欲分析的 Curve。"
  - name: "Count"
    type: "Number"
    description: "曲率梳的取樣數，至少為 2。"
    defaultValue: "50"
  - name: "Scale"
    type: "Number"
    description: "梳齒長度的比例係數，依 Project 面積單位計算。0 使用核心自動縮放。"
    defaultValue: "0"
outputs:
  - name: "Curves"
    type: "Curve List"
    description: "曲率梳頂端連線及每個取樣點朝遠離曲率中心方向的梳齒。"
---

## 使用方式

將曲線接入 Curve，Count 決定取樣密度。輸出第一條 Polyline 描繪梳齒頂端，其後是每個取樣位置的梳齒。可使用 Preview 觀察相鄰曲線的曲率變化與接續品質。

## 輸入限制

Count 為至少 2 的整數，Scale 為非負數。

## 相關 Node

[Curvature](curvature.md)、[Blend Curves](blend-curves.md)、[Curve Kinks](curve-kinks.md)。
