---
title: "Pocket"
description: "由封閉草圖輪廓在支撐面上切除實體特徵。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 350
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "要新增或切除特徵的來源 BRep。"
  - name: "Sketch Face Index"
    type: "Number"
    description: "來源上的草圖支撐面零起始索引。"
    defaultValue: "0"
  - name: "Profiles"
    type: "Curve, Surface or single-face BRep List"
    description: "要拉伸的封閉曲線輪廓或有效的單一面，依草圖位置提供。"
  - name: "Direction"
    type: "Vector"
    description: "選用。切削方向，未連線時採用草圖支撐面的反法線。"
  - name: "Extent"
    type: "Text"
    description: "Length 指定長度、Until Face 延伸至目標面、Through All 貫穿範圍。"
    defaultValue: "Length"
    options: "Length / Until Face / Through All。接線值為 length / untilFace / throughAll。"
  - name: "Length"
    type: "Number"
    description: "Length 模式的正值拉伸長度，使用專案長度單位。"
    defaultValue: "1"
  - name: "Until Face"
    type: "Number"
    description: "Until Face 模式所使用的來源目標面零起始索引。"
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

將 BRep 與面上的封閉輪廓接入，依照要切除的區域選取 Length、Until Face 或 Through All。檢視切削後的凹槽或貫通區域。

## 輸入限制

Profiles 必須能形成有效的封閉輪廓，支撐面與目標面索引須正確。指定方向時向量須非零，Length 模式的長度須大於 0。結果須能與來源實體完成對應的增加或切除。

## 相關 Node

[BRep Topology](brep-topology.md)、[Boss](boss.md)。
