---
title: "Split Transform"
description: "將已保存的變換序列按應用順序拆解。"
groupId: transform
group: Transform
groupOrder: 55
category: "Matrix"
order: 480
inputs:
  - name: "Sequence or Transform"
    type: "Value"
    description: "Sequence or Transform 的資料。"
outputs:
  - name: "Transforms"
    type: "Transform List"
    description: "空間變換清單。"
---

## 使用方式

將 Compound Transforms 的 Sequence 接入，取得依原次序排列的各 Transform。若接入一般單一 Transform，回傳僅含該矩陣的清單。
