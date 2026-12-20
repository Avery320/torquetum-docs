# 撰寫 ROS 2 Topic 指南

在 `topics/<id>.md` 維護各顯示功能，例如 TF 指南同時說明 `/tf` 和 `/tf_static`。以繁體中文撰寫，保留介面欄位及 ROS 訊息型別的英文。[Topic 範本](topic-template.md)

## 卡片資料

YAML frontmatter 使用 `title`、`description`、非負整數 `order` 和依介面排列的 `sections`。每組填寫 `id`、`title`、選填的 `description` 和 `fields`。

欄位填寫 `key`、`name`、`type`、`description`，依需要加入 `readOnly`、`value`、`defaultValue`、`exampleValue` 或 `options`。`readOnly` 為布林值，其餘顯示值使用字串。`exampleValue` 是示例，`defaultValue` 依 Inspector 的實際預設值填寫。

## 操作說明

說明如何在 ROS Topics 加入顯示項目、結果會出現在哪裡，以及所需的 TF、CameraInfo 或其他條件。欄位名稱、順序和唯讀狀態以 Inspector 顯示的內容為準。

網站載入 `topics/*.md` 作為 ROS Topic 卡片。[指南建置方式](../../../../README.md)
