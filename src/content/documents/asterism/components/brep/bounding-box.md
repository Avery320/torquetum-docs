---
title: "Bounding Box"
description: "為單一 Mesh、Surface 或 BRep 建立世界軸對齊的 Box BRep。"
groupId: brep
group: BRep
groupOrder: 49
category: "Create"
order: 90
inputs:
  - name: "Geometry"
    type: "Shape"
    description: "正式 Mesh、Surface 或 BRep；不是任意 Geometry。"
outputs:
  - name: "Box"
    type: "BRep"
    description: "包住輸入幾何的 World XY 軸向 Box。"
---

## 使用方式

接入 Shape，每筆分別建立包圍盒。Mesh 使用保存的頂點座標，Surface／BRep 使用正式幾何邊界。輸出可 Preview、Bake 或接到 Deconstruct Box。

沒有自訂 Plane 或最佳旋轉包圍盒設定。接入多筆資料時會逐項產生盒子，不會自動合併為整批模型的一個包圍盒。

## 輸入限制

不接受 Point、Curve、Geometry Group 或空 Mesh。輸出必須能形成三軸遞增區間；若某方向沒有跨度、無法建成有效 Box，可能失敗，不會改輸出平面 Bounds。

## 相關 Node

[Center Box](center-box.md)、[Deconstruct Box](deconstruct-box.md)。
