---
title: "Combine Wires"
description: "將相連的 Curves 合成一條精確 Curve。"
groupId: curve
group: Curve
groupOrder: 46
category: "Operations"
order: 420
inputs:
  - name: "Curves"
    type: "Curve List"
    description: "可組成單一連接 Wire 的 Curves；同一 branch 一起處理。"
outputs:
  - name: "Curve"
    type: "Curve"
    description: "精確、可重建的合成 Curve，公開 Domain 為 [0,1]。"
---

## 使用方式

以曲線清單接入 Curves。輸出可接 Length、Divide Curve、Curve Frame，並支援 Preview 與 Bake。

新合成 Curve 使用自己的 `[0,1]` Domain，各來源的 Domain 保持獨立。

## 輸入限制

需要非空且可連接的輸入。元件不處理多個不連接群組，不提供端點焊接、自訂容差或自動 seam 猜測；無法接入同一 Wire 的資料會回報錯誤，不靜默丟棄。

每次合成一條 Curve；不相連的曲線需要分別處理。
