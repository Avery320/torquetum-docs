---
title: "Normal On UV"
description: "以正規化 UV 查詢符合 Face 朝向的曲面單位法線。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 130
inputs:
  - name: "Surface"
    type: "Surface"
    description: "接入 Surface 或單面 BRep。多面 BRep 可先解構並選定一張 Face。"
  - name: "UV"
    type: "UV or Point"
    description: "可接入正規化 UV 或使用 Point 的 X、Y 數值。未接線時使用 U Ratio 與 V Ratio。"
  - name: "U Ratio"
    type: "Number"
    description: "U 方向的位置比例，範圍 [0, 1]。"
    defaultValue: "0.5"
  - name: "V Ratio"
    type: "Number"
    description: "V 方向的位置比例，範圍 [0, 1]。"
    defaultValue: "0.5"
outputs:
  - name: "Normal"
    type: "Vector"
    description: "依 Face orientation 修正的單位法線。"
---

## 使用方式

將 Surface 與 Divide Surface.Parameters 接入兩個輸入，即可查詢對應的法線。UV 的兩個數字維持為一筆 item；多 Surface 可先 Graft，沿用既有 Data Tree branch matching。

可直接填寫 U、V 欄位，也可用 [UV On Face](uv-on-face.md) 組成 UV。

Normal 為方向 Vector，可以接 Construct Plane 等需要法線的元件。指定位置另用 [Point On UV](point-on-uv.md)；法線本身不建立可 Bake 的幾何，也不決定曲面 Frame 的 X 軸。

## 輸入限制

U、V 必須為有限數，各自限制在 [0, 1]。查詢涵蓋底層曲面的矩形參數範圍，包含裁切範圍外及孔內位置。原生核心無法估計法線時會回報錯誤。

## 相關 Node

[Divide Surface](divide-surface.md)、[Surface Domain](surface-domain.md)、[Point On UV](point-on-uv.md)。
