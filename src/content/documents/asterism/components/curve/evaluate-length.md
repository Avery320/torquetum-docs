---
title: "Evaluate Length"
description: "依從曲線起點累積的弧長求點、切向量及原始參數。"
groupId: curve
group: Curve
groupOrder: 46
category: "Get"
order: 570
inputs:
  - name: "Curve"
    type: "Curve"
    description: "曲線。"
  - name: "Length"
    type: "Number"
    description: "自曲線起點量起的弧長。"
    defaultValue: "0"
outputs:
  - name: "Point"
    type: "Point"
    description: "位置點。"
  - name: "Tangent"
    type: "Vector"
    description: "Tangent 的向量。"
  - name: "Parameter"
    type: "Number"
    description: "對應的原始曲線域參數。"
---

## 使用方式

例如曲線總長為 2 m，可用 Length 為 1 m 取等弧長中點。輸出 Tangent 是單位切向量，Parameter 為來源曲線的參數域位置。

## 輸入限制

Length 使用 Project 長度單位，需位於可求值的弧長範圍。
