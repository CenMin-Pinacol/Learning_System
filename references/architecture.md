# 架构：两个产物与边界

## 1. 两个产物

**Skill 包**（本目录）：可复制、可发布、可迁移的通用能力。

- 只含协议、schema、工作流、可选能力模块（`capabilities/`）、模板、合成示例。
- 不含任何真实学习者档案、教材路径、会话记录。
- 对用户数据只读；不把工作区内容写回 skill 目录。

**User Learning Workspace**：每个学习者独立的个人数据空间。

- 含 `config.yaml`、`00_Learner/` … `05_System_Logs/`。
- 所有生成物默认写在这里。
- 源教材/论文/笔记通常在工作区外，只读。

## 2. 推荐拓扑

```text
Learning_Workspace/                 # 会话 cwd 应指向这里
├── AGENTS.md                       # 可选：提醒 Agent 加载 learning-system
├── CLAUDE.md                       # 可选：只读取 CLAUDE.md 的平台用薄入口（导入 AGENTS.md）
├── config.yaml
├── .agents/skills/learning-system/ # skill 安装副本或链接（其他平台位置见 INSTALL.md）
├── 00_Learner/
├── 01_Knowledge/
├── 02_Courses/
├── 03_Learning_History/
├── 04_Generated_Materials/
│   ├── MANIFEST.md
│   └── <NN>-<课程名>-<YYYY-MM-DD>/
│       ├── v1/
│       │   ├── ...（教材/试读本/自测题/答案与解析等 Markdown）
│       │   └── HTML/（index.html + 各双栏内容页 + reader.css/reader.js）
│       └── v2/
│           ├── ...
│           └── HTML/
└── 05_System_Logs/
```

Skill 的发现与加载由各 Agent 平台的 skill 机制决定；本包只依赖通用的 `SKILL.md` 约定（frontmatter 仅 `name` + `description`）。安装位置与平台对照见仓库根 `INSTALL.md`，常见位置例如：

- `<projectRoot>/.agents/skills/<name>/SKILL.md`（共享约定；DSH 等支持）
- `<projectRoot>/.claude/skills/<name>/SKILL.md`、`~/.claude/skills/<name>/SKILL.md`（Claude Code 约定）
- `<projectRoot>/.dsh/skills/<name>/SKILL.md`、`~/.dsh/skills/<name>/SKILL.md`（DSH）

通用注意事项：

- 从工作区根目录打开会话（部分平台还会以最近的 `.git` 祖先作为 projectRoot）；
- 不要把 skill 放在过深的子目录里，否则可能发现不了；
- **不要把学习工作区建在 skill 仓库内部**：skill 仓库的 `.git` 可能被识别为 projectRoot，工作区的 skill 目录与 `AGENTS.md` 不会被扫描。

## 3. 工作区目录职责

| 目录 | 回答的问题 | 不该放什么 |
|---|---|---|
| `00_Learner/` | 我是谁、目标、偏好、总览、验证记录 | 课程笔记、会话原文、教材摘录 |
| `01_Knowledge/` | 原子概念、前置、来源、掌握度/证据 | 整章教材、课程大纲、重复节点 |
| `02_Courses/` | 这门课怎么学、章节顺序、教材映射、章节材料 | 全局知识节点全文、历史会话 |
| `03_Learning_History/` | 某次会话/评估发生了什么、证据 | 被重写的旧记录、未授权的隐私全文 |
| `04_Generated_Materials/` | 按课程/版本归档的生成物 | 散落在根目录的单文件、未版本化的副本、第二份课程正文 |
| `05_System_Logs/` | 系统操作、变更审计、备份 | 学习内容、敏感全文 |

### 3.1 生成物归档规范

所有生成物（教材、自测题、答案与解析、HTML 阅读版、导出物）统一放在：

```text
04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/
```

- `<NN>-<课程名>-<YYYY-MM-DD>`：与课程目录/文件标题一致，例如 `01-高分子导论-2026-12-13`。
- `<vNN>`：版本文件夹，`v1`、`v2`……；每次实质修订新建版本，不覆盖旧版本。
- 文件命名：`<file_title>[_<章节|范围>]_<用途>_v<NN>`（用途：`教材` / `考点梳理` / `自测题` / `答案与解析`；样章用途：`样章大纲` / `试读本` / `总结稿`）；同一版本内按类型建子目录（`HTML/`、`assets/`）。
- 样章（正式文稿前置门）：每门课正式生成文稿前先产出样章（样章大纲 + 中间 1–2 章试读本 + 总结稿）及同版本双栏 HTML 样章页，与正式文稿共用 `vN/` 序列且不覆盖旧版；在 `MANIFEST.md` 备注 `样章（待确认）` / `样章（已确认）`；用户确认后才另起新版本生成正式全量文稿。
- `HTML/index.html` 采用统一阅读包版式（模板 `templates/materials/INDEX.html`）：课程名称 → 参考教材 → 知识图谱 → 最新文档 → 旧版本 → 学习目的 → 来源标记等杂物；主题色用 CSS 变量。
- **每本书的 HTML 内容页**（教材 / 试读本 / 考点梳理 / 自测题 / 答案与解析）必须用 `templates/materials/BOOK_PAGE.html` 生成双侧边栏版并共用 `reader.css`、`reader.js`；Index 用 `INDEX.html`；图片放同版本 `assets/`。正文体例见 `capabilities/textbook/README.md`；双栏结构、Index 与交互回归见 `capabilities/html-reader/README.md`。
- `04_Generated_Materials/MANIFEST.md` 在根目录统一登记：路径、课程、版本、来源、生成日期、Skill 版本。
- 生成物不是课程正文：课程正文仍在 `02_Courses/`；生成物引用课程/节点，不复制成第二份主副本。

根文件：

- `AGENTS.md`：工作区指令，提示 Agent 先加载 `learning-system`。
- `CLAUDE.md`（可选）：只读取 `CLAUDE.md` 的平台用薄入口，内容导入/指向 `AGENTS.md`。
- `config.yaml`：语言、时区、源资料路径、学习偏好、评估阈值。不含学习内容。

## 4. 数据流

```text
初始化
  config.yaml + 访谈/诊断
    → 00_Learner/{PROFILE,OBJECTIVES,PREFERENCES,KNOWLEDGE_OVERVIEW,VALIDATION_REPORT}
    → 01_Knowledge/INDEX.md（可先空）
    → 05_System_Logs/initialization.log.md

建课
  课程名/学科 + 学习目的
    → 现有水平评估（references/diagnosis.md；02_Courses/<course>/Assessments/DIAGNOSTIC_TEST.md）
    → 《现有水平评估报告》（Assessments/BASELINE_ASSESSMENT_REPORT.md）→ 用户确认/修改/补充
    → 建课需求访谈（references/course-brief.md）
    → 02_Courses/<course>/COURSE_BRIEF.md（用户确认/修改，含已确认评估报告结论与起点调整）
    → 源资料目录/索引
    → 02_Courses/<course>/Sources/TEXTBOOK_MAP.md
    → 02_Courses/<course>/SYLLABUS.md / LEARNING_PLAN.md（体现评估结论）
    → 01_Knowledge/<subject>/<node>.md（只建缺的）
    → 05_System_Logs/update.log.md

文稿（每门课）
  COURSE_BRIEF + SYLLABUS + 来源映射 + 用户阅读偏好
    → workflows/sample-chapter.md
    → 04_Generated_Materials/<course>/<vN>/ 样章（样章大纲 + 中间 1–2 章试读本 + 总结稿）
    → 用户阅读：不满意迭代新版本 / 明确确认 → 02_Courses/<course>/SAMPLE_REVIEW.md
    → 正式文稿（后续新版本，沿用已确认体例要点）

教学
  00 + 02 + 01 + 03 最近记录
    → 教学/提问/练习
    → 03_Learning_History/Sessions/<session>.md
    → 01_Knowledge 掌握度建议（带证据）
    → 05_System_Logs/update.log.md

评估
  02 目标 + 01 节点
    → 03_Learning_History/Assessments/<assessment>.md
    → 掌握度变更（用户确认）
    → 02_Courses/<course>/Chapters/.../REVIEW.md
    → 05_System_Logs/update.log.md
```

## 5. 掌握度的单一事实来源

- 节点文件的 `mastery` 是**当前状态**。
- `03_Learning_History/` 里的会话/评估是**证据来源**。
- `00_Learner/KNOWLEDGE_OVERVIEW.md` 是**摘要**，不是事实来源。
- `01_Knowledge/INDEX.md` 是**注册表**，不是完整内容。
- `05_System_Logs/update.log.md` 是**变更审计**，不替代当前状态。

更新顺序：先写证据文件 → 再更新节点 → 再更新摘要/索引 → 最后追加日志。不要只改摘要。

## 6. 设计原则

1. **Skill 不含用户数据**：发布前检查 `config.yaml`、`00_Learner/`、`02_Courses/` 等是否误入。
2. **源资料只读**：skill 不创建、替换、移动、写入源路径；需要修改时复制到工作区。
3. **课程与知识分离**：节点是原子事实，课程是教学编排；课程引用节点 ID，不复制节点全文。
4. **历史只追加**：会话/评估/复习是时间线；更正用新记录，不覆盖旧记录。
5. **证据先于结论**：掌握度变更必须有证据 ID；没有证据就保持原级别或 `provisional`。
6. **简单优先**：v1 只用 Markdown + YAML frontmatter；向量库/图数据库/Zotero/Obsidian 都是可选。
7. **可降级**：PDF 解析、外部工具、网络不可用时，核心教学仍能运行。
8. **用户可纠正**：`explicit/inferred/verified/disputed` 是正常状态，不是异常。

## 7. 失败与降级

| 情况 | 行为 |
|---|---|
| `config.yaml` 缺失 | 走 bootstrap，先确认工作区；不要猜路径 |
| `config.yaml` 损坏 | 报告错误，请用户修复/确认重建；不要覆盖 |
| 源路径缺失/不可读 | 报告；使用可用资料；不要创建源目录 |
| PDF 不可解析 | 请用户给目录/页码/笔记，或用页面图像；不编页码 |
| 没有 Zotero/Obsidian | 只用本地文件；不调用专有接口 |
| 用户拒绝回答 | 标 `unknown`；不推断 |
| 证据冲突 | 保留双方，标 `disputed`，安排复验 |
| 用户说“不要记录” | 不写会话/证据/日志 |
| 工作区在 skill 目录内 | 拒绝写入；要求用户指定独立工作区 |

## 8. 相关文件

- `references/data-model.md`：字段、ID、证据、日志
- `references/course-brief.md`：建课需求访谈协议与 `COURSE_BRIEF` 期望确认单
- `references/diagnosis.md`：建课前现有水平评估与教学诊断
- `references/teaching.md`：核心教学协议（教学模式、提问、讲解、检查、错误处理、会话收尾）
- `capabilities/README.md`：按需加载的输出能力索引（教材、HTML 阅读页、样章审阅、文献导读、插图公式、习题）
- `references/quality-gates.md`：不编造、版权、隐私、注入、建课与文稿生成门
- `workflows/bootstrap.md`：创建工作区
- `workflows/initialization.md`：建立档案
- `workflows/course-setup.md`：建课
- `workflows/textbook-survey.md`：多本候选教材的速览对比与选书
- `workflows/sample-chapter.md`：每门课正式文稿前的样章与阅读风格确认
- `workflows/learning-session.md`：教学
- `workflows/chapter-review.md`：评估
- `workflows/course-review.md`：课程总结
