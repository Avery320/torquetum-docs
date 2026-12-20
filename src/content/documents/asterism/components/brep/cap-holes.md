---
title: "Cap Holes"
description: "沿裸邊找出平面開口，建立端面並縫合到來源幾何。"
groupId: brep
group: BRep
groupOrder: 49
category: "Operations"
order: 200
inputs:
  - name: "Surface or BRep"
    type: "Surface or BRep"
    description: "有平面開口的 Surface 或 BRep。"
outputs:
  - name: "Geometry"
    type: "Geometry"
    description: "依結果拓撲回傳 Surface 或 BRep。開口完全封閉且形成實體時，可接 Volume。"
---

## 使用方式

可將 [Pipe](../surface/pipe.md) 設為 None，再把開口側面接入 Cap Holes。需要嘗試填補非平面開口或查詢封閉狀態時，可用 [Cap Holes Ex](cap-holes-ex.md)。
