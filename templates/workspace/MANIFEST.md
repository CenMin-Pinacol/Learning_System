---
schema_version: 1
type: index
created: 2026-01-01
updated: 2026-01-01
status: active
skill_version: 0.1.0
sources: []
---

# Generated Materials Manifest

每个导出物都要能追溯到知识节点或课程章节；不要在这里放第二份课程正文。

| 文件 | 类型 | 来源（节点/章节） | 生成日期 | Skill 版本 | 备注 |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

规则：

- 所有生成物放在 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`；不同版本用 `v1/`、`v2/` 分开。
- 文件统一命名 `<file_title>[_<章节|范围>]_<用途>_v<NN>.<ext>`（用途：`教材` / `考点梳理` / `自测题` / `答案与解析` 等）。
- 每个版本 `HTML/index.html` 用统一阅读包版式（见 `references/teaching.md`），作为全部子教材入口。
- 可选合订本：`<file_title>_全课程合订_v<NN>.html`（单文件自包含，含各章自测题与 `<details>` 折叠答案）同样登记。
- 默认空；只有用户要求导出/整理时写。
- 不复制受版权保护的长篇原文。
- 删除/移动导出物时同步更新本表。
- 不要把生成物直接放在 `04_Generated_Materials/` 根目录或课程目录。
