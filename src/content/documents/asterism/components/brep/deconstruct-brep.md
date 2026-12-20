---
title: "Deconstruct BRep"
description: "讀取 Surface 或 BRep 的精確 Face、Edge 與 Vertex，分別輸出 Surface、Curve 與 Point。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 120
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要拆解的單面曲面或 BRep。"
outputs:
  - name: "Faces"
    type: "Surface List"
    description: "依核心列舉順序保存的正式曲面，可接 Surface 操作。"
  - name: "Edges"
    type: "Curve List"
    description: "依核心列舉順序保存的正式邊線 Curve。"
  - name: "Vertices"
    type: "Point List"
    description: "核心讀取的拓撲頂點位置。"
---

## 使用方式

將 Surface 或 BRep 接入，Faces 可接 Divide Surface／Area，Edges 可接 Length／Divide Curve。Face 與 Edge 可從來源幾何重建，單面 Surface 在 Faces 保留自己的 UV。三類幾何均可 Preview 與 Bake。

## 輸入限制

三個清單是不同拓撲集合，不是依索引一一配對。核心列舉順序不應當作修改模型後仍固定的拓撲識別碼，也不提供面與邊之間的鄰接關係。


## 相關 Node

[Divide Surface](../surface/divide-surface.md)、[Divide Curve](../curve/divide-curve.md)、[Area](../surface/area.md)。
