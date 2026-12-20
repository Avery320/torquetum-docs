---
title: "Deconstruct Box"
description: "從保留 Box 定義的 BRep 讀取 Plane 與局部 X、Y、Z 區間。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 100
inputs:
  - name: "Box"
    type: "BRep"
    description: "定義種類仍為 Box 的正式 BRep。"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "盒子的參考座標平面。"
  - name: "X Domain"
    type: "Interval"
    description: "局部 X 軸的端點區間，以專案長度單位輸出。"
  - name: "Y Domain"
    type: "Interval"
    description: "局部 Y 軸的端點區間，以專案長度單位輸出。"
  - name: "Z Domain"
    type: "Interval"
    description: "局部 Z 軸的端點區間，以專案長度單位輸出。"
---

## 使用方式

Center Box 或 Bounding Box 的結果可直接接入。輸出為參考 Plane 與三個區間，不是頂點、邊線或六個曲面。Plane 可 Preview 與 Bake。

## 輸入限制

依正式 Box recipe 讀取，不會從任意六面 BRep 或外觀看似盒子的模型反推。布林、擠出或其他操作後若已不再保留 Box 定義，不能使用此節點；可改用 Deconstruct BRep 取得拓撲。

## 相關 Node

[Center Box](center-box.md)、[Bounding Box](bounding-box.md)、[Evaluate Box](evaluate-box.md)、[Deconstruct BRep](deconstruct-brep.md)。
