---
title: "Divide Domain²"
description: "分別等分二維區間的 U 與 V，組成數值網格的各個格子。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 290
inputs:
  - name: "Domain"
    type: "Domain²"
    description: "要等分的二維區間。"
    defaultValue: "U [0, 1]、V [0, 1]"
  - name: "U Count"
    type: "Number"
    description: "U 方向的等分段數，須為正整數。"
    defaultValue: "10"
  - name: "V Count"
    type: "Number"
    description: "V 方向的等分段數，須為正整數。"
    defaultValue: "10"
outputs:
  - name: "Segments"
    type: "Domain² List"
    description: "每個輸入得到一份清單，U 為外層順序，V 為內層順序。"
---

U、V 各等分為兩段時輸出四個格子。每次求值的格子數上限為 1,000,000。可用 [Construct Domain²](construct-domain-2d.md) 建立輸入，或用 [Deconstruct Domain²](deconstruct-domain-2d.md) 讀取各格的 U、V。
