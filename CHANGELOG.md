# Changelog

## 0.1.7 — 2026-12-23

- **版本号约定**：版本号只在每次上传/发布时统一修改；开发迭代期间 `SKILL.md`/`README.md` 保持上次发布的版本号，改动记在 `CHANGELOG.md` 的 `Unreleased`；发布前检查已同步（见 `references/quality-gates.md`）。
- **教材速览与选书（textbook-survey）**：新增 `workflows/textbook-survey.md` 与 `templates/course/TEXTBOOK_SURVEY.md`。多本候选教材且不确定蓝本时，先做轻量速览对比（每本只读目录/前言/1 个样章/习题，不整本读）→ 推荐主/辅教材 + 理由 + 风险 → 用户轻确认（同意 / 换一本 / “你定”）后再定 `primary_source` 并进入 `course-setup.md`；应试课以考纲/老师指定教材为优先。`SKILL.md` 硬规则 18、路由表、`references/source-intake.md` §7、`workflows/course-setup.md` 0.2、`references/data-model.md`、`README.md` 同步。
- **一致性修订**：`workflows/bootstrap.md` 第 4 步改为只创建 `04_Generated_Materials/` 根（不再预建旧版 `Textbooks/`、`Exercises/`、`Study_Guides/` 目录）；`templates/workspace/HISTORY_INDEX.md` 示例课程 ID 对齐 `COURSE-SUBJ-2026-01`；知识 ID 规则注明 `NNN` 为三位数字；明确章节 `CHAPTER_REVIEW`（常驻要点，`COURSE-...-CH-NN-REV`）与 `history/REVIEW`（时间线快照，`REV-YYYYMMDD-NN`）的分工；所有 course/history/`knowledge/NODE` 模板补齐 `skill_version`，示例与真实工作区文件回填对应 `skill_version`。
- **全课程合订本（可选导出）**：保留分章文件与 `HTML/index.html`，额外支持导出单文件自包含 `<file_title>_全课程合订_v<NN>.html`：封面/参考教材/知识图谱/总目录 → 各章教材（或考点梳理）→ 紧跟该章自测题（每题答案用 `<details>` 折叠在题后）→ 附录（学习目的、来源标记等）；CSS/图片/MathJax 全内嵌、页内锚点（章节前缀避免重名）。新增 `templates/materials/bundle.css`；`SKILL.md` 硬规则 19、`references/teaching.md`、`workflows/learning-session.md`、`references/data-model.md`、`templates/workspace/MANIFEST.md`、`README.md` 同步。
- **插图编号规范化**：图号统一为 `图 <章>.<序号>`（如 `图 5.1`；知识概览/总览图用 `图 0.x`），同一图全书一个图号；教材原图的原书图号只写进出处（如“原书图 2-5，TB-001 p15”）；禁止使用版本前缀（`v4-2`、`v5-0`）或原书连字符号（`5-1`）作本教材图号。`SKILL.md` 硬规则 16、`references/teaching.md`、`references/source-intake.md`、`templates/course/TEACHING_MATERIAL.md`、示例与 v5 材料同步。
- **教材体例修订**：教材开头只保留**目录（超链接锚点）→ 知识概览 → 参考书目**，随后主体（重组教材）与结尾总结/自测指引；来源标记说明、学习目的、考试信息、使用说明等元信息移到阅读包 `HTML/index.html`；精简“本册怎么读”等与知识无关的内容。
- **生成物命名与分章成册**：统一命名 `<file_title>[_<章节|范围>]_<用途>_v<NN>`（用途：`教材` / `考点梳理` / `自测题` / `答案与解析`）；重点章节每章独立一份教材、自测题、答案与解析，非重点/基础章节合并为 `考点梳理`。
- **阅读包 Index 统一版式**：`HTML/index.html` 作为全部子教材入口，自上而下 **课程名称 → 参考教材 → 知识图谱 → 最新文档（按章节分组：章节标题 + 该章知识总结 + 教材/考点梳理、自测题、答案与解析入口排在一起）→ 旧版本（列表）→ 学习目的 → 来源标记等杂物**；入口说明写知识总结而非文档结构说明；主题色等参数用 CSS 变量，可按课程/教材修改。
- 新增 `templates/materials/INDEX.html`、`templates/materials/reader.css`；`templates/course/TEACHING_MATERIAL.md` 按新体例重写并示范目录锚点。
- `SKILL.md`（硬规则 15–17）、`references/teaching.md`、`references/source-intake.md`、`references/data-model.md`、`references/architecture.md`、`references/quality-gates.md`、`workflows/learning-session.md`、`templates/workspace/MANIFEST.md`、`README.md` 同步；示例工作区 `TEACHING_MATERIAL.md` 对齐新体例。

## 0.1.6 — 2026-12-21

- **跨 Agent 通用化（P0）**：`SKILL.md` frontmatter 精简为通用字段 `name` + `description`；`whenToUse` 语义并入 `description`，`metadata` 移除（版本见正文与 CHANGELOG）。
- 资源定位改为通用基目录规则：优先使用运行环境提供的 base directory，否则以 `SKILL.md` 所在目录为基目录。
- 新增 `INSTALL.md`（跨平台安装矩阵）与 `scripts/install.ps1`、`scripts/install.sh` 安装脚本（junction/symlink/copy）。
- 新增 `templates/workspace/CLAUDE.md` 薄入口（导入 `AGENTS.md`）；`workflows/bootstrap.md` 同步；示例工作区同样提供 `CLAUDE.md`。
- 清理平台专属措辞：`README.md`、`references/architecture.md`、`references/quality-gates.md`、`workflows/maintenance.md` 改为平台中立表述（DSH 作为已验证平台示例保留在 `INSTALL.md`）。
- 示例工作区对齐 v0.1.3–0.1.5 规范：课程目录改为 `01-学习科学-2026-12-11`；`COURSE_INFO` 补 `learning_purpose` 等字段；`TEACHING_MATERIAL` 改三段式并附 AI 示意图；新增 `QUESTIONS.md`、`EXERCISES.md`；统一章节/目标状态与时间预算。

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
