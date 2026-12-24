---
title: "Plane Fit"
description: "以至少三個非共線點求取最佳擬合 Plane。"
groupId: plane
group: Plane
groupOrder: 45
category: "Create"
order: 60
inputs:
  - name: "Points"
    type: "Point List"
    description: "提供足夠空間分布的點清單。點的排列也有助於確定平面軸方向。"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "最接近點集合的擬合平面，原點為點集合的中心。"
---

## 使用方式

將量測點或控制點接入 Points，即使各點稍微偏離同一平面，仍可取得代表性的平面。將結果接到 Plane Coordinates 可觀察各點的局部位置及離面高度。

## 輸入限制

至少需要三個非共線點。集中在同一點或接近共線到無法可靠擬合的資料會報錯。

## 相關 Node

[Plane 3Pt](plane-3pt.md)、[Plane Coordinates](plane-coordinates.md)、[Plane Surface](../surface/plane-surface.md)。
