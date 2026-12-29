---
title: "Collision / Clash"
description: "查詢多個形體之間的接觸、干涉及指定間隙內的配對關係。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Mathematical"
order: 180
inputs:
  - name: "Shapes A"
    type: "Mesh, Surface or BRep List"
    description: "Shapes A 的形體清單。"
  - name: "Shapes B"
    type: "Mesh, Surface or BRep List"
    description: "Shapes B 的形體清單。"
  - name: "Clearance"
    type: "Number"
    description: "Clearance 的數值，使用 Project 長度單位，至少 0。"
    defaultValue: "0"
  - name: "Pair Limit"
    type: "Number"
    description: "Pair Limit 的數值，至少 0。"
outputs:
  - name: "Clash Count"
    type: "Number"
    description: "Clash Count 的數值。"
  - name: "First Indices"
    type: "Number List"
    description: "每組碰撞或接近配對的第一個索引。"
  - name: "Second Indices"
    type: "Number List"
    description: "每組配對的第二個索引。"
  - name: "Collides"
    type: "Boolean List"
    description: "Collides 的布林值清單。"
  - name: "First Partner"
    type: "Number List"
    description: "每個 A 首個對應的對象索引，無配對為 -1。"
  - name: "Partners by A"
    type: "Number Tree"
    description: "每個 A 的所有匹配對象索引分支。"
  - name: "Partners by B"
    type: "Number Tree"
    description: "B 側或同一集合的匹配對象索引分支。"
  - name: "Clash Centers"
    type: "Point List"
    description: "Clash Centers 的點清單。"
  - name: "Clash Radii"
    type: "Number List"
    description: "Clash Radii 的數值清單，使用 Project 長度單位。"
  - name: "Distances"
    type: "Number List"
    description: "各對應項目的距離，使用 Project 長度單位。"
  - name: "Common Volumes"
    type: "Number List"
    description: "Common Volumes 的數值清單，使用 Project 長度單位的立方。"
---

## 使用方式

將 Shapes A 接入，可另提供 Shapes B 進行兩集合比較；省略 B 時檢查同一集合內不同形體。Clearance 設定間隙，Pair Limit 可限制結果數量。配對索引、Partner 分支、Clash Centers、Distances 及 Common Volumes 供空間碰撞分析。

## 輸入限制

Clearance 非負，Pair Limit 為非負整數。Common Volumes 須依形體是否構成有效實體判讀。
