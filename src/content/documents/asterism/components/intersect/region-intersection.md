---
title: "Region Intersection"
description: "取得兩組共面區域重疊的平面布林交集。"
groupId: intersect
group: Intersect
groupOrder: 52
category: "Shape"
order: 310
inputs:
  - name: "Regions A"
    type: "Curve or Surface or BRep List"
    description: "第一組封閉平面區域。"
  - name: "Regions B"
    type: "Curve or Surface or BRep List"
    description: "第二組封閉平面區域。"
  - name: "Plane"
    type: "Plane"
    description: "運算所使用的參考平面。"
outputs:
  - name: "Surfaces"
    type: "Surface List"
    description: "兩組區域相交部分的曲面清單。"
  - name: "Boundaries"
    type: "Curve Tree"
    description: "各輸出區域的外框及孔洞曲線分支。"
---

## 使用方式

輸入兩個部分重疊的平面輪廓或兩組區域，Surfaces 保留共有區域，Boundaries 可取得交集邊界。若兩組區域無共同面積，結果可為空。

可指定 Plane 作為兩組區域共用的參考平面。

## 輸入限制

兩組輸入須為有效封閉平面 Curve、Surface 或單面 BRep，且位於同一平面。

## 相關 Node

[Region Union](region-union.md)、[Region Difference](region-difference.md)、[Area](../surface/area.md)。
