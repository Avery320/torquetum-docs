---
title: "Edges from Linearity"
description: "依邊與其端點弦線或封閉接縫的最大偏差篩選原生邊。"
groupId: brep
group: BRep
groupOrder: 49
category: "Get"
order: 210
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "Surface or BRep 的曲面或 BRep。"
  - name: "Minimum Chord Deviation"
    type: "Number"
    description: "邊離開端點弦線的最小偏差，依 Project 長度單位。"
    defaultValue: "0"
  - name: "Maximum Chord Deviation"
    type: "Number"
    description: "選填的最大偏差上限。"
outputs:
  - name: "Edges"
    type: "Curve List"
    description: "邊或邊索引。"
  - name: "Edge Indices"
    type: "Number List"
    description: "Edge Indices 的數值清單。"
---

## 使用方式

設定最小與可選最大弦距偏差。接近 0 的值可篩選線性邊，更大的偏差範圍可取得彎曲的邊。回傳原始邊曲線及其索引。
