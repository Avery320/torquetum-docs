---
title: "Fillet"
description: "依指定半徑，圓滑最接近輸入參數的平面曲線尖角。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 60
inputs:
  - name: "Curve"
    type: "Curve"
    description: "具有可圓滑尖角的平面曲線。"
  - name: "Parameter"
    type: "Number"
    description: "選擇尖角的位置。範圍 [0, 1]，超出時取最近的端點。"
    defaultValue: "0.5"
  - name: "Radius"
    type: "Number"
    description: "圓角半徑，必須為正值。"
    defaultValue: "0.1 m"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "包含指定圓角的曲線。"
  - name: "Parameter"
    type: "Number"
    description: "原曲線上實際被選中尖角的正規化參數。"
---

## 使用方式

調整 Parameter 可切換要處理的尖角。半徑需要容納於相鄰曲線段。要以固定裁切距離處理所有尖角，可用 [Fillet Distance](fillet-distance.md)。
