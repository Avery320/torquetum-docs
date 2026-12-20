---
title: "Construct Domain²"
description: "把 U 與 V 的一維區間組成一個可連線的二維區間。"
groupId: math
group: Math
groupOrder: 60
category: "Domain"
order: 260
inputs:
  - name: "U Domain"
    type: "Interval"
    description: "第一軸的起點與終點。"
    defaultValue: "[0, 1]"
  - name: "V Domain"
    type: "Interval"
    description: "第二軸的起點與終點。"
    defaultValue: "[0, 1]"
outputs:
  - name: "Domain"
    type: "Domain²"
    description: "保留兩軸的端點順序。"
---

將 [Surface Domain](../surface/surface-domain.md) 的 U、V 分別接入，可將正規化的曲面區間傳給 [Divide Domain²](divide-domain-2d.md)。
