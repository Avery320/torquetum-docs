---
title: "Mesh from SubD"
description: "依指定細分層級將 SubD 極限曲面求值為四邊面 Mesh。"
groupId: surface
group: Surface
groupOrder: 48
category: "SubD"
order: 20
inputs:
  - name: "SubD"
    type: "SubD"
    description: "含控制網格及銳邊、角點標記的細分資料。"
  - name: "Subdivision Level"
    type: "Number"
    description: "Subdivision Level 的數值，範圍 1 至 7。"
    defaultValue: "2"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "求值後的離散網格。"
---

## 使用方式

將 SubD from Mesh 或標記編輯後的 SubD 接入，設定 Subdivision Level。提高層級可取得更密集的極限網格，原控制網格及銳邊設定仍由 SubD 保存。

## 輸入限制

細分層級為 1 至 7，過高密度會受到運算資料量限制。

## 相關 Node

[SubD from Mesh](subd-from-mesh.md)、[SubD Control Polygon](subd-control-polygon.md)。
