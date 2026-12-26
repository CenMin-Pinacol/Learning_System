---
schema_version: 1
type: index
created: 2026-12-11
updated: 2026-12-11
status: active
skill_version: 0.1.0
sources: []
---

# Generated Materials Manifest

| 文件 | 类型 | 来源（节点/章节） | 生成日期 | Skill 版本 | 备注 |
|---|---|---|---|---|---|
| 01-学习科学-2026-12-11/v1/01-学习科学-2026-12-11_样章大纲_v1.md | 样章大纲 | COURSE-STUDY-2026-01 / CH-01–02 | 2026-12-11 | 0.1.0 | 样章（已确认） |
| 01-学习科学-2026-12-11/v1/01-学习科学-2026-12-11_CH-01_试读本_v1.md | 试读本 | COURSE-STUDY-2026-01 / CH-01 / TB-001 | 2026-12-11 | 0.1.0 | 样章（已确认） |
| 01-学习科学-2026-12-11/v1/01-学习科学-2026-12-11_总结稿_v1.md | 总结稿 | COURSE-STUDY-2026-01 / CH-01 | 2026-12-11 | 0.1.0 | 样章（已确认） |

规则：

- 所有生成物放在 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`；不同版本用 `v1/`、`v2/` 分开。
- 文件统一命名 `<file_title>[_<章节|范围>]_<用途>_v<NN>.<ext>`（用途：`教材` / `考点梳理` / `自测题` / `答案与解析` 等；样章用途：`样章大纲` / `试读本` / `总结稿`）。
- 每门课正式文稿前必须先有样章版本（`样章大纲` + 中间 1–2 章 `试读本` + `总结稿`）；样章与正式文稿共用 `vN/` 序列，备注标 `样章（待确认）` / `样章（已确认）`，正式文稿使用后续新版本。
- 每个版本 `HTML/index.html` 用统一阅读包版式（模板 `templates/materials/INDEX.html`，见 `capabilities/html-reader/README.md`），作为全部子教材入口。
- **每个 HTML 内容页（教材 / 试读本 / 考点梳理 / 自测题 / 答案与解析）必须用 `templates/materials/BOOK_PAGE.html` 生成双侧边栏版**（与 `index.html` 共用 `reader.css`、`reader.js`；Index 用 `INDEX.html`）；版式与交付前 §7 交互回归见 `capabilities/html-reader/README.md`。缺任一侧栏不得登记为完成。
- 可选合订本：`<file_title>_全课程合订_v<NN>.html`（单文件自包含，含各章自测题与 `<details>` 折叠答案）同样登记。
- 默认空；只有用户要求导出/整理时写。
- 不复制受版权保护的长篇原文。
- 删除/移动导出物时同步更新本表。
- 不要把生成物直接放在 `04_Generated_Materials/` 根目录或课程目录。
- 本示例仅包含 v1 样章三件套 Markdown（HTML 双栏页按模板渲染，最小示例省略）。
