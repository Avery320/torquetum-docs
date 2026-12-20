---
title: "Thicken"
description: "對單一面或曲面殼施加厚度，建立實體幾何。"
groupId: surface
group: Surface
groupOrder: 48
category: "Operations"
order: 210
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要加厚的單一曲面或可加厚的曲面殼。"
  - name: "Thickness"
    type: "Number"
    description: "帶正負號的非零厚度，依曲面方向計算，使用專案長度單位。"
    defaultValue: "1"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

將 Surface 或由 Sew Faces 組成的曲面殼接入，設定 Thickness。檢視加厚結果並依需要反轉厚度方向。

## 輸入限制

厚度不得為 0。曲面相交、曲率、邊界及厚度可能限制有效結果。需要對既有實體挖空時，可在 Torquetum 的 Modeling 工具中使用 Shell。

## 相關 Node

[Sew Faces](sew-faces.md)、[Offset Surface](offset-surface.md)。
