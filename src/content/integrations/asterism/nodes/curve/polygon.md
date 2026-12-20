---
title: "Polygon"
description: "在 Plane 上建立正多邊形 Curve，可設定邊數、外接圓半徑與圓角。"
groupId: curve
group: Curve
groupOrder: 46
category: "Create"
order: 50
inputs:
  - name: "Plane"
    type: "Plane"
    description: "幾何所在的座標平面；未連線時使用 World XY。"
    defaultValue: "World XY"
  - name: "Radius"
    type: "Number"
    description: "正多邊形頂點到中心的距離，必須大於零。"
    defaultValue: "1 m"
  - name: "Segments"
    type: "Number"
    description: "邊數，必須為至少 3 的整數。"
    defaultValue: "6"
  - name: "Fillet Radius"
    type: "Number"
    description: "圓角半徑，必須非負；0 表示保留尖角。"
    defaultValue: "0"
outputs:
  - name: "Polygon"
    type: "Curve"
    description: "保存正多邊形與圓角定義的封閉 Curve。"
  - name: "Length"
    type: "Number"
    description: "結果 Curve 的周長，以專案長度單位輸出。"
---

## 使用方式

Plane 原點為中心。Radius 使用外接圓半徑，不是邊長；Segments 決定等角排列的頂點數。Radius 與 Fillet Radius 控制項依專案長度單位顯示。

Fillet Radius 大於 0 時建立圓角。結果支援 Preview 與 Bake，可接續 Boundary Surface 或其他曲線操作。

## 輸入限制

所有數值必須有限，Radius 大於 0、Segments 至少為 3 的整數、Fillet Radius 非負。過大的圓角可能使核心建立失敗，不會自動修正半徑。

## 相關 Node

[Rectangle](rectangle.md)、[Circle](circle.md)、[Divide Curve](divide-curve.md)。
