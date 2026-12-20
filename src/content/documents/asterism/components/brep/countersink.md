---
title: "Countersink"
description: "建立具有錐形入口的沉頭孔。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 330
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要鑽孔的來源實體。"
  - name: "Face Indices"
    type: "Number List"
    description: "由 Hole Centers 定位時使用的來源面零起始索引清單。"
    defaultValue: "[]"
  - name: "Hole Centers"
    type: "Point List"
    description: "待鑽孔的中心點，依所選來源面定位孔位置。"
    defaultValue: "[]"
  - name: "Hole Frames"
    type: "Plane List"
    description: "選用。以 Plane 清單直接指定各孔位置與方向，具有輸入時優先採用。"
    defaultValue: "[]"
  - name: "Diameter"
    type: "Number"
    description: "孔徑，正值，使用專案長度單位。"
    defaultValue: "1"
  - name: "Depth"
    type: "Number"
    description: "孔深，非負值，使用專案長度單位。0 為貫通孔。"
    defaultValue: "0"
  - name: "Tip Angle"
    type: "Number"
    description: "孔底錐尖角度，以度為單位。0 為無錐尖，須小於 180 度。"
    defaultValue: "0"
  - name: "Countersink Diameter"
    type: "Number"
    description: "錐形入口直徑，須大於基礎孔徑。"
    defaultValue: "2"
  - name: "Countersink Angle"
    type: "Number"
    description: "錐形入口角度，以度為單位，須大於 0 且小於 180。"
    defaultValue: "90"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

先指定來源實體與孔的中心或方向，設定基本孔徑及深度，再依所需的沉頭形狀設定 Countersink Diameter 和 Countersink Angle。

## 輸入限制

須提供 Hole Frames 或所選 Face 及 Hole Centers。孔徑須大於 0，孔深非負，孔位與方向須能有效切削來源實體。 沉頭直徑須大於 Diameter，入口角度與孔深須能形成有效幾何。

## 相關 Node

[Hole](hole.md)、[Counterbore](counterbore.md)。
