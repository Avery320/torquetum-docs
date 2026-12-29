---
title: "Mesh BRep"
description: "將精確曲面或 BRep 轉成 Mesh，可指定原生離散設定。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Convert"
order: 100
inputs:
  - name: "Geometry"
    type: "Surface or BRep"
    description: "要取得保存網格的正式 Surface 或 BRep。"
  - name: "Mesh Settings"
    type: "Mesh Settings"
    description: "選填，從 Mesh Settings 取得的重新離散設定。"
outputs:
  - name: "Mesh"
    type: "Mesh"
    description: "來源模型目前保存的 Triangle Mesh 網格化結果。"
---

## 使用方式

將 Surface 或 BRep 接至 Geometry。Mesh Settings 未提供時沿用來源的離散表示；接入 Mesh Settings 時按指定精度及網格參數重新離散。後續拓撲、分析及 Mesh Boolean 都針對輸出的離散網格。

## 輸入限制

只接受 Surface 或 BRep。開放曲面轉換後仍可能為開放網格，實體運算前應檢查網格閉合及流形狀態。

## 相關 Node

[Mesh Settings](settings.md)、[Mesh Surface](surface.md)、[Mesh Topology](mesh-topology.md)。
