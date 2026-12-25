# Changelog

## 1.0.0 — 2026-12-25

- **1.0.0 里程碑（首个成熟发布版本）**：建课流程完成闭环升级，并在真实课程（化学生物学）建课反馈后定型——**档案对齐 → 现有水平评估与报告确认 → 建课深度访谈与期望确认单 → 建课 → 样章确认 → 正式文稿**。本版本新增三道用户确认门（《现有水平评估报告》、`COURSE_BRIEF` 期望与目的确认单、每门课样章）、个人档案回写机制与水平评估/深度访谈分工，完整记录以下 5 项改动。
- **现有水平评估报告与用户确认/修改/补充**：明确水平评估基于有限抽样、单次表现与特定条件，必然片面且有局限性（结论仅 `provisional` 暂定基线）；评估后必须按 `templates/course/BASELINE_ASSESSMENT_REPORT.md` 生成 `02_Courses/<course>/Assessments/BASELINE_ASSESSMENT_REPORT.md`（局限性声明、自述 vs 实测、分项暂定结果、已具备/生疏/缺口、建议起点与课程调整草案、待用户确认修改补充项），交用户**确认/修改/补充**，必要时补 1–3 个探针或重评；用户确认前不得作为最终基线进入建课/文稿。`COURSE_INFO.baseline_status` 改为 `pending | in_review | confirmed | declined` 并新增 `baseline_confirmed` 日期；原始题干/作答/评分仍保存在 `Assessments/DIAGNOSTIC_TEST.md`，报告汇总确认后的最终基线；确认后回写 `PROFILE.md`/`VALIDATION_REPORT.md` 并同步 `COURSE_BRIEF`/`LEARNING_PLAN`/`SYLLABUS`。新增 `templates/course/BASELINE_ASSESSMENT_REPORT.md`；`references/diagnosis.md` §2.1/§6/§7/§8、`workflows/course-setup.md` 步骤 0.1/0.5/输出/退出标准/失败处理、`SKILL.md` 硬规则 22 与路由、`references/course-brief.md`、`references/quality-gates.md` §13、`references/data-model.md`、`references/architecture.md`、`templates/course/{COURSE_INFO,COURSE_BRIEF,DIAGNOSTIC_TEST,LEARNING_PLAN}.md`、`workflows/{learning-session,sample-chapter,textbook-survey}.md`、`README.md` 同步。
- **明确水平评估与建课深度访谈的联系与区别**：新增 `references/diagnosis.md` §2.2 对照表——水平评估回答“现在在哪里”（证据型、抽样/单次/有局限、报告需确认，用于定起点/补前置/调范围深度）；深度访谈回答“想去哪/怎么学/要什么读感”（期望型、不对应现有能力、确认单需确认，用于定目标/范围/产出/阅读风格/约束）；二者顺序衔接（0.1→0.4→0.5）、互相校准、共同驱动课程设计与样章，互不替代；访谈 C 维度引用已确认评估报告不重复问；`references/course-brief.md` 原则 12、`references/interview.md` §8 同步。
- **现有水平评估先对齐个人档案并回写档案**：建课前现有水平评估的“自述盘点”必须先读取并复用个人档案（`00_Learner/PROFILE.md` 教育背景/已学课程/学科基础表/关键陈述 CL-*、`VALIDATION_REPORT.md`、`PREFERENCES.md`、`KNOWLEDGE_OVERVIEW.md`、`01_Knowledge/INDEX.md` 相关节点）：对话中先复述档案已有相关基础、**不重复提问**；只确认档案未提及或不确定的相关课程与水平（如已记录化学/有机基础但未记录生物/生化）、担心点及未记录的文献/实验经历。询问后把新确认的课程/学科基础、水平与经历回写 `PROFILE.md`（教育背景/学科基础表/新增 CL-ID）与 `VALIDATION_REPORT.md`（推断/待验证/用户纠正/诊断记录）并追加 `update.log.md`，不得只留在 `DIAGNOSTIC_TEST.md`；档案与回答冲突以用户为准并记录纠正。`references/diagnosis.md` §2.1/§6/§8、`workflows/course-setup.md` 步骤 0.1 与退出标准、`SKILL.md` 硬规则 22、`references/course-brief.md`、`references/quality-gates.md` §13、`references/data-model.md`、`templates/course/{DIAGNOSTIC_TEST,COURSE_BRIEF}.md`、`README.md` 同步。
- **建课前现有水平评估（硬门，紧接学习目的确认之后）**：确认课程名/学科与学习目的后、构建任何课程文件（`SYLLABUS` / `LEARNING_PLAN` / `OUTLINE` / 知识节点）或生成任何文稿前，必须先完成现有水平评估：自述盘点（仅作线索，不算证据）+ 闭卷诊断题作答（5–10 题，覆盖 2–4 个关键前置与 1–2 个入口核心概念，解释题+应用题为主，15–25 分钟可拆 2 轮）+ 评分归因；结果落盘 `02_Courses/<course>/Assessments/DIAGNOSTIC_TEST.md`（含基线结论与课程设计调整），并把已具备（可跳过/压缩）、前置缺口（补学/基础地图）、建议起点、范围/深度/会话调整写入 `COURSE_BRIEF.md`、`LEARNING_PLAN.md`、`SYLLABUS.md`；有证据才更新节点 mastery（单次诊断仅 `provisional`）。不得先生成教材再补诊断；用户拒绝时先精简为 5 题核心探针，仍拒绝须记录 `declined` 与保守假设。`references/diagnosis.md`（新增 §2.1 与建课门）、`workflows/course-setup.md`（新增步骤 0.1，原 0.1–0.4 顺延为 0.2–0.5，步骤 4–6 改为基于评估结果）、`SKILL.md` 硬规则 22 与路由、`references/course-brief.md`、`references/quality-gates.md` §13、`references/data-model.md`、`references/architecture.md`、`templates/course/{COURSE_INFO,COURSE_BRIEF,DIAGNOSTIC_TEST,LEARNING_PLAN}.md`、`README.md` 同步。
- **建课需求深度访谈与期望确认单（硬门）**：新增 `references/course-brief.md` 与 `templates/course/COURSE_BRIEF.md`。建课不得只问 3–4 个选项题就进入构建/生成；必须覆盖 7 个维度（课程定位与动机、范围与深度、现有基础与起点、时间预算与节奏、产出物与使用场景、阅读风格与体例偏好、硬约束与个性化）、累计不少于 12 题、开放题不少于 5 题；开放题优先、选项题仅作收敛（平台结构化选项工具 1–4 题/2–4 选项的容量不得截断访谈）。访谈后生成 `COURSE_BRIEF.md`（用户对课程目的、范围、深度、时间、产出与阅读风格的期望及推断/待确认项），交用户确认/修改，`status: confirmed` 后才可构建课程文件与文稿。`workflows/course-setup.md`（0.4 访谈、0.5 确认单、步骤 1 核对确认单）、`SKILL.md` 硬规则 20 与路由、`references/interview.md` §8、`references/quality-gates.md` §13、`references/data-model.md`、`README.md` 同步。
- **样章前置门（每门课必做，硬门）**：新增 `workflows/sample-chapter.md` 与 `templates/course/SAMPLE_REVIEW.md`。每门课正式生成任何文稿（教材/考点梳理/自测题/答案与解析/阅读包/合订本）前，必须先产出样章三件套：① 样章大纲（每章简介 + 章节间联系 + 课程主线）② 中间 1–2 章试读本（按教材体例的完整正文，非提纲）③ 总结稿（章末一页总结 + 课程主线总结示范）；交用户阅读并按维度收集反馈，不满意就按反馈迭代新版本，反复至用户明确确认；确认前不得生成正式全量文稿，每门课单独确认不沿用其他课程。样章与正式文稿共用 `vN/` 版本序列且不覆盖旧版（用途 `样章大纲` / `试读本` / `总结稿`，MANIFEST 标 `样章（待确认/已确认）`）；`COURSE_INFO` 增加 `brief_status` / `sample_status` / `sample_version` / `sample_confirmed`。`SKILL.md` 硬规则 21 与路由、`workflows/course-setup.md` 步骤 7–9、`workflows/learning-session.md` 生成物前置门、`references/teaching.md` §12、`references/data-model.md`、`references/architecture.md`、`references/quality-gates.md` §13、`templates/course/COURSE_INFO.md`、`templates/workspace/MANIFEST.md`、`README.md` 同步。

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
