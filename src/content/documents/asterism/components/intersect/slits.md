---
title: "Box / Region Slits"
description: "在交會的 Box 或平面板件上建立相互組裝的槽口並保留連接索引。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 270
inputs:
  - name: "Boxes or Planar Regions"
    type: "Curve, Surface or single-face BRep List"
    description: "Boxes or Planar Regions 的截面幾何清單。"
  - name: "Region Slot Width"
    type: "Number"
    description: "Region Slot Width 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0.01"
  - name: "Clearance"
    type: "Number"
    description: "Clearance 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0"
outputs:
  - name: "Slotted Panels"
    type: "Geometry Tree"
    description: "Slotted Panels 的幾何，保留 Data Tree 分支。"
  - name: "Connected Panels"
    type: "Number Tree"
    description: "Connected Panels 的數值，保留 Data Tree 分支。"
---

## 使用方式

接入要組裝的 Boxes or Planar Regions。Region Slot Width 控制平面區域上的槽寬，Clearance 提供裝配間隙。Slotted Panels 及 Connected Panels 分支保留原板件與連接對象關係。

## 輸入限制

板件須能形成有效交會位置，槽寬為正數，間隙非負。
