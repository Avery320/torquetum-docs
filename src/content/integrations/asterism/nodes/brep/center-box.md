---
title: "Center Box"
description: "在 Plane 原點為中心，沿局部三軸建立指定完整尺寸的 Box BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 10
inputs:
  - name: "Plane"
    type: "Plane"
    description: "Plane 決定中心與朝向；接入 Point 時以該點為中心並採世界 XY 軸。"
    defaultValue: "World XY"
  - name: "X Size"
    type: "Number"
    description: "X 軸完整邊長，必須大於零；控制項依專案長度單位顯示。"
    defaultValue: "1 m"
  - name: "Y Size"
    type: "Number"
    description: "Y 軸完整邊長，必須大於零；控制項依專案長度單位顯示。"
    defaultValue: "1 m"
  - name: "Z Size"
    type: "Number"
    description: "Z 軸完整邊長，必須大於零；控制項依專案長度單位顯示。"
    defaultValue: "1 m"
outputs:
  - name: "Box"
    type: "BRep"
    description: "中心位於 Plane 原點的正式 Box 定義。"
---

## 使用方式

三個 Size 是完整邊長，不是半徑；例如 X Size 為 2 公尺時，局部 X Domain 為 `[-1, 1]`。Plane 的軸向決定盒子朝向。可 Preview、Bake 或接入 Deconstruct Box。

## 輸入限制

尺寸必須有限且大於 0，不接受零厚度或負尺寸。建立的是封閉 Box，不是平面 Bounds。

## 相關 Node

[Deconstruct Box](deconstruct-box.md)、[Bounding Box](bounding-box.md)、[Volume](volume.md)。
