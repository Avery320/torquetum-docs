---
title: "Deconstruct Face"
description: "拆解三角或四邊面資料為個別頂點索引。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Get"
order: 230
inputs:
  - name: "Face"
    type: "Value"
    description: "Face 的資料。"
outputs:
  - name: "A"
    type: "Number"
    description: "第一組運算資料。"
  - name: "B"
    type: "Number"
    description: "第二組運算資料。"
  - name: "C"
    type: "Number"
    description: "第三組運算資料。"
  - name: "D"
    type: "Number"
    description: "第四個頂點索引；三角面時與 C 相同。"
---

## 使用方式

將 Mesh Topology 或 Deconstruct Triangle Mesh 的單一 Face 資料接入，輸出 A、B、C、D 四個索引。三角面以 D 等於 C 的形式回傳，方便統一處理。
