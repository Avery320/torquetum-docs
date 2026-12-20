---
title: "Boundary Surface"
description: "用一條封閉外框與選用的孔洞邊界，每個分支建立一張平面 Surface。"
groupId: surface
group: Surface
groupOrder: 48
category: "Create"
order: 20
inputs:
  - name: "Boundaries"
    type: "Curve List"
    description: "同一平面上的封閉外框與孔洞清單，輸入順序與繞向可任意。"
outputs:
  - name: "Surface"
    type: "Surface"
    description: "由合法邊界建立的單一平面 Surface。"
---

## 使用方式

同一分支放一個外框與其孔洞。節點選取面積最大的邊界作為外框，再依包含關係裁切。例如兩個同向的同心圓，半徑 2 m 和 1 m，可直接建立面積為 3π m² 的環形面。

結果保留正式曲線邊界與曲面定義，可 Preview、Bake 或量測 Area。

## 輸入限制

邊界須封閉、共面且沒有自交。孔洞須完全位於外框內，彼此分離並與外框保持間距。分離的外框與孔洞內的島請各自放在不同分支。

## 相關 Node

[Rectangle](../curve/rectangle.md)、[Circle](../curve/circle.md)、[Area](area.md)。
