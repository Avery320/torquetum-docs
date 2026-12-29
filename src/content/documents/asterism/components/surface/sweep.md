---
title: "Sweep"
description: "讓一個或多個曲線截面沿指定軌道生成掃掠曲面。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 170
inputs:
  - name: "Rail"
    type: "Curve"
    description: "掃掠所沿循的軌道曲線。"
  - name: "Profiles"
    type: "Curve List"
    description: "沿軌道配置的截面曲線清單。"
  - name: "Miter"
    type: "Select"
    description: "選擇掃掠軌道的轉角銜接方式。"
    defaultValue: "none"
    options: "None / Trim / Rotate。接線值依序為 none / trim / rotate。"
outputs:
  - name: "Surface"
    type: "Surface List"
    description: "掃掠結果的曲面清單。"
---

## 使用方式

先設定 Rail，再依軌道順序建立截面。例如用 Perp Frames 取得軌道截面平面，沿不同位置建立 Circle 或 Rectangle 後接入 Profiles。需要封閉實體時可使用 Sweep Solid 的閉合輪廓。

Miter 設定軌道轉角處理。None 使用一般掃掠，Trim 或 Rotate 分別採裁切或旋轉式轉角銜接。

## 輸入限制

軌道與截面須為有效曲線，且截面位置、方向及順序應能形成連續掃掠，避免自交。

## 相關 Node

[Perp Frames](../curve/perp-frames.md)、[Sweep Solid](../brep/sweep-solid.md)、[Variable Pipe](variable-pipe.md)、[Loft](loft.md)。
