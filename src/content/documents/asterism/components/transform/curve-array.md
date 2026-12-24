---
title: "Curve Array"
description: "依弧長等距在 Curve 上建立幾何副本，並沿低扭轉的截面 Frame 定向。"
groupId: transform
group: Transform
groupOrder: 55
category: "Array"
order: 110
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要沿路徑排列的來源幾何。"
  - name: "Curve"
    type: "Curve"
    description: "作為排列路徑的有效 Curve。"
  - name: "Plane"
    type: "Plane"
    description: "來源幾何使用的座標基準，未連線時使用 World XY Plane。"
  - name: "Count"
    type: "Number"
    description: "沿路徑配置的副本總數，至少 1。"
    defaultValue: "6"
outputs:
  - name: "Geometry"
    type: "Geometry List"
    description: "依路徑順序放置、旋轉後的幾何清單。"
  - name: "Transforms"
    type: "Transform List"
    description: "每個副本由來源 Plane 映射至路徑 Frame 的 Transform。"
---

## 使用方式

先將要排列的幾何放在來源 Plane 上，再接入 Curve 與 Count。Count 大於 1 時沿弧長等分，開放曲線含兩端，封閉曲線沿一圈排列且不重複接縫。Count = 1 時只取起點的 Frame。

## 輸入限制

曲線需可建立有效切向量。來源幾何與 Plane 應有正確的相對位置，才能得到預期朝向。

## 相關 Node

[Perp Frames](../curve/perp-frames.md)、[Orient](orient.md)、[Linear Array](linear-array.md)。
