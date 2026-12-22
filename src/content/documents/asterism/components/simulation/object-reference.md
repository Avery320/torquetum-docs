---
title: "Object Reference"
description: "引用 Station 工件的物件身份，供後續搬運、設備與製程操作使用。"
groupId: simulation
group: Workcell
groupOrder: 95
category: Object
order: 10
outputs:
  - name: "Object Reference"
    type: "Object Reference"
    description: "目前選取來源的物件 ID 引用。"
controls:
  - name: "Set Selection"
    type: "Button"
    description: "將目前 Workspace 選取的物件設為引用。"
  - name: "Clear"
    type: "Button"
    description: "清除節點中的引用。"
---

## 使用方式

先將工件放置於 Station 的 Workspace 群組。選取一個或多個幾何物件，在節點上使用 Set Selection。將 Object Reference 接到 [Attach Object](attach-object.md)、[Gripper](gripper.md) 或 [Object State](object-state.md)。重新指定工件時再次使用 Set Selection。

引用會保留來源身份，因此同一個工件在模擬中移動後，後續動作仍可使用原來的引用。
