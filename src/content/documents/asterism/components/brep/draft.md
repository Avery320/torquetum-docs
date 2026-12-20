---
title: "Draft"
description: "相對中性平面替選取面建立拔模斜度。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 260
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要操作的 Surface 或 BRep。索引須對應到此來源的拓樸。"
  - name: "Face Indices"
    type: "Number List"
    description: "來源 Face 的零起始索引清單，不可重複。"
  - name: "Pull Direction"
    type: "Vector"
    description: "非零拔模方向向量，未連線時採用中性平面的法線。"
  - name: "Angle"
    type: "Number"
    description: "帶正負號的拔模角度，以度為單位，絕對值大於 0 且小於 90。"
    defaultValue: "5"
  - name: "Neutral Plane"
    type: "Plane"
    description: "指定拔模過程中保持基準的中性平面。"
  - name: "Standard Side"
    type: "Boolean"
    description: "控制採用的標準拔模側。"
    defaultValue: "true"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "操作完成後的正式幾何，可繼續 Preview、Bake 或進行其他幾何操作。"
  - name: "Topology History"
    type: "Value List"
    description: "原本與結果拓樸間的生成、修改及刪除關係。"
---

## 使用方式

選擇需形成斜度的面，指定 Neutral Plane，設定拔模方向與角度。檢查斜度方向，依需要調整 Angle 或 Standard Side。

## 輸入限制

方向須非零，角度不得為 0 或達到 90 度。選定面及中性平面組合須能形成有效拔模幾何。

## 相關 Node

[BRep Topology](brep-topology.md)、[Push/Pull Faces](push-pull-faces.md)。
