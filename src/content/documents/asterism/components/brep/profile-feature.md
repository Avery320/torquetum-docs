---
title: "Profile Feature"
description: "使用位於原生幾何的輪廓建立凸台 Boss 或凹槽 Pocket。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 270
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "來源的原生 Surface 或 BRep，通常使用實體。"
  - name: "Type"
    type: "Text"
    description: "Boss 增加材料，Pocket 移除材料。"
    defaultValue: "Boss"
    options: "Boss / Pocket。接線值依序為 boss / pocket。"
  - name: "Sketch Face Index"
    type: "Number"
    description: "輪廓所依附的來源面索引，從 0 開始。"
    defaultValue: "0"
  - name: "Profiles"
    type: "Curve or Surface or BRep List"
    description: "封閉 Curve 或可用作輪廓的平面 Surface、單面 BRep 清單。"
  - name: "Direction"
    type: "Vector"
    description: "運算方向。省略時 Boss 沿基準面法向，Pocket 沿反向。"
  - name: "Extent"
    type: "Text"
    description: "以指定長度、目標面或貫穿方式控制加工範圍。"
    defaultValue: "Length"
    options: "Length / Until Face / Through All。接線值依序為 length / untilFace / throughAll。"
  - name: "Length"
    type: "Number"
    description: "Length 模式的正值加工長度。"
    defaultValue: "1"
  - name: "Until Face"
    type: "Number"
    description: "Until Face 模式的終止面索引。"
    defaultValue: "0"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "增加或移除材料後的正式幾何。"
  - name: "Topology History"
    type: "Value List"
    description: "來源與結果拓撲的生成、修改及刪除關係。"
---

## 使用方式

先用 BRep Topology 確認支撐面索引，再在支撐面配置封閉輪廓。選擇 Boss 或 Pocket，依加工需求選擇 Length、Until Face 或 Through All。若需指定其他加工方向，可將 Vector 接入 Direction。

## 輸入限制

來源面與終止面（使用 Until Face 時）索引須有效。輪廓須構成有效平面區域，Length 模式使用正值長度，Direction 若提供須為非零向量。

## 相關 Node

[BRep Topology](brep-topology.md)、[Boundary Surface](../surface/boundary-surface.md)、[Hole](hole.md)、[Extrude Solid](extrude-solid.md)。
