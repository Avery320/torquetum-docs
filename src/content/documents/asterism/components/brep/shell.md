---
title: "Shell"
description: "移除指定面並以厚度建立中空實體。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 270
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要挖空的 BRep 實體。"
  - name: "Face Indices"
    type: "Number List"
    description: "要形成開口的來源面索引，不可重複。"
  - name: "Thickness"
    type: "Number"
    description: "帶正負號的非零壁厚，使用專案長度單位。負值向內偏移，正值向外。"
    defaultValue: "-1"
  - name: "Tolerance"
    type: "Number"
    description: "運算使用的正值長度容差。"
    defaultValue: "0.001"
  - name: "Join Type"
    type: "Text"
    description: "Arc 或 Intersection，控制偏移面接合形式。"
    defaultValue: "Arc"
    options: "Arc / Intersection。接線值為 arc / intersection。"
  - name: "Remove Internal Edges"
    type: "Boolean"
    description: "選擇是否去除結果的內部邊。"
    defaultValue: "false"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

例如將具六面體的 BRep 接入，選取一個面形成開口，設定負 Thickness 建立向內的壁厚。由 Preview 檢查開口與厚度，再進行後續操作。

## 輸入限制

壁厚必須非零，容差大於 0。曲率、窄區域或過大壁厚可能使殼體無法形成。

## 相關 Node

[BRep Topology](brep-topology.md)、[Thicken](../surface/thicken.md)。
