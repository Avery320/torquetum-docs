---
title: "Compound Transforms"
description: "依清單由前至後的套用順序，將非空 Transform List 合成一個矩陣。"
groupId: transform
group: Transform
groupOrder: 55
category: "Matrix"
order: 450
inputs:
  - name: "Transforms"
    type: "Transform List"
    description: "至少一個正式仿射矩陣，支援多條連線。"
    defaultValue: "包含一個單位矩陣的清單"
outputs:
  - name: "Transform"
    type: "Transform"
    description: "依序套用後的合成矩陣。"
  - name: "Sequence"
    type: "Value"
    description: "保留應用順序的變換序列資料。"
---

## 使用方式

先放要先做的變換，再放要後做的變換。後套用的矩陣放在左側；例如先平移再旋轉，結果矩陣為 `旋轉 × 平移`，順序交換通常不同。

Transforms 未連線時輸出單位矩陣。輸出是矩陣資料，接到 Apply Transform 才會產生幾何結果。

Sequence 另外保存依原始順序執行的變換，可接入 Split Transform 還原個別步驟。Transform 仍為已組合的單一矩陣。

## 輸入限制

每項需為有限仿射矩陣，清單不可為空。合成不會自動檢查或修復每項的可逆性；若結果奇異，Apply Transform 或 Inverse Transform 仍會拒絕。

## 相關 Node

[Apply Transform](apply-transform.md)、[Inverse Transform](inverse-transform.md)、[Move](move.md)。
