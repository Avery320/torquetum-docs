---
title: "Sweep"
description: "讓一個或多個曲線截面沿指定軌道生成掃掠曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 70
inputs:
  - name: "Rail"
    type: "Curve"
    description: "掃掠所沿循的軌道曲線。"
  - name: "Profiles"
    type: "Curve List"
    description: "沿軌道配置的截面曲線清單。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "掃掠結果的曲面清單。"
---

## 使用方式

先設定 Rail，再依軌道順序建立截面。例如用 Perp Frames 取得軌道截面平面，沿不同位置建立 Circle 或 Rectangle 後接入 Profiles。需要封閉實體時可使用 Sweep Solid 的閉合輪廓。

## 輸入限制

軌道與截面須為有效曲線，且截面位置、方向及順序應能形成連續掃掠，避免自交。

## 相關 Node

[Perp Frames](../curve/perp-frames.md)、[Sweep Solid](../brep/sweep-solid.md)、[Variable Pipe](variable-pipe.md)、[Loft](loft.md)。
