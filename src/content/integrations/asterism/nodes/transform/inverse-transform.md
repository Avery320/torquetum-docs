---
title: "Inverse Transform"
description: "求出可逆仿射 Transform 的反矩陣，供反向套用幾何變換。"
groupId: transform
group: Transform
groupOrder: 55
category: "Matrix"
order: 30
inputs:
  - name: "Transform"
    type: "Transform"
    description: "要反轉的正式仿射矩陣。"
outputs:
  - name: "Transform"
    type: "Transform"
    description: "輸入矩陣的反矩陣。"
---

## 使用方式

將變換矩陣接入，再把結果接到 Apply Transform，可抵消同一變換。這不是反轉 Curve 的方向，也不改變輸入 Geometry。

## 輸入限制

矩陣需為有限仿射格式，行列式為 0 時不可逆，會回報錯誤。沒有預設矩陣，本節點不提供幾何 Preview 或 Bake。

## 相關 Node

[Apply Transform](apply-transform.md)、[Compound Transforms](compound-transforms.md)。
