---
title: "Mesh Quad"
description: "以四個零起算頂點索引建立邏輯四邊面。"
groupId: mesh
group: Mesh
groupOrder: 47
category: "Create"
order: 30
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
  - name: "D"
    type: "Number"
    description: "第四個頂點索引。"
    defaultValue: "3"
outputs:
  - name: "Face"
    type: "Value"
    description: "可供 Mesh 組裝的面索引資料。"
---

## 使用方式

輸入 A、B、C、D 並接至 Construct Triangle Mesh。兩個三角面共用一條對角線，保留為同一邏輯四邊面供後續面選取及 SubD 使用。

## 輸入限制

各索引為非負整數；有效四邊面須有四個不同頂點。將 D 設為 C 時表示三角面。
