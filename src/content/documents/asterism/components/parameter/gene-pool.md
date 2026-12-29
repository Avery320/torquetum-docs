---
title: "Gene Pool"
description: "保存可個別調整的正規化數值清單。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Create"
order: 80
outputs:
  - name: "Genes"
    type: "Value List"
    description: "各基因的有序正規化數值。"
controls:
  - name: "Genes"
    type: "Gene Pool"
    description: "可編輯的基因清單，預設三筆 0.5。"
    defaultValue: "[0.5,0.5,0.5]"
---

## 使用方式

在 Genes 控制項中調整各基因的數值與數量。輸出有序數值清單，可連接設計變數、參數映射或資料取樣。每個值限制在 [0,1]。
