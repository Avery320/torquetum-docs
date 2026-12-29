---
title: "Point Cloud Attributes"
description: "建立或讀取點雲，亦可依點索引更新位置、法向量、色彩、附加數值與隱藏狀態。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 140
inputs:
  - name: "Point Cloud"
    type: "Point Cloud"
    description: "可選的原始點雲。"
  - name: "Locations"
    type: "Point List"
    description: "新的點位置清單，接入後取代舊位置。"
  - name: "Normals"
    type: "Vector List"
    description: "依原始索引排列的法向量。"
  - name: "Colors"
    type: "Color List"
    description: "依原始索引排列的色彩。"
  - name: "Extra Values"
    type: "Number List"
    description: "各對應項目的附加數值。"
  - name: "Hidden"
    type: "Boolean List"
    description: "各對應項目的隱藏狀態。"
outputs:
  - name: "Point Cloud"
    type: "Point Cloud"
    description: "更新後的完整點雲。"
  - name: "Points"
    type: "Point List"
    description: "按原始索引排列的點。"
  - name: "Normals"
    type: "Vector List"
    description: "依原始索引排列的法向量。"
  - name: "Colors"
    type: "Color List"
    description: "依原始索引排列的色彩。"
  - name: "Extra Values"
    type: "Number List"
    description: "各對應項目的附加數值。"
  - name: "Hidden"
    type: "Boolean List"
    description: "各對應項目的隱藏狀態。"
---

## 使用方式

可直接接 Locations 建立點雲，或接入既有 Point Cloud 後只提供要更新的屬性。未接入的屬性沿用原資料。輸出各屬性的清單保持相同點索引，可接入數值或色彩運算後再送回此元件。

## 輸入限制

每個非空的屬性清單須與 Locations 的數目一致。Hidden 對應個別點的隱藏旗標，原始點位置及索引仍會保留。
