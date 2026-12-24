---
title: "Inverse Transform"
description: "求出可逆仿射 Transform 的反矩陣，供反向套用幾何變換。"
groupId: transform
group: Transform
groupOrder: 55
category: "Matrix"
order: 170
inputs:
  - name: "Transform"
    type: "Transform"
    description: "要反轉的正式仿射矩陣。"
    defaultValue: "單位矩陣（Identity）"
outputs:
  - name: "Transform"
    type: "Transform"
    description: "輸入矩陣的反矩陣。"
---

## 使用方式

將變換矩陣接入，再把結果接到 Apply Transform，可抵消同一變換。這不是反轉 Curve 的方向，也不改變輸入 Geometry。

## 輸入限制

矩陣需為有限仿射格式，行列式為 0 時不可逆，會回報錯誤。未連線時輸出單位矩陣。輸出為矩陣資料，可接到 Apply Transform。

## 相關 Node

[Apply Transform](apply-transform.md)、[Compound Transforms](compound-transforms.md)。
