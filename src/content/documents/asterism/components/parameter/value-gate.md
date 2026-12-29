---
title: Value Gate
groupId: parameter
group: Parameter
groupOrder: 30
category: Util
order: 100
description: 依 Boolean 逐項決定是否傳遞 Value。true 時保留該筆原始資料，false 時不輸出該筆資料。
inputs:
  - name: Value
    type: Value
    description: 要依條件傳遞的資料，可接入一般值或幾何。
  - name: Boolean
    type: Boolean
    description: true 時傳遞對應的 Value，false 時略過該項。
    defaultValue: "false"
outputs:
  - name: Value
    type: Value
    description: 通過條件的原始資料；被略過的項目不保留佔位值。
---

## 使用方式

將資料連接到 Value，使用輸入旁的勾選框或連接的 Boolean 控制是否輸出。輸出包含幾何時，可使用此節點的 Preview 與 Bake。

兩個輸入採逐項配對。單一 Boolean 可套用到一串 Value；同一分支兩側資料長度不同時，較短的一側重複最後一項。false 對應的資料會被移除，不會輸出 false、0 或空白文字作為替代。

## 輸入限制

Boolean 需要布林資料，不以數字 0／1 代替。Value 沒有預設內容，需接入資料。

此節點只控制資料是否往下傳遞。上游 Node 仍會先計算，因此不能用來停止上游的幾何運算。

## 範例

將 [Number Slider](number-slider.md) 接到 Value、[Boolean](boolean.md) 接到 Boolean，再將輸出接到 [Panel](panel.md)。勾選 Boolean 時可看到數值；取消勾選時沒有該筆輸出。
