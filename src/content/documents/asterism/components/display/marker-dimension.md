---
title: "Marker Dimension"
description: "以引線連接空間錨點與平面文字標註。"
groupId: display
group: Display
groupOrder: 70
category: "Dimensions"
order: 360
inputs:
  - name: "Anchor"
    type: "Point"
    description: "引線所標記的空間位置。"
  - name: "Label plane"
    type: "Plane"
    description: "文字標註的放置平面。"
  - name: "Text size"
    type: "Number"
    description: "文字顯示大小，使用 Project 長度單位，至少 0.0001。"
    defaultValue: "0.1"
  - name: "Text"
    type: "Text"
    description: "文字內容。"
    defaultValue: "Marker"
---

## 使用方式

Anchor 指定要標記的位置，Label plane 提供文字放置位置及方向，Text 和 Text size 控制內容與大小。標註會以引線相連並在 Workspace 顯示。
