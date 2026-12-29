---
title: "Split Mesh By Plane"
description: "以平面分割開放或封閉 Mesh，輸出雙側結果及截面來源。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 220
inputs:
  - name: "Mesh"
    type: "Mesh"
    description: "有效、封閉且定向一致的 Triangle Mesh 實體。"
  - name: "Plane"
    type: "Plane"
    description: "切割平面，必須明確接入，沒有預設 World XY。"
outputs:
  - name: "Meshes"
    type: "Mesh List"
    description: "平面兩側的核心分割結果，不額外分解連通元件或過濾空 Mesh。"
  - name: "Positive Side"
    type: "Mesh List"
    description: "Positive Side 的網格清單。"
  - name: "Negative Side"
    type: "Mesh List"
    description: "Negative Side 的網格清單。"
  - name: "Section Curves"
    type: "Curve List"
    description: "Section Curves 的曲線清單。"
  - name: "Section Source Faces"
    type: "Number Tree"
    description: "各截面曲線對應的來源 Mesh 面索引分支。"
---

## 使用方式

Plane 的原點與法向決定切割位置和正負側。Meshes 回傳所有結果；Positive Side 與 Negative Side 可分別接續編輯，Section Curves 及 Section Source Faces 對應切割交界與原始面索引。

## 輸入限制

Mesh 需具有可切割的有效面。若切面沒有交會，某側或截面結果可為空；封閉網格的截面處理仍須具有有效邊界。

## 相關 Node

[Construct Plane](../plane/construct-plane.md)、[Trim Mesh By Plane](trim-mesh-by-plane.md)、[Mesh Slice](mesh-slice.md)。
