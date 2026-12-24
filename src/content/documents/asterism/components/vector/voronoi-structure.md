---
title: "Voronoi Structure"
description: "以 Voronoi 分區生成平面、立體梁或孔隙結構。"
groupId: vector
group: Vector
groupOrder: 50
category: "Grid"
order: 280
inputs:
  - name: "Region"
    type: "Planar Region or BRep"
    description: "2D Beams 使用平面區域，其餘模式使用封閉 BRep 實體。"
  - name: "Seeds"
    type: "Point List"
    description: "用於生成結構的種子點。"
  - name: "Structure"
    type: "Text"
    description: "選擇平面梁、三維梁、三維框架或泡沫結構。"
    defaultValue: "2D Beams"
    options: "2D Beams / 3D Beams / 3D Frames / Foam。接線值依序為 beams-2d / beams-3d / frames / foam。"
  - name: "Beam Radius"
    type: "Number"
    description: "梁模式的半徑，使用專案長度單位。"
    defaultValue: "0.05"
  - name: "Opening Scale"
    type: "Number"
    description: "3D Frames 及 Foam 模式的開口比例。"
    defaultValue: "0.7"
  - name: "Skin Thickness"
    type: "Number"
    description: "Foam 模式的外皮厚度，使用專案長度單位。"
    defaultValue: "0.05"
outputs:
  - name: "Structure"
    type: "Geometry"
    description: "依所選模式建立的原生結構幾何。"
---

## 使用方式

- **2D Beams** 沿平面分區的邊建立梁狀結構。
- **3D Beams** 沿空間分區的邊建立立體梁。
- **3D Frames** 依 Opening Scale 在三維分區形成框架。
- **Foam** 以 Opening Scale 與 Skin Thickness 控制三維分區的孔隙與外皮。

可將 Populate 2D 或 Populate 3D 的結果接入 Seeds，再依實際區域設定結構尺寸。

## 輸入限制

Region 必須符合選擇的 2D 或 3D 模式。Beam Radius、Skin Thickness 大於 0，Opening Scale 介於 0.001 至 0.999。結構尺寸應配合各分區的大小，以形成有效幾何。

## 相關 Node

[Voronoi 2D](voronoi-2d.md)、[Voronoi 3D](voronoi-3d.md)、[Voronoi Perforate](voronoi-perforate.md)。
