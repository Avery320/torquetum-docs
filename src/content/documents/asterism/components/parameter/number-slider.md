---
title: Number Slider
groupId: parameter
group: Parameter
groupOrder: 30
category: Create
order: 10
description: 建立可拖曳調整的 Number，並可設定數值範圍、小數位數與目前值。
outputs:
  - name: Value
    type: Number
    description: 目前設定的單一數值。
controls:
  - name: Value
    type: Slider
    description: 拖曳調整數值，或雙擊數值進行精確輸入。
    defaultValue: "1"
    options: "預設 Min 0、Max 20、Digits 1；步距 0.1。Digits 可設為 0 至 15 的整數。"
---

## 使用方式

拖曳 Slider 調整 Value，或雙擊數值後直接輸入。右鍵點選單一 Number Slider，可在設定中修改 Digits、Min、Max 與 Value。有效設定立即生效，關閉選單即可，不需要 Apply 或 Cancel。

Digits 決定小數位數與拖曳步距：例如 Digits 為 2 時，步距為 0.01。修改 Digits 會同時將 Min、Max 與 Value 四捨五入至該位數，再將 Value 限制在範圍內。

## 範例

在 Search Node 輸入以下格式，可直接建立帶有範圍的 Number Slider：

| 搜尋文字 | 建立結果 |
| --- | --- |
| `-10..10` | Min -10、Max 10、Value 0、Digits 0。 |
| `-1.50..2.75` | Min -1.50、Max 2.75、Value 0.63、Digits 2。 |
| `-2.50..0.25..4.75` | Min -2.50、Value 0.25、Max 4.75、Digits 2。 |

`min..max` 使用範圍中點作為初始值；`min..value..max` 指定初始值。小數位數由輸入文字決定，包含結尾的零；也接受負數與科學記號，例如 `-1e-2..1e-2`。

## 輸入限制

- Min、Max 與 Value 必須是有限數值，且 Min 必須小於 Max；四捨五入後也必須維持不同的上下限。
- Value 超出範圍時會限制到最近的端點。無效設定不會套用。
- 搜尋簡寫不計算算式，也不接受單位後綴或以逗號表示的小數。
- Slider 輸出設定的數字。接到長度欄位時使用目前的專案單位。例如 Slider 為 `1`，專案從 `m` 切到 `cm` 後，Point XYZ 會按 `1 cm` 計算。

## 相關 Node

[Construct Domain](construct-domain.md)、[Panel](panel.md)、[Value Gate](value-gate.md)。
