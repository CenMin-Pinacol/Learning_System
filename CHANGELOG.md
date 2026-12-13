# Changelog

## 0.1.5 — 2026-12-13

- 新增课程讲述三段结构：知识概览 → 主体（重组教材）→ 总结/自测。
- 新增插图规范：教材图必须标注图号/页码；AI 示意图必须标注；不得用假图冒充实验图/教材图。
- `TEACHING_MATERIAL` 模板、`teaching.md`、`source-intake.md`、`learning-session.md` 同步。

## 0.1.4 — 2026-12-13

- 新增生成物归档规范：`04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`。
- 不同版本用 `v1/`、`v2/` 分类；旧版本不覆盖。
- `MANIFEST.md` 统一登记路径/版本/来源；生成物不再散落在 04 根目录或课程目录。
- `learning-session`、`architecture`、`data-model`、`MANIFEST` 模板同步。

## 0.1.3 — 2026-12-13

- 新增课程命名规范：课程目录与人类可读文件标题为 `<NN>-<课程名>-<YYYY-MM-DD>`；技术 ID 保持稳定。
- `COURSE_INFO` 增加 `course_no`、`course_name`、`start_date`、`file_title`。
- 课程目录/导出物使用同一前缀，例如 `01-高分子导论-2026-12-13_第01-04章.html`。

## 0.1.2 — 2026-12-13

- 修正课程目的询问顺序：先确认课程名/学科，再问该课程的学习目的；不得在课程名之前问目的。
- 课程模板/数据模型继续使用 `learning_purpose`、`exam_scope`、`exam_format`。

## 0.1.1 — 2026-12-13

- 新增硬规则：每门课开始前必须询问该课程的学习目的与范围，不得把一门课的目的套用到另一门课。
- 课程模板与数据模型增加 `learning_purpose`、`exam_scope`、`exam_format`。
- 支持 `course_materials` 来源与 `integrations`（Zotero/Obsidian/OneDrive 文件系统路径；v1 不做 API）。
- Obsidian 支持 `active_vault` / `legacy_vault`。

## 0.1.0 — 2026-12-11

首个可运行版本。

- 新增 `SKILL.md`：路由、硬规则、四种教学模式、证据门、上下文预算。
- 新增 `references/`：架构、数据模型、访谈、诊断、教学、评估、更新、资料接入、质量门。
- 新增 `workflows/`：bootstrap、initialization、course-setup、learning-session、chapter-review、course-review、maintenance。
- 新增 `templates/`：workspace、learner、knowledge、course、history。
- 新增 `examples/minimal-workspace/`：全虚构最小示例。
- 数据 schema：1。
