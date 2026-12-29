---
title: "Custom Preview"
description: "以指定純色與透明度顯示 Geometry，不改變原始幾何資料。"
groupId: display
group: Display
groupOrder: 70
category: "Preview"
order: 120
inputs:
  - name: "Geometry"
    type: "Geometry"
    description: "要顯示的正式幾何，可按分支逐項處理。"
  - name: "Material"
    type: "Material"
    description: "目前僅使用專案 Color，包含 Alpha；不是完整 PBR 材質。"
    defaultValue: "#ffffffff"
---

## 使用方式

Geometry 接幾何，Material 接 Color Swatch 或 Colour RGB；也可直接使用 Material 旁的色彩控制項。透過節點與編輯器的 Preview 設定控制顯示。

此節點只產生暫時的 Workspace 預覽，沒有資料輸出與 Bake；不修改輸入幾何或建立可保存的顯示模型。要保存幾何，應從上游幾何節點 Bake。 若與上游預覽重疊，可另行關閉上游預覽；本節點不會將顏色寫回來源幾何。

## 輸入限制

Material 只支援純色，不提供貼圖、粗糙度、金屬度或材質清單的完整模型。多筆 Geometry 與 Material 依共用逐項配對規則處理，較短的一側重複最後一項。

## 相關 Node

[Color Swatch](color-swatch.md)、[Colour RGB](colour-rgb.md)、[Geometry 參數](../parameter/geometry.md)。
