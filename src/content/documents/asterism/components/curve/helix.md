---
title: "Helix"
description: "沿 Plane 法線方向建立指定圈數及螺距的三維螺旋 Curve。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 140
inputs:
  - name: "Plane"
    type: "Plane"
    description: "螺旋的原點及軸向基準，預設 World XY Plane。"
  - name: "Radius"
    type: "Number"
    description: "螺旋距離中心軸的半徑。"
    defaultValue: "1"
  - name: "Pitch"
    type: "Number"
    description: "每旋轉一圈沿中心軸前進的距離。"
    defaultValue: "1"
  - name: "Turns"
    type: "Number"
    description: "螺旋圈數，可為正的小數。"
    defaultValue: "5"
  - name: "Clockwise"
    type: "Boolean"
    description: "切換沿軸觀察的旋轉方向。"
    defaultValue: "false"
  - name: "Tolerance"
    type: "Number"
    description: "核心建立曲線的容許幾何誤差。"
    defaultValue: "1e-07"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "原生螺旋 Curve，可作為 Sweep 或 Pipe 的 Rail。"
---

## 使用方式

以 Radius = 1、Pitch = 0.5、Turns = 4 可建立總軸向長度為 2 的螺旋路徑。Clockwise 切換旋向。可搭配 Pipe 生成螺旋管，或用 Divide Length 取樣製程路徑。

## 輸入限制

Radius、Pitch、Turns、Tolerance 必須為正數，長度欄位依 Project 長度單位。

## 相關 Node

[Spiral](spiral.md)、[Pipe](../surface/pipe.md)、[Divide Length](divide-length.md)。
