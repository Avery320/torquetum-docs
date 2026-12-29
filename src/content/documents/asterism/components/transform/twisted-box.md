---
title: "Twisted Box"
description: "由八個角點建立三線性變形控制籠。"
groupId: transform
group: Transform
groupOrder: 55
category: "Morph"
order: 210
inputs:
  - name: "Points"
    type: "Point List"
    description: "依輸入次序排列的點。"
outputs:
  - name: "Twisted Box"
    type: "Twisted Box"
    description: "供 Box Morph 使用的八角控制籠資料。"
---

## 使用方式

Points 輸入八點，底層與頂層皆依相同環向順序排列四角（00、10、11、01）。各上下角點相互對應。將 Twisted Box 接至 Box Morph；此資料描述變形籠的控制角點。

## 輸入限制

必須八個有限點，控制籠不能退化或翻折為無效映射。
