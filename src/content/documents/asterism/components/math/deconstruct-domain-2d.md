---
title: "Deconstruct Domain²"
description: "從二維區間取出原始的 U 與 V 區間。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 270
inputs:
  - name: "Domain"
    type: "Domain²"
    description: "要拆解的二維區間。"
    defaultValue: "U [0, 1]、V [0, 1]"
outputs:
  - name: "U Domain"
    type: "Interval"
    description: "第一軸的區間。"
  - name: "V Domain"
    type: "Interval"
    description: "第二軸的區間。"
---

將 [Bounds 2D](bounds-2d.md) 的結果接入，就能分別取得 X 與 Y 的範圍。兩軸各自保留端點的原始順序。
