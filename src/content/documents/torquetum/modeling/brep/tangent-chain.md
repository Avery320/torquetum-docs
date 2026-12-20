---
title: "Tangent Chain"
description: "從所選邊找出相連且符合切線角度容差的邊鏈。"
order: 10
---

### 使用方式

在 Workspace 執行 Tangent Chain，選取 BRep 的起始邊並確認。設定 Tangent Angle 後確認選取結果。可接續使用 Modeling 的 Fillet Edges 或 Chamfer Edges 處理整段已選取的邊鏈。

### 參數

- **Tangent Angle** — 允許的切線角度差，範圍 0 至 180 度，預設 1 度。

### 操作限制

邊鏈須由有效的相連邊構成。此操作會更新 Workspace 的邊選取。
