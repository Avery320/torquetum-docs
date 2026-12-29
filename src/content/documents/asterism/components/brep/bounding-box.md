---
title: "Bounding Box"
description: "依世界座標、指定平面或原生幾何的自動方向建立包圍盒。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 140
inputs:
  - name: "Geometry"
    type: "Mesh, Surface or BRep"
    description: "Mesh、Surface 或 BRep。每筆 Shape 各自建立包圍盒。"
  - name: "Plane"
    type: "Plane"
    description: "選用的包圍盒對齊平面，省略時以 World XY 為基準。"
  - name: "Oriented"
    type: "Boolean"
    description: "啟用時自動求 Surface 或 BRep 的有向包圍盒，優先於 Plane。"
    defaultValue: "false"
outputs:
  - name: "Box"
    type: "BRep"
    description: "包覆輸入幾何的 Box BRep。"
---

## 使用方式

一般情況只接入 Geometry，輸出世界軸對齊的 Box。接入 Plane 可沿該平面的局部座標軸量測包圍盒。對 Surface 或 BRep 啟用 Oriented 可由幾何核心求出自動對齊的包圍盒。將結果接入 Deconstruct Box 取得包圍平面與三軸區間。

## 輸入限制

Shape 需具有有效的三維範圍。Mesh 支援世界軸或指定 Plane 的包圍盒，自動 Oriented 模式只支援 Surface 或 BRep。

## 相關 Node

[Deconstruct Box](deconstruct-box.md)、[Evaluate Box](evaluate-box.md)、[Center Box](center-box.md)。
