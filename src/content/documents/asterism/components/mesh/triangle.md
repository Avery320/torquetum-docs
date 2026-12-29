---
title: "Mesh Triangle"
description: "以三個零起算頂點索引建立三角面資料。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 20
inputs:
  - name: "A"
    type: "Number"
    description: "第一個頂點索引。"
    defaultValue: "0"
  - name: "B"
    type: "Number"
    description: "第二個頂點索引。"
    defaultValue: "1"
  - name: "C"
    type: "Number"
    description: "第三個頂點索引。"
    defaultValue: "2"
outputs:
  - name: "Face"
    type: "Value"
    description: "可供 Mesh 組裝使用的三個頂點索引。"
---

## 使用方式

輸入 A、B、C 決定面的三個頂點及繞序。將 Face 接到 Construct Triangle Mesh 的 Faces，搭配對應的 Vertices 即可組裝網格。

## 輸入限制

各索引為非負整數，組裝時須確實存在於頂點清單。
