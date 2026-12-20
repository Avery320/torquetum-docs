---
title: "Hole"
description: "在指定面的位置或 Plane 方向上建立孔洞。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 310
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
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

先以 Face Indices 選擇加工面，再接上 Hole Centers。需要自行控制孔方向時，改用 Hole Frames。調整 Diameter 與 Depth，用 Preview 檢查孔的位置與深度。

## 輸入限制

須提供 Hole Frames 或所選 Face 及 Hole Centers。孔徑須大於 0，孔深非負，孔位與方向須能有效切削來源實體。

## 相關 Node

[BRep Topology](brep-topology.md)、[Counterbore](counterbore.md)、[Countersink](countersink.md)。
