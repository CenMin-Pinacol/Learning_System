# 数据模型 v1

所有文件是 UTF-8 Markdown；元数据放 YAML frontmatter。字段名、ID、目录名用 ASCII；正文可用用户语言。

## 1. 公共 frontmatter

```yaml
---
schema_version: 1
id: SES-20261211-01
type: session
created: 2026-12-11
updated: 2026-12-11
status: draft
skill_version: 0.1.0
sources: []
---
```

- `type` 取值：`learner_profile`、`objectives`、`preferences`、`knowledge_overview`、`validation_report`、`knowledge_node`、`course`、`chapter`、`session`、`assessment`、`review`、`index`、`study_guide`、`generated_material`。
- `status`：`draft`、`active`、`paused`、`complete`、`superseded`、`archived`（`paused` 用于课程暂停）。
- `sources`：来源 ID（`TB-001` 等）或相对路径；没有来源时写 `[]`，不要省略。
- 日期用 ISO 8601；需要时间时带时区，如 `2026-12-11T20:15+08:00`。
- `schema_version` 是数据格式；`skill_version` 是生成它的 skill 版本。

## 2. Learner 文件

### 2.1 `PROFILE.md`

```yaml
---
schema_version: 1
id: LEARNER-001
type: learner_profile
created: 2026-12-11
updated: 2026-12-11
status: active
skill_version: 0.1.0
sources: []
initialization_status: not_started   # not_started | in_progress | partial | complete
initialization_updated: 2026-12-11
---
```

正文建议：

```markdown
## 基本信息
## 教育背景
## 学科基础
## 科研/实践经历
## 当前学习任务
## 关键陈述（主张表）
## Agent 备注
```

主张表：

| ID | 陈述 | 状态 | 置信度 | 依据 | 证据 | 最后核对 |
|---|---|---|---|---|---|---|
| CL-001 | 学过单变量微积分 | explicit | high | 2026-12-11 访谈 | — | 2026-12-11 |
| CL-002 | 能独立完成分部积分 | inferred | low | 由 CL-001 推断 | 待诊断 | 2026-12-11 |
| CL-003 | 能解释极限的 ε-δ 定义 | verified | medium | 诊断题 D-03 | EV-20261211-03 | 2026-12-11 |

状态规则：

- `explicit`：用户明确说过；不等于掌握。
- `inferred`：Agent 推断；必须可纠正，不得静默升级。
- `verified`：经诊断/评估；必须链接证据 ID。
- `disputed`：用户不同意；暂停据此做教学决策。

### 2.2 `OBJECTIVES.md`

```yaml
---
schema_version: 1
id: OBJ-LIST-001
type: objectives
created: 2026-12-11
updated: 2026-12-11
status: active
skill_version: 0.1.0
sources: []
---
```

正文表格：

| ID | 目标 | 类型 | 优先级 | 成功标准 | 状态 | 目标日期 |
|---|---|---|---|---|---|---|
| OBJ-001 | 能独立分析有机反应机理 | long_term | high | 能对新反应写出合理机理并说明依据 | active | 2027-06 |

`类型`：`long_term` / `current` / `course`。目标应可观察；不要写“学好化学”这类不可验证目标。

### 2.3 `PREFERENCES.md`

```yaml
---
schema_version: 1
id: PREF-001
type: preferences
created: 2026-12-11
updated: 2026-12-11
status: active
skill_version: 0.1.0
sources: []
---
```

正文表格：

| 维度 | 偏好 | 状态 | 置信度 | 依据 |
|---|---|---|---|---|
| 讲解顺序 | 先整体框架，再进入细节 | explicit | high | 访谈 |
| 证明风格 | 偏好直观解释 + 关键推导 | inferred | medium | 观察 |
| 不喜欢 | 一次性给大段结论 | explicit | high | 访谈 |

### 2.4 `KNOWLEDGE_OVERVIEW.md`

跨学科总览，不是节点正文的副本。

```markdown
| 学科 | 节点数 | Level 0–1 | Level 2 | Level 3–4 | 待复验 | 备注 |
|---|---|---|---|---|---|---|
| CHEM | 12 | 5 | 4 | 3 | 2 | 有机进展较快 |
```

### 2.5 `VALIDATION_REPORT.md`

```markdown
## Agent 的推断
| ID | 推断 | 依据 | 置信度 | 用户确认？ |
|---|---|---|---|---|

## 用户已纠正
| 原推断 | 用户纠正 | 处理 | 日期 |
|---|---|---|---|

## 未回答/不确定
| 问题 | 当前处理 |
|---|---|

## 待验证假设
| 假设 | 验证方式 | 状态 |
|---|---|---|

## 确认记录
| 日期 | 用户确认内容 | 版本 |
|---|---|---|
```

## 3. Knowledge 节点

路径：`01_Knowledge/<SUBJECT>/<NODE_ID>.md`。

```yaml
---
schema_version: 1
id: CHEM-ORG-NS-001
type: knowledge_node
name: 亲核取代反应
subject: CHEM
tags: [organic-chemistry, reaction-mechanism]
prerequisites: [CHEM-ORG-001]
related: [CHEM-ORG-002]
courses: [COURSE-CHEM-2026-01]
sources:
  - source_id: TB-001
    kind: textbook
    locator: "第5章 5.2节；印刷页 123-130；PDF 页 140-147"
    locator_confidence: high
mastery:
  level: 2
  label: Understanding
  confidence: medium
  last_verified: 2026-12-11
  stale_after: 2027-03-11
  disputed: false
  dimensions:
    concept: 3
    explanation: 2
    derivation: 3
    problem_solving: 3
    transfer: 1
  evidence:
    - evidence_id: EV-20261211-01
      type: explanation
      result: pass
      conditions: closed-book
      session_id: SES-20261211-01
      date: 2026-12-11
      note: "能解释核心概念差异；关键步骤仍需提示"
misconceptions: []
created: 2026-12-11
updated: 2026-12-11
---
```

正文固定小节：

```markdown
## 核心概念
## 前置知识
## 与相邻节点的关系
## 来源与定位
## 教学笔记
## 待解决问题
```

### 3.1 掌握度等级

| Level | 名称 | 可观察证据 | 可支撑的最高证据类型 |
|---|---|---|---|
| 0 | Unfamiliar 未接触 | 无法回答/未接触 | 无 |
| 1 | Awareness 初步认知 | 能认出术语、在提示下说出定义 | `self_report` / `recognition` |
| 2 | Understanding 基本理解 | 能用自己的话解释、说明为什么、连接前置 | `explanation` |
| 3 | Proficiency 熟练掌握 | 能独立解决未见过的常规问题、完成关键推导 | `derivation` / `problem`（≥2 条独立证据） |
| 4 | Transfer 迁移应用 | 能迁移到新情境/其他学科、批判或生成例子 | `transfer` / `project`（≥2 条独立证据） |

规则：

- 自我描述最多支撑 Level 1。
- Level 3/4 需要至少 2 条独立证据，且不在同一次会话连续取得。
- 单次优秀表现只标 `provisional`；可作为证据，但不单独升级。
- `stale_after` 到期只标记“需复验”，不自动降级；降级需要新的失败证据。
- 用户争议时 `disputed: true`，冻结自动更新。
- `dimensions` 可选；有则必须列出维度差距，不用一个总分掩盖短板。维度键仅为示例（如 concept/explanation/derivation/problem_solving/transfer），可按课程学习目标自定义（如 analysis/argumentation/close_reading/proof/design 等），不强制统一模板。

### 3.2 证据类型

| 类型 | 含义 | 典型场景 |
|---|---|---|
| `self_report` | 用户自述 | “我学过” |
| `recognition` | 认出/匹配 | 选择题、术语配对 |
| `explanation` | 用自己的话解释 | 复述原理、说明为什么 |
| `derivation` | 完成推导 | 数学/机制推导 |
| `problem` | 独立解题 | 未见过的常规题 |
| `transfer` | 迁移到新情境 | 新领域应用、反例 |
| `project` | 综合项目 | 小项目、作品 |

> 上表为内置常用证据类型示例；可按学习目标扩展自定义 `type` 字符串（保留 `evidence_id`/`result`/`conditions`/`session_id` 等结构即可），不强制预先枚举所有学科类型。

`conditions`：`closed-book`、`open-book`、`hints`、`timed`、`untimed`；可组合，如 `closed-book, timed`。

## 4. Course

每门课开始前必须由用户确认 `learning_purpose`（应试/科研/兴趣/项目/工作）与范围；不得从其他课程或长期目标推断。应试课还要记录 `exam_scope` 与 `exam_format`。

课程目录与人类可读文件标题统一为 `<NN>-<课程名>-<YYYY-MM-DD>`（开始日期）；`id` 是稳定技术键，目录重命名时不改 `id`；`file_title` 记录人类可读标题。

课程级与章节级辅助文件统一用 `type: course` 或 `type: chapter`，并用 `component` 区分：`info`、`brief`、`baseline_report`、`sample_review`、`objectives`、`syllabus`、`plan`、`source_map`、`outline`、`teaching_material`、`questions`、`exercises`、`review`、`diagnostic`、`final`。这样 `type` 保持有限枚举，组件仍可机器识别。

建课前必须按 `references/course-brief.md` 完成需求访谈并生成经用户确认的 `COURSE_BRIEF.md`；**确认学习目的之后、构建课程文件之前必须完成现有水平评估并生成《现有水平评估报告》交用户确认/修改/补充**（`references/diagnosis.md` §2.1；原始记录 `02_Courses/<course>/Assessments/DIAGNOSTIC_TEST.md`，报告 `02_Courses/<course>/Assessments/BASELINE_ASSESSMENT_REPORT.md`）；正式生成文稿前必须完成本课程样章确认（`workflows/sample-chapter.md`，记录在 `SAMPLE_REVIEW.md`）。

### 4.1 `COURSE_INFO.md`

```yaml
---
schema_version: 1
id: COURSE-CHEM-2026-01
type: course
title: 有机化学（示例）
course_no: "01"
course_name: "有机化学"
start_date: 2026-12-11
file_title: "01-有机化学-2026-12-11"
subject: CHEM
status: active
brief_status: confirmed       # draft | confirmed（COURSE_BRIEF 确认状态）
baseline_status: confirmed    # pending | in_review | confirmed | declined（水平评估与报告确认）
baseline_confirmed: 2026-12-12  # 用户确认/修改/补充评估报告的日期
sample_status: confirmed      # pending | in_review | confirmed | waived
sample_version: "v1"          # 已确认样章版本，如 v1
sample_confirmed: 2026-12-12  # 已确认样章日期 YYYY-MM-DD
learning_purpose: "exam"        # exam | research | interest | project | work
exam_scope: [CH-05, CH-06, CH-07, CH-08]
exam_format: "闭卷；机理题+计算题+简答"
created: 2026-12-11
updated: 2026-12-11
source_ids: [TB-001, TB-002, NT-001]
primary_source: TB-001
target: "掌握有机反应机理的基础分析框架"
---
```

### 4.1.1 `COURSE_BRIEF.md`

`component: brief`；模板 `templates/course/COURSE_BRIEF.md`。建课访谈的期望与目的确认单；用户确认/修改前不得构建课程文件或生成文稿。

```yaml
---
schema_version: 1
id: COURSE-CHEM-2026-01-BRIEF
type: course
component: brief
course: COURSE-CHEM-2026-01
title: "有机化学 课程期望与目的确认单"
status: confirmed          # draft | confirmed
created: 2026-12-11
updated: 2026-12-11
confirmed: 2026-12-11      # 用户确认日期；未确认留空
skill_version: 0.1.0
sources: []
---
```

正文至少包含：课程身份、学习目的与动机、范围与深度、基础与起点（含 0.1 现有水平评估结论与课程调整）、时间与节奏、产出物与阅读偏好、硬约束与个性化、推断与待确认项、用户确认与修改记录。需求访谈维度、题量与问题库见 `references/course-brief.md`。

### 4.1.2 `Assessments/DIAGNOSTIC_TEST.md`

建课前现有水平评估的**原始记录**；`kind: diagnostic`，模板 `templates/course/DIAGNOSTIC_TEST.md`。必须在确认学习目的之后、生成课程文件与文稿之前完成，包含档案对照、题目、用户作答、评分、条件、证据与初步结论；`COURSE_INFO.baseline_status` 与报告一致（`pending` / `in_review` / `confirmed` / `declined`）。不得在教材生成后再补做。自述盘点须先对照 `PROFILE.md` / `VALIDATION_REPORT.md` / `PREFERENCES.md` / `KNOWLEDGE_OVERVIEW.md` 与相关节点，只确认档案未提及或不确定的相关课程与水平，不重复询问已记录内容。原始记录不等于最终基线——最终基线以用户确认/修改/补充后的 `BASELINE_ASSESSMENT_REPORT.md` 为准。

### 4.1.3 `Assessments/BASELINE_ASSESSMENT_REPORT.md`

`component: baseline_report`，模板 `templates/course/BASELINE_ASSESSMENT_REPORT.md`。由 `DIAGNOSTIC_TEST.md` 的作答/评分汇总形成，供用户**确认、修改与补充**；必须包含：评估概况、局限性与不确定性（抽样有限、单次表现、自评偏差、条件影响；结论仅 `provisional`）、自述 vs 实测、分项暂定结果、已具备/生疏/缺口/未评估、建议起点与课程调整草案、用户确认/修改/补充记录、确认后的最终基线。

```yaml
---
schema_version: 1
id: COURSE-CHEM-2026-01-BASELINE
type: course
component: baseline_report
course: COURSE-CHEM-2026-01
title: "现有水平评估报告"
status: confirmed          # draft | confirmed | declined
created: 2026-12-11
updated: 2026-12-12
confirmed: 2026-12-12     # 用户确认/修改/补充日期
skill_version: 0.1.0
sources: []
---
```

规则：报告 `status: confirmed`（或 `declined` 含保守假设）前，不得作为最终基线用于建课或生成文稿；确认后同步 `COURSE_BRIEF.md`、`LEARNING_PLAN.md`、`SYLLABUS.md`，并把用户补充/纠正回写 `PROFILE.md`（教育背景/学科基础表/关键陈述 CL-*）与 `VALIDATION_REPORT.md`（推断/纠正/诊断记录）并记日志。

### 4.1.4 `SAMPLE_REVIEW.md`

`component: sample_review`；模板 `templates/course/SAMPLE_REVIEW.md`。记录每门课样章版本、用户反馈与最终确认的体例要点；`COURSE_INFO.sample_status` / `sample_version` / `sample_confirmed` 与之一致。

```yaml
---
schema_version: 1
id: COURSE-CHEM-2026-01-SAMPLE
type: course
component: sample_review
course: COURSE-CHEM-2026-01
status: confirmed          # in_review | confirmed | waived
confirmed_version: v1      # 已确认样章版本；waived 留空
confirmed: 2026-12-12
created: 2026-12-12
updated: 2026-12-12
skill_version: 0.1.0
sources: []
---
```

正文：选章与理由、版本记录（版本 / 日期 / 文件 / 用户反馈 / 修改要点 / 结论）、最终确认的体例要点、用户确认（日期 / 原话要点 / 是否豁免）、未解决项。

状态规则：`in_review` 审核中；`confirmed` 已确认（填写 `confirmed_version` 与 `confirmed`）；`waived` 用户书面豁免（版本与确认日期留空，在“用户确认”记录授权原话与日期）。`COURSE_INFO.sample_status` 与之一致（样章开始前为 `pending`，开始后 `in_review`，结束 `confirmed` 或 `waived`）。

### 4.2 `SYLLABUS.md`

| 课程章节 | 标题 | 教材来源 | 目标 | 前置节点 | 预计会话 | 状态 |
|---|---|---|---|---|---|---|
| CH-01 | 结构与成键 | TB-001 ch.1 | 能解释杂化与键角 | CHEM-ORG-BOND-001 | 2 | draft |

### 4.3 `Sources/TEXTBOOK_MAP.md`

| 来源 ID | 教材/版本 | 章节 | 印刷页 | PDF 页 | 对应课程章节 | 定位置信度 |
|---|---|---|---|---|---|---|
| TB-001 | 示例教材 第X版 | 5.2 | 123-130 | 140-147 | CH-03 | high |

规则：

- 印刷页与 PDF 页分开；不知道写 `unknown`。
- 非页码材料可在“章节/定位”中写小节、定理/定义/例题编号、篇章/行号、版本/译者、DOI/URL 等定位；不强制只以页码定位。
- 两本教材指定 primary/secondary；冲突在 `SYLLABUS.md` 标注。
- 不把 AI 生成解释标成原文。
- 多本候选教材的选书速览对比可记录在 `Sources/TEXTBOOK_SURVEY.md`（可选；`component: source_map`，模板 `templates/course/TEXTBOOK_SURVEY.md`）。

### 4.4 章节文件

`02_Courses/<course>/Chapters/CH-NN/`：

- `OUTLINE.md`：本章结构、目标、前置节点、来源定位。
- `TEACHING_MATERIAL.md`：课程专属讲解、例子、推导；引用节点 ID，不复制节点全文。
- `QUESTIONS.md`：检查理解的问题/苏格拉底问题。
- `EXERCISES.md`：练习题/项目。
- `REVIEW.md`：本章复习要点、评估摘要、待复验项。

## 5. History

### 5.1 Session

```yaml
---
schema_version: 1
id: SES-20261211-01
type: session
course: COURSE-CHEM-2026-01
chapter: CH-03
date: 2026-12-11
mode: adaptive
duration_min: 45
topics: [CHEM-ORG-NS-001]
objectives: [OBJ-003]
evidence: [EV-20261211-01]
status: complete
---
```

正文：本次目标、讨论内容、新理解、未解决问题、用户反馈、证据、后续建议。

### 5.2 Assessment

```yaml
---
schema_version: 1
id: ASM-20261211-01
type: assessment
course: COURSE-CHEM-2026-01
chapter: CH-03
kind: chapter
conditions: closed-book
result: partial                # pending | pass | partial | fail | declined
evidence: [EV-20261211-02]
---
```

正文：蓝图（目标→题目→证据类型）、题目与作答、评分 rubric、错误类型、误解、掌握度建议变更。

### 5.3 Review

```yaml
---
schema_version: 1
id: REV-20261211-01
type: review
scope: chapter
course: COURSE-CHEM-2026-01
chapter: CH-03
period: 2026-12-11
---
```

正文：覆盖度、掌握度分布、证据缺口、待复验节点、下一步。

说明：`REV-YYYYMMDD-NN`（`type: review`，存放在 `03_Learning_History/Reviews/`）是时间线上的复习快照（可选）；章节常驻复习要点文件 `02_Courses/<course>/Chapters/CH-NN/REVIEW.md` 属于课程组件（`type: chapter`、`component: review`，ID `<COURSE-ID>-CH-NN-REV`）。两者用途不同，不混用。

## 6. ID 约定

| 对象 | 格式 | 示例 |
|---|---|---|
| 学科 | 3–5 位大写字母 | `CHEM` |
| 知识节点 | `SUBJ-DOMAIN-TOPIC-NNN` | `CHEM-ORG-NS-001` |
| 课程 | `COURSE-SUBJ-YYYY-NN` | `COURSE-CHEM-2026-01` |
| 章节 | `CH-NN`（课程内） | `CH-03` |
| 会话 | `SES-YYYYMMDD-NN` | `SES-20261211-01` |
| 评估 | `ASM-YYYYMMDD-NN` | `ASM-20261211-01` |
| 复习 | `REV-YYYYMMDD-NN` | `REV-20261211-01` |
| 证据 | `EV-YYYYMMDD-NN` | `EV-20261211-01` |
| 来源 | `TB-NNN` / `CM-NNN` / `PP-NNN` / `NT-NNN` | `TB-001` |
| 目标 | `OBJ-NNN` | `OBJ-003` |
| 主张 | `CL-NNN` | `CL-002` |

规则：ID 一律 ASCII 大写；创建前查索引；同一 ID 不复用；显示名可用中文。

## 7. 日志

`05_System_Logs/update.log.md`：

| 时间 | 操作 | 目标 | 变更摘要 | 证据/依据 | Skill 版本 |
|---|---|---|---|---|---|
| 2026-12-11T20:15+08:00 | mastery.update | CHEM-ORG-NS-001 | Level 1→2 | EV-20261211-01 | 0.1.0 |

- 只追加，不改历史行；更正用新行 + `correction`。
- 不写敏感全文；用文件/主张/证据 ID 引用。
- 覆盖用户可能手改过的档案前，先备份到 `05_System_Logs/backups/<timestamp>/`。

## 7.1 生成物归档

所有生成物统一放在：

```text
04_Generated_Materials/
├── MANIFEST.md
└── <NN>-<课程名>-<YYYY-MM-DD>/
    ├── v1/
    │   ├── ...（教材/试读本/自测题/答案与解析等）
    │   └── HTML/
    └── v2/
        ├── ...
        └── HTML/
```

- `<NN>-<课程名>-<YYYY-MM-DD>` 与课程目录/`file_title` 一致。
- `v1/`、`v2/` 为版本文件夹；每次实质修订新建版本，不覆盖旧版本。
- 文件统一命名：`<file_title>[_<章节|范围>]_<用途>_v<NN>.<ext>`（用途如 `教材`、`考点梳理`、`自测题`、`答案与解析`；样章用途为 `样章大纲`、`试读本`、`总结稿`）；HTML 阅读版放同版本 `HTML/`。
- **HTML 阅读包**：`index.html` 用统一版式（模板 `templates/materials/INDEX.html`，不需要侧边栏）；每个书籍内容页（教材/试读本/考点梳理/自测题/答案与解析）必须用 `templates/materials/BOOK_PAGE.html` 生成双侧边栏版，并与 `index.html` 共用同目录 `reader.css`、`reader.js`；图片放同版本 `assets/`。正文体例见 `capabilities/textbook/README.md`；双栏结构、Index 与交互回归见 `capabilities/html-reader/README.md`。
- **样章（正式文稿前置门）**：每门课正式生成文稿前，按 `workflows/sample-chapter.md` 在 `04_Generated_Materials/<课程>/<vNN>/` 产出样章三件套：`<file_title>_样章大纲_v<NN>.md`、`<file_title>_CH-xx_试读本_v<NN>.md`（中间 1–2 章，可按章分文件或 `_CH-xx-yy_` 合并）、`<file_title>_总结稿_v<NN>.md`，并在同版本 `HTML/` 生成三份双栏样章内容页与 `index.html`。样章与正式文稿共用版本序列，每次迭代新建版本不覆盖；用户确认后正式文稿使用后续新版本。`MANIFEST.md` 备注标 `样章（待确认）` / `样章（已确认）`。
- 可选单文件导出：`<file_title>_全课程合订_v<NN>.html`（自包含合订本，见 `capabilities/html-reader/README.md`），不替代分章双栏内容页，同样登记 `MANIFEST.md`。
- 同一版本内按类型建子目录（如 `HTML/`、`assets/`），但不得把生成物直接放在 `04_Generated_Materials/` 根目录或课程目录。
- `04_Generated_Materials/MANIFEST.md` 统一登记路径、课程、版本、来源、生成日期、Skill 版本。
- 生成物引用课程/知识节点，不复制成第二份课程正文。

## 8. `config.yaml`

```yaml
schema_version: 1
language: zh-CN
timezone: Asia/Shanghai

learner:
  display_name: ""
  workspace_name: "My Learning Workspace"

source_libraries:
  textbooks: []
  course_materials: []
  papers: []
  notes: []

integrations:
  zotero:
    library_path: ""
    export_path: ""
    mode: "filesystem"
  obsidian:
    vault_path: ""
    active_vault: ""
    legacy_vault: ""
    mode: "filesystem"
  onedrive:
    path: ""

learning:
  default_mode: adaptive
  max_questions_per_interview: 12
  confirm_profile_updates: true
  confirm_mastery_updates: true
  record_sessions: true

assessment:
  require_evidence: true
  min_independent_evidence_for_proficiency: 2
  stale_after_days: 90

safety:
  source_libraries_read_only: true
  allow_web: false
```

源资料条目：

```yaml
textbooks:
  - id: TB-001
    label: "有机化学（第X版）"
    path: "D:/Library/organic-chemistry.pdf"
    kind: file          # file | folder
    format: pdf         # pdf | pptx | docx | md | mixed | unknown
course_materials:
  - id: CM-001
    label: "课程 PPT/讲义/作业"
    path: "D:/Course/Organic"
    kind: folder
    format: mixed
```

- 相对路径相对 `config.yaml` 所在目录。
- 空列表 = 未配置；不要用 `enabled: false`。
- 源资料只读；skill 不得创建/替换/移动/写入。
- 路径存在性/可读性在 bootstrap 与课程接入时检查；不存在就报告，不创建。
- `integrations` 是可选扩展：`zotero.library_path` / `obsidian.vault_path` 在 v1 只作为**只读文件系统根**使用，不调用 Zotero API、不解析 `zotero.sqlite`；`zotero.export_path` 可指向 BibTeX/CSV/JSON 导出。`obsidian.active_vault` / `legacy_vault` 是 `vault_path` 下的子目录名，用于区分当前主库与旧库。不要把这些路径写死进 skill。

## 9. 更新后的校验

- frontmatter 可解析；`schema_version`/`type` 存在。
- ID 唯一；引用存在。
- 没有把绝对路径写进节点/课程/会话（`config.yaml` 的源资料路径除外）。
- 没有把源资料全文粘进工作区。
- 掌握度变更都有证据 ID。
- 日志已追加。
