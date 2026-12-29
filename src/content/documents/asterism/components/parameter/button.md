---
title: "Button"
description: "提供按壓期間為 true、放開後回到 false 的布林輸出。"
groupId: parameter
group: Parameter
groupOrder: 30
category: "Create"
order: 60
outputs:
  - name: "Pressed"
    type: "Boolean"
    description: "按住時為 true。"
controls:
  - name: "Button"
    type: "Button"
    description: "按壓期間啟用的瞬時按鈕。"
    defaultValue: "false"
---

## 使用方式

按住 Button 時 Pressed 輸出 true，放開回復 false。可接資料條件元件或需要瞬時布林狀態的控制邏輯。
