---
title: "Flatten"
description: "依原有分支及項目順序，將所有資料收集到單一根分支 {0}。"
groupId: list
group: List
groupOrder: 80
category: "Tree"
order: 20
inputs:
  - name: "Tree"
    type: "Data Tree"
    description: "完整輸入 Data Tree。"
outputs:
  - name: "Tree"
    type: "Data Tree"
    description: "只含根分支 {0} 的 Data Tree，原分支層級不再保留。"
---

## 使用方式

依數值排序的 Path 順序收集各分支項目，分支內順序不變；不解構 Geometry Group，也不將項目內的向量或矩陣陣列當作另一層 Tree 展開。

結果包含正式幾何時支援 Preview 與 Bake，數字或文字不會因此變成可見幾何。也可在資料 Input 或 Output 的右鍵選單勾選 Flatten。Input 合併接線資料後套用，Output 在節點運算後套用。Flatten 與 Graft 互斥，Simplify 可疊加，再次點選目前項目可取消修飾。

## 輸入限制

空 Tree 會成為一個沒有項目的根分支。需要還原原始分支時，將攤平後的資料接到 Unflatten Tree，並將原樹接到 Guide。

## 相關 Node

[Unflatten Tree](unflatten-tree.md)、[Graft](graft.md)、[Merge](merge.md)、[Branch](branch.md)。
