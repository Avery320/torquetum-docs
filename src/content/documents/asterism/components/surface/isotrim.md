---
title: "Isotrim"
description: "依正規化 U、V 參數區間裁取曲面區域。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 420
inputs:
  - name: "Surface"
    type: "Surface"
    description: "要裁切的單一曲面。"
  - name: "UV Domain"
    type: "Domain²"
    description: "由 U 與 V 兩組區間構成的正規化 UV Domain。"
    defaultValue: "{\"u\": [0, 1], \"v\": [0, 1]}"
  - name: "Keep Trim"
    type: "Boolean"
    description: "啟用時保留來源的原始裁切形狀。關閉時依底層曲面參數矩形取面。"
    defaultValue: "true"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "裁取結果的曲面清單，可能依來源邊界分為多張 Surface。"
---

## 使用方式

使用 Construct Domain² 設定兩方向的區間，例如 U = [0, 0.5]、V = [0, 1] 取得參數空間中的前半區域。Keep Trim 可讓裁取結果保留既有孔洞與裁切邊界。

## 輸入限制

U、V 兩個區間均須在 0 至 1 內且端點嚴格遞增。

## 相關 Node

[Surface Domain](surface-domain.md)、[Trim Surface](trim-surface.md)、[Untrim Surface](untrim-surface.md)、[Iso Curve](iso-curve.md)。
