---
title: "Hole"
description: "在原生實體幾何上建立一般孔、沉孔或沉頭孔。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 260
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "待鑽孔的原生 Surface 或 BRep，通常使用實體。"
  - name: "Type"
    type: "Text"
    description: "孔的類型。"
    defaultValue: "Hole"
    options: "Hole / Counterbore / Countersink。接線值依序為 hole / counterbore / countersink。"
  - name: "Face Indices"
    type: "Number List"
    description: "從來源幾何選取的候選面索引清單，從 0 開始。"
    defaultValue: "[]"
  - name: "Hole Centers"
    type: "Point List"
    description: "各處鑽孔中心，依選定面建立對應孔位置。"
    defaultValue: "[]"
  - name: "Hole Frames"
    type: "Plane List"
    description: "孔的放置平面清單，原點與法向決定放置及方向。提供時優先使用。"
    defaultValue: "[]"
  - name: "Diameter"
    type: "Number"
    description: "基礎孔直徑，使用專案長度單位。"
    defaultValue: "1"
  - name: "Depth"
    type: "Number"
    description: "孔深，0 代表貫穿。"
    defaultValue: "0"
  - name: "Tip Angle"
    type: "Number"
    description: "孔底尖端的角度，0 表示平底，單位為度。"
    defaultValue: "0"
  - name: "Counterbore Diameter"
    type: "Number"
    description: "Counterbore 模式的上部沉孔直徑。"
    defaultValue: "2"
  - name: "Counterbore Depth"
    type: "Number"
    description: "Counterbore 模式的上部沉孔深度。"
    defaultValue: "0.5"
  - name: "Countersink Diameter"
    type: "Number"
    description: "Countersink 模式的沉頭孔口直徑。"
    defaultValue: "2"
  - name: "Countersink Angle"
    type: "Number"
    description: "Countersink 模式的沉頭錐角，單位為度。"
    defaultValue: "90"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "完成鑽孔的正式幾何。"
  - name: "Topology History"
    type: "Value List"
    description: "來源與結果拓撲的生成、修改及刪除關係。"
---

## 使用方式

可透過 BRep Topology 選取面並提供 Hole Centers，節點會依各中心在候選面取得放置平面。也可直接提供 Hole Frames，以指定每一孔的中心與方向。Type 為 Hole 時使用一般孔，Counterbore 增加圓柱沉孔，Countersink 增加錐形沉頭孔。

## 輸入限制

須提供有效的 Hole Frames，或有效 Face Indices 與 Hole Centers。Diameter 大於 0，Depth 不小於 0。沉孔及沉頭孔直徑須大於基礎孔直徑，沉孔深度須大於 0 且小於有限孔深。角度必須在相應輸入範圍內，避免孔位置或尺寸造成無效幾何。

## 相關 Node

[BRep Topology](brep-topology.md)、[Construct Plane](../plane/construct-plane.md)、[Profile Feature](profile-feature.md)。
