---
title: "Flip Plane"
description: "反轉或交換 Plane 的局部 X、Y 軸，重新計算法線並保留原點。"
groupId: plane
group: Plane
groupOrder: 45
category: "Edit"
order: 100
inputs:
  - name: "Plane"
    type: "Plane"
    description: "要調整軸向的正式 Plane；未連線時沒有輸出。"
  - name: "Reverse X"
    type: "Boolean"
    description: "先反轉原本的局部 X 軸。"
    defaultValue: "false"
  - name: "Reverse Y"
    type: "Boolean"
    description: "先反轉原本的局部 Y 軸。"
    defaultValue: "false"
  - name: "Swap Axes"
    type: "Boolean"
    description: "反轉設定套用後，再交換兩個局部軸。"
    defaultValue: "false"
outputs:
  - name: "Plane"
    type: "Plane"
    description: "原點不變、軸向依設定調整後的 Plane。"
---

## 使用方式

接入 Plane，按需要勾選 Reverse X、Reverse Y 或 Swap Axes。先對原始 X／Y 軸反轉，再依 Swap Axes 交換，最後由新 X、Y 軸叉積得到新 Normal。

只反轉一軸或只交換兩軸會反轉 Normal；同時反轉 X、Y 會保留 Normal 朝向。此節點支援 Preview 與 Bake。

## 輸入限制

不會移動原點，也不會直接變換使用該 Plane 建立的既有幾何。需要影響其他幾何時，應將新 Plane 接入相應建構或變換操作。

## 相關 Node

[Construct Plane](construct-plane.md)、[Deconstruct Plane](deconstruct-plane.md)。
