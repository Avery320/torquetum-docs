---
title: "Point On UV"
description: "以正規化 UV 取曲面上的點，可直接接入 Divide Surface 的 Parameters。"
groupId: surface
group: Surface
groupOrder: 48
category: "Get"
order: 100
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
  - name: "Point"
    type: "Point"
    description: "該 UV 在底層曲面上的精確位置，支援 Preview 與 Bake。"
---

## 使用方式

Surface 同時接到 Divide Surface 與 Point On UV，再把 Parameters 接到 UV。每個 `[U,V]` 是一個 item；元件會依既有 Data Tree matching 查詢每筆位置，同一 Surface 的取樣一起交由 Geometry 核心處理。

可直接填寫 U、V 欄位，或用 [UV On Face](uv-on-face.md) 組成 UV。同一 Graph 有多張 Surface 時，可先 Graft 成各自分支，再接取樣節點，維持 Surface 與 UV 的對應。

## 輸入限制

UV 必須恰好有兩個有限數字，各自限制在 [0, 1]。底層曲面的矩形 UV 範圍包含裁切範圍外及孔內位置。

這是指定 UV 取點，不是空間 Point 投影或 Closest Point，也不輸出 Frame。

## 相關 Node

[Divide Surface](divide-surface.md)、[Surface Domain](surface-domain.md)、[Normal On UV](normal-on-uv.md)。
