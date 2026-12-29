---
title: "Perp Frames"
description: "在 Curve 的指定正規化參數上取得旋轉最小化的垂直截面 Plane。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 370
inputs:
  - name: "Curve"
    type: "Curve"
    description: "用於建立截面方向的 Curve。"
  - name: "Parameters"
    type: "Number List"
    description: "每個截面的 [0, 1] 正規化曲線參數，依需求接入清單。"
    defaultValue: "[0.5]"
  - name: "Equal Length Divisions"
    type: "Number"
    description: "選填的正整數等弧長分段數，接入後優先於 Parameters。"
  - name: "Align Frames"
    type: "Boolean"
    description: "是否對齊連續垂直截面的軸方向。"
    defaultValue: "true"
outputs:
  - name: "Frames"
    type: "Plane List"
    description: "原點在曲線上、法線沿切線方向的截面 Plane 清單。"
---

## 使用方式

將 Divide Curve 的 Parameters 接到 Perp Frames 的 Parameters，再將 Frames 接到 Circle 或 Orient，可沿曲線放置截面及物件。連續截面的局部 X、Y 軸採旋轉最小化方式，適用於連續截面定向。

可改用 Equal Length Divisions 設定等弧長分段數；一旦接入便優先使用等長分段，開放曲線包含首尾。Align Frames 開啟時使連續截面方向對齊。

## 輸入限制

參數必須在 [0, 1] 內，曲線在取樣位置需具有可定義的切線。

## 相關 Node

[Divide Curve](divide-curve.md)、[Curve Frame](curve-frame.md)、[Curve Array](../transform/curve-array.md)、[Variable Pipe](../surface/variable-pipe.md)。
