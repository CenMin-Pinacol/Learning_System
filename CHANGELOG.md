# Changelog

## 1.1.1 — 2026-12-27

- **核心教学协议与输出能力分离（工作流不变）**：新增 `capabilities/`（`README.md` 能力契约与加载规则 + `textbook`、`html-reader`、`sample-review`、`reference-guide`、`figures-formulas`、`exercises`）；将教材体例、深度教材基线、HTML 双栏阅读页/Index/合订本、样章规范、文献导读、插图公式、习题规则从核心 `SKILL.md`、`teaching.md`、`quality-gates.md` 中迁入对应能力文档；`references/teaching.md` 只保留核心教学互动协议（§2.1 全局提问规则与动态范围、§3 可选讲解单元、§4–§10 模式/复习/错误/来源/收尾）与能力索引。既有工作流步骤、顺序、门禁、状态字段全部不改。
- **保留化学生物学现有能力**：将原深度教材基线、实验技术 8 项、ChemDraw/原图优先、每章核心综述、7 问自查等完整规范保留为 `capabilities/textbook/presets/chem-bio-deep.md` 示例配置（不自动套用其他课程）；`templates/materials/BOOK_PAGE.html`、`INDEX.html`、`reader.css`、`reader.js` 未改动；每个 HTML 内容页仍强制左右双侧边栏（左滚动目录+右笔记区），`HTML/index.html` 为必需入口且版式可由用户自定义。
- **去单科化与课程级可选配置**：`diagnosis.md`/`workflows/course-setup.md`/`assessment.md`/`workflows/chapter-review.md`/`interview.md` 的单科示例与“文献/实验经历”措辞改为学科中立（不改评估/诊断规则）；修复 `assessment.md` 中 `Assessments/DIAGNOSTIC.md` → `DIAGNOSTIC_TEST.md`；`COURSE_BRIEF.md` 增加可选“插图规则/输出规则/内容体例约定”条目；`SAMPLE_REVIEW.md` 允许按课程增补维度；`data-model.md` 说明 `mastery.dimensions`、证据类型可按目标自定义，映射支持定理/篇章等非页码定位。
- **质量门与文档同步**：`quality-gates.md` §13 的书籍/双栏检查改为引用各能力检查清单（核心质量门不变）；`SKILL.md` 规则 16/17/19/23、`README.md`、`INSTALL.md`、`references/{architecture,data-model,diagnosis,assessment,interview,teaching,quality-gates,source-intake}.md`、`workflows/{chapter-review,course-setup,learning-session,sample-chapter}.md`、`templates/course/{COURSE_BRIEF,SAMPLE_REVIEW,TEACHING_MATERIAL}.md`、`templates/workspace/MANIFEST.md` 与 `examples/minimal-workspace` 引用同步。
- **验证**：工作流标题/步骤/门禁 diff 检查无逻辑变更；本地 Markdown 链接 0 断链；模板/示例 frontmatter YAML 正常；按 6 类场景（快速概念理解、数学课程、文学阅读、编程项目、化学生物学深度教材、纯阅读辅助/知识管理）核查能力路由与输出契约通过；最小示例与旧工作区兼容。


## 1.1.0 — 2026-12-26

- **1.1.0 里程碑（书籍格式升级 + 一致性整理）**：阅读页升级为双栏模板（`BOOK_PAGE.html` + `reader.js`，左固定目录 + 右笔记批注栏）；章末新增“本章略去内容与深入阅读”；正文顺序、插图规范与深度教材写作基线固化；修复文档状态/时点矛盾并收敛重复规范到单一事实来源；最小示例补齐新流程文件与 v1 样章。未改变既有工作流步骤顺序与门禁逻辑。
- **文档一致性与去重整理（不改工作流）**：修复矛盾——`COURSE_INFO` 中 `SAMPLE_REVIEW` 状态去掉不存在的 `pending`；样章书面豁免统一为 `SAMPLE_REVIEW.status: waived` + `COURSE_INFO.sample_status: waived`（版本/日期留空）；`data-model` 公共状态补 `paused`；补充 `baseline_status: in_review` / `sample_status: in_review` 的状态切换；评估结论改为在 0.5 / 步骤 5 生成 `COURSE_BRIEF`、`LEARNING_PLAN`、`SYLLABUS` 时写入（不再在 0.1 提前要求创建）；`sample-chapter` 前置去掉与硬门冲突的宽松分支；模板注释与 README 设计原则同步“本章略去内容与深入阅读”。去重——教材体例/双栏 HTML 规范收敛到 `teaching.md` §11，评估/访谈协议收敛到 `diagnosis.md` / `course-brief.md`；`SKILL.md` 规则 15–17/21/23、`workflows/{course-setup,sample-chapter,learning-session}.md`、`references/{quality-gates,data-model,architecture,interview}.md`、`README.md`、模板注释改为摘要 + 引用；`examples/minimal-workspace` 补齐 `COURSE_BRIEF.md`、`Assessments/{DIAGNOSTIC_TEST,BASELINE_ASSESSMENT_REPORT}.md`、`SAMPLE_REVIEW.md`、`v1` 样章三件套及 `COURSE_INFO` / `LEARNING_PLAN` / `MANIFEST` / README 示例。工作流步骤顺序、门禁逻辑与模板功能未变。
- **章末新增「本章略去内容与深入阅读」**：位于章末复习的“概念清单”之后、“思考题/自测题”之前，列 3–5 条本章有意略去/压缩的教材内容，并给出原教材卷册、章节、小节与印刷页/PDF 页及深入阅读的时机；只给索引与阅读提示，不重复展开、不编造页码。`references/teaching.md` §11.1/§12、`SKILL.md` 规则 16、`templates/course/TEACHING_MATERIAL.md`、`references/quality-gates.md` §13、`workflows/{learning-session,sample-chapter}.md`、`README.md` 同步（2026-12-26，v5 起生效）。
- **书籍格式升级：每本书的 HTML 内容页强制双栏（左侧固定目录 + 右侧笔记批注）**：新增 `templates/materials/BOOK_PAGE.html`、`templates/materials/reader.js`，重写 `templates/materials/reader.css`，更新 `templates/materials/INDEX.html`（默认蓝色主题）。每个 HTML 内容页（教材 / 试读本 / 考点梳理 / 自测题 / 答案与解析）必须用 `BOOK_PAGE.html` 生成：左 `#toc-sidebar`（`reader.js` 从正文 `h2/h3` 自动生成固定目录、随滚动高亮、H2 加粗大字 / H3 细字缩进）；中 `#article` 正文只读（`contenteditable="false"`、`aria-readonly="true"`、`spellcheck="false"`，拦截 `beforeinput/paste/drop`）；右 `#notes-sidebar`（5 色高亮黄/蓝/绿/粉/紫、同一高亮下可多次追加带时间批注、仅添加页面普通笔记、跨 `- ` 列表项/跨段按文本节点分段高亮、刷新后等 MathJax 排版完成重试恢复、删除高亮只解包文本节点并 normalize 不多行、`localStorage` 按页保存、导出 Markdown、窄屏抽屉、打印隐藏）。与 `index.html` 共用同目录 `reader.css`、`reader.js`；入口 `index.html` 用 `INDEX.html`，本身不需要侧边栏。交付前必须按 `references/teaching.md` §11.4 用无头浏览器做交互回归，缺任一侧栏或回归失败不得交付（样章同样适用）。`SKILL.md` 新增硬规则 23、更新规则 16/17；`workflows/{learning-session,sample-chapter}.md`、`references/{teaching,quality-gates,data-model,architecture}.md`、`templates/course/TEACHING_MATERIAL.md`、`examples/minimal-workspace`、`README.md` 同步。
- **正文体例与顺序改版**：固定为 **目录（超链接锚点）→ 参考书目与文献导读 → 知识概览（含思维导图）→ 主体 → 章末复习**。参考书目与文献导读必须在知识概览之前：教材/版本/章节页码 + 每章/每部分 1–2 篇经核验核心综述（完整引用/DOI、推荐理由、重点阅读部分与图表、阅读提示与边界；只给导读与原文索引，不转载全文）。知识概览须含思维导图 `图 <章>.0`。章末复习含本章小结/Review、术语表（中英+缩写、可超链接）、概念清单、思考题、自测与解析；**思考题/习题/自测题答案强制用 `<details class="answer">` 折叠**（默认收起，Markdown 源稿保留，HTML 转换须保证内部 Markdown 正常解析）。章标题与一、二级节标题只用简洁凝练的短语/词，问句/陈述句仅可作三级以下小标题或引导语。
- **插图规范更新**：图号 `图 <章>.<序号>`，章首思维导图/框架图 `图 <章>.0`（如 图 8.0），全课程/全册总览图 `图 0.x`；**教材原图优先摘录**（图注以新图号开头 + 原书图号、卷册、印刷页/PDF 页与版权说明），其次 AI 绘制示意图（标注“AI 绘制示意”），结构式/反应式必要时用 ChemDraw 或等价工具精准绘制并核对、注明工具。
- **深度教材写作基线**：`references/teaching.md` §11.2 新增研究导向/深度优先课程基线——解释优先于罗列、完整推导/机制、连续叙述且表格辅助、实验技术 8 项（背景/原理/流程/测量量/信号→参数/分析拟合/误差与对照/能回答与不能回答）、每个主要模块实质案例（区分真实文献结果与教学假设数据）、每章 1–2 篇核验综述、三层分离、篇幅按知识复杂度、生成后 7 问自查（正文只会是复习提纲则不得通过）。样章流程要求深度/科研课程执行该基线与 7 问自查。
- **样章与工作流更新**：三份样章（样章大纲 / 试读本 / 总结稿）在同版本 `HTML/` 下各生成一个 `BOOK_PAGE` 双栏内容页并以 `INDEX.html` 作入口，退出标准增加三个样章页均带双侧边栏且 §11.4 交互回归通过；`workflows/learning-session.md` 生成物步骤、失败处理与 `references/quality-gates.md` §13 新增「书籍版式与双栏阅读页」检查清单；`references/data-model.md` §7.1、`references/architecture.md`、`templates/course/TEACHING_MATERIAL.md`、最小示例与 `README.md` 同步。
- **可选合订本说明**：保留单文件自包含全课程合订本（`bundle.css`），明确合订本为可选导出、不替代分章双栏内容页；正文顺序与折叠答案同 §11.1。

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
