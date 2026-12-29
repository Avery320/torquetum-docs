---
title: "Reduce Point Cloud"
description: "依指定數量選取點雲樣本，同步保留其各項屬性。"
groupId: point
group: Point
groupOrder: 40
category: "Extract"
order: 150
inputs:
  - name: "Point Cloud"
    type: "Point Cloud"
    description: "點及其索引對應屬性的點雲資料。"
  - name: "Samples"
    type: "Number"
    description: "希望保留的點樣本數量。"
    defaultValue: "100"
outputs:
  - name: "Point Cloud"
    type: "Point Cloud"
    description: "點及其索引對應屬性的點雲資料。"
  - name: "Source Indices"
    type: "Number List"
    description: "所保留的點在原始點雲中的索引。"
---

## 使用方式

將 Point Cloud 與目標 Samples 數量接入。以原清單索引等距取樣，回傳較小的點雲及原點雲中的來源索引，法向量、色彩與附加資料均隨選到的索引重排。

## 輸入限制

Samples 為非負整數。超過原點數時保留所有點，0 代表空樣本。
