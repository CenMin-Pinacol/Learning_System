# Learning System

一个可迁移的个人学习 Skill：把“学习者档案、知识诊断、课程、教学、评估、证据更新”做成一套纯 Markdown 协议，Skill 与用户数据完全分离。

- Skill 标识：`learning-system`
- 显示名：Learning System
- 版本：**1.1.1**（2026-12-27）
- 数据 schema：1
- 适用 Agent：跨平台通用（`SKILL.md` frontmatter 只用通用的 `name` + `description`）；已在 DeepSeek Harness 0.2.2-rc.5 上验证发现/加载与示例结构（T1/T2）
- 仓库：[CenMin-Pinacol/Learning_System](https://github.com/CenMin-Pinacol/Learning_System)（private）
- 更新记录：[CHANGELOG.md](CHANGELOG.md)
- 安装说明：[INSTALL.md](INSTALL.md)

## 它解决什么问题

- 新用户第一次使用时，通过访谈建立 Learner Profile，而不是让 Agent 猜。
- 学习者说“我学过”不等于“已掌握”；掌握度必须有证据。
- 教材、课程材料、论文、笔记只读；所有生成物留在学习工作区。
- 同一门课可以整合多本教材；知识点跨课程复用，不重复创建。
- 每门课单独确认学习目的、考试范围和产出方式，不把一门课的目标套到另一门课。
- 换一个用户、换一个学科、换一本教材，Skill 不需要改。

## 不做什么

- 不代写作业、不伪造学习记录。
- 不强制每次提问都走完整教学流程。
- 不依赖 Zotero / Obsidian 的专有 API 或数据库；v1 只把它们当**只读文件系统路径 / 导出文件**接入，缺失时核心功能照常运行。
- 不内置向量数据库或 PDF 解析服务；PDF 解析取决于运行时可用工具。
- 不是常驻服务：没有“安装后自动运行”的后台任务。

## 最近更新（0.1.1–1.1.1）

| 版本 | 主要变化 |
|---|---|
| 1.1.1 | **核心协议与输出能力分离（工作流不变）**：新增 `capabilities/`（textbook / html-reader / sample-review / reference-guide / figures-formulas / exercises）；教材体例、深度教材基线、HTML 双栏阅读页、样章、文献导读、插图公式、习题规则从核心迁入能力模块；化学生物学深度规范保留为 `capabilities/textbook/presets/chem-bio-deep.md` 示例配置；核心诊断/评估/访谈示例去单科化，`COURSE_BRIEF` 增加可选插图/输出/内容约定项；Index 维持必需入口且版式可自定义，HTML 内容页双栏+交互回归不变。详见 `CHANGELOG.md`。 |
| 1.1.0 | **书籍格式升级为双栏阅读模板**：正文顺序固定为 **目录 → 参考书目与文献导读 → 知识概览（含思维导图）→ 主体 → 章末复习**（含“本章略去内容与深入阅读”与 `<details class="answer">` 折叠答案）；每个 HTML 内容页必须用 `templates/materials/BOOK_PAGE.html` 生成（左固定目录 + 右笔记批注栏），与 `index.html` 共用 `reader.css`、`reader.js`；新增深度教材写作基线、原图优先与交付前交互回归；同步修复文档状态/时点矛盾、收敛重复规范，并补齐最小示例的新流程文件与 v1 样章。详见 `CHANGELOG.md` 与 `capabilities/textbook/README.md`。 |
| 1.0.0 | 建课流程成熟版（三道用户确认门）：建课需求深度访谈（≥7 维度、≥12 题、开放题≥5；选项题仅收敛）与 `COURSE_BRIEF.md` 期望确认单；**确认学习目的后、建课与出教材前必须完成现有水平评估**（先读个人档案、复盘已有基础、只补问未提及/不确定项 + 闭卷诊断 5–10 题 + 评分落盘 `DIAGNOSTIC_TEST.md`），并生成《现有水平评估报告》`BASELINE_ASSESSMENT_REPORT.md`（阐明片面性与局限、暂定结论）交用户**确认/修改/补充**，确认后调整起点/范围/深度并回写 `PROFILE.md`/`VALIDATION_REPORT.md`；每门课正式文稿前必须完成样章（样章大纲 + 中间 1–2 章试读本 + 总结稿）并经用户确认/迭代（`workflows/sample-chapter.md`、`SAMPLE_REVIEW.md`） |
| 0.1.1 | 每门课必须单独询问**学习目的**（应试/科研/兴趣/项目/工作）与范围；新增 `course_materials` 来源；新增 `integrations`（Zotero/Obsidian/OneDrive 只读文件系统路径）；Obsidian 区分 `active_vault` / `legacy_vault` |
| 0.1.2 | 修正建课顺序：先确认课程名/学科，再问该课程的学习目的；不得在课程名之前问目的 |
| 0.1.3 | 课程目录与人类可读文件标题统一为 `<NN>-<课程名>-<YYYY-MM-DD>`；`COURSE_INFO` 增加 `course_no`、`course_name`、`start_date`、`file_title`；技术 ID 不变 |
| 0.1.4 | 生成物统一归档到 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`；不同版本用 `v1/`、`v2/` 分开，不覆盖旧版本；`MANIFEST.md` 统一登记 |
| 0.1.5 | 讲述材料固定三段结构：知识概览 → 主体（重组教材，含图示与出处）→ 总结/自测；新增插图规范（教材图标注图号/页码，AI 示意图必须声明） |
| 0.1.6 | 跨 Agent 通用化：`SKILL.md` frontmatter 精简为 `name` + `description`（触发说明并入 description）；新增基目录回退规则、`INSTALL.md`、安装脚本（PowerShell/Bash）、`CLAUDE.md` 薄入口模板；清理平台专属措辞 |
| 0.1.7 | 教材体例改版（目录锚点 → 知识概览 → 参考书目 → 主体 → 总结/自测；元信息移至阅读包 Index）；生成物命名 `<file_title>[_<章节|范围>]_<用途>_v<NN>`、重点章分章成册、Index 按章分组（知识总结 + 三入口）、旧版本置最新文档下、主题变量可调；新增 `templates/materials/`（`INDEX.html`、`reader.css`、`bundle.css`）与全课程合订本；新增 `workflows/textbook-survey.md` 与 `TEXTBOOK_SURVEY` 模板；模板/示例 `skill_version` 与占位符一致性修订；图号统一为 `图 <章>.<序号>`；版本号改为发布时统一更新 |

完整记录见 [CHANGELOG.md](CHANGELOG.md)。

## 安装

本 skill 是纯 Markdown 文件夹，无运行时依赖；`SKILL.md` 的 frontmatter 只使用通用字段 `name` + `description`。把它复制或链接到所用 Agent 的 skill 根目录即可；完整平台矩阵与权限建议见 [INSTALL.md](INSTALL.md)。

| 平台 / 约定 | 项目级位置（推荐） | 用户级位置 |
|---|---|---|
| 共享约定（`.agents`，DSH 等支持） | `<workspace>/.agents/skills/learning-system/` | `~/.agents/skills/learning-system/` |
| Claude Code | `<workspace>/.claude/skills/learning-system/` | `~/.claude/skills/learning-system/` |
| DSH（DeepSeek Harness） | `<workspace>/.dsh/skills/learning-system/` | `~/.dsh/skills/learning-system/` |
| Qoder | 通过 Qoder 的本地 Skill 归档（`.zip`/`.skill`）安装入口导入，或按 Qoder 文档放置 | 同左 |

开发期可用目录链接避免复制漂移（Windows junction / macOS、Linux symlink）；仓库提供安装脚本：

```powershell
# Windows（PowerShell）：Platform 可选 agents | claude | dsh；Mode 可选 junction | copy
powershell -File scripts\install.ps1 -WorkspaceRoot <workspace> -Platform agents -Mode junction
```

```bash
# macOS / Linux：平台 agents | claude | dsh；模式 symlink | copy
bash scripts/install.sh <workspace> agents symlink
```

装好后确保工作区根目录有 `AGENTS.md`（见 `templates/workspace/AGENTS.md`）；只读取 `CLAUDE.md` 的 Agent 再加一个 `CLAUDE.md` 薄入口（见 `templates/workspace/CLAUDE.md`）。把工作区根目录作为会话 cwd 打开。

**不要把学习工作区建在 `Learning_System/` 仓库内部。** 该仓库自带 `.git`，在部分平台上会把 `Learning_System/` 识别为 project root，导致工作区的 skill 目录与 `AGENTS.md` 不被扫描。学习工作区应是 skill 仓库之外的独立目录。

## 第一次使用

1. 在空的学习工作区打开会话。
2. 对 Agent 说“开始学习”或“帮我初始化学习系统”。
3. Agent 应加载 `learning-system`，执行 `workflows/bootstrap.md`：确认工作区、生成目录、写 `config.yaml`。
4. 填写/确认源资料：教材、课程 PPT/讲义、论文、笔记；可选 Zotero/Obsidian/OneDrive 只读路径。Agent 校验路径，但不会创建或修改这些目录。
5. 进入 `workflows/initialization.md`：访谈、初步诊断、生成五件套档案。
6. 用户可以逐条纠正 Agent 的推断；纠正写入 `VALIDATION_REPORT.md`。

## 建课约定

1. **先确认课程名与学科**，再问这门课的学习目的；顺序不能反。
2. 学习目的取值：`exam`（应试）、`research`（科研）、`interest`（兴趣）、`project`（项目）、`work`（工作）。
3. 应试课还要记录 `exam_scope`（考试章节/范围）与 `exam_format`（题型/形式/时长）。
4. 每门课单独确认；不得从其他课程、长期目标或上一次访谈推断本课程目的。
5. 课程目录 / `file_title`：`<NN>-<课程名>-<YYYY-MM-DD>`，例如 `01-高分子导论-2026-12-13`。
6. 技术 ID（`COURSE-...`）保持稳定，不随目录重命名而变。
7. 目的不同，课程设计不同：应试课偏考纲/题库/错题/模拟；科研课偏文献/问题/方法；兴趣课偏框架/案例。
8. **先评估水平，再确认报告，再建课、再出教材**：确认课程名/学科与学习目的后，按 `references/diagnosis.md` 完成现有水平评估（先读个人档案、只补缺口 + 闭卷诊断题 + 评分归因），生成《现有水平评估报告》`Assessments/BASELINE_ASSESSMENT_REPORT.md`（含局限声明与暂定结论）交用户**确认/修改/补充**；确认前不得生成课程文件/教材，详见 `workflows/course-setup.md` 0.1。
9. **先访谈、后确认、再建课**：按 `references/course-brief.md` 完成多维度建课需求访谈（7 维度、累计≥12 题、开放题≥5；开放题为主、选项收敛）并生成 `COURSE_BRIEF.md`，用户确认/修改后才构建课程文件；不得只问 3–4 个选择题就建课。
10. **每门课先样章、后正式文稿**：正式生成文稿前按 `workflows/sample-chapter.md` 先出样章（样章大纲 + 中间 1–2 章试读本 + 总结稿 + 双栏 HTML 样章页），用户确认/迭代至明确确认后才生成正式全量文稿；样章 HTML 按 `capabilities/html-reader/README.md`。
11. 样章与正式文稿共用 `vN` 版本序列（样章占用先序版本，正式另起新版本不覆盖）；反馈与确认体例要点记入 `SAMPLE_REVIEW.md`，`COURSE_INFO` 记录 `brief_status` / `baseline_status` / `baseline_confirmed` / `sample_status` / `sample_version` / `sample_confirmed`。

## 输出能力模块（按需加载）

核心学习协议不绑定具体学科或教材写法；以下能力放在 `capabilities/`，只在对应用户需求出现时加载（详见 `capabilities/README.md`）：

- `capabilities/textbook/`：教材/讲义/考点梳理的默认体例、深度教材基线与交付检查；`presets/chem-bio-deep.md` 是化学生物学深度教材的示例配置（不自动套用到其他课程）。
- `capabilities/html-reader/`：每个 HTML 内容页的左右双侧边栏（左滚动目录 + 右笔记区）、Index（必需入口，版式可由用户自定义）、全课程合订本与 reader.js 交互回归。
- `capabilities/sample-review/`：样章三件套与审阅规范（对应 `workflows/sample-chapter.md`，流程不变）。
- `capabilities/reference-guide/`：参考书目与文献导读（核心综述数量等按课程约定配置）。
- `capabilities/figures-formulas/`：图号、原图优先、插图/公式/图表/结构式规范（密度/工具/风格可按课程约定选择）。
- `capabilities/exercises/`：自测题、习题、答案与解析（题答分离、折叠答案）。

> 课程级内容约定（是否生成教材、插图规则、输出格式、体例偏好等）来自该课程 `COURSE_BRIEF.md` 与 `SAMPLE_REVIEW.md`；不新增学科 Profile 选择步骤，工作流步骤与门禁不变。

## 日常使用

| 你说 | Agent 应做什么 |
|---|---|
| “继续学第三章” | 读档案/课程/节点/最近会话，按 adaptive 教学 |
| “直接告诉我什么是 X” | direct 回答；不强行展开 |
| “用苏格拉底式问我” | socratic 问题阶梯 |
| “帮我建一门课，用这两本教材” | course-setup；先确认课程名/学科 → 问学习目的/范围 → **现有水平评估**（先读档案、只补缺口 + 闭卷诊断题）→ 生成《现有水平评估报告》由用户**确认/修改/补充** → 多维度建课访谈（开放题+选项收敛）→ `COURSE_BRIEF.md` 用户确认/修改 → 读目录、建大纲（体现评估结论） |
| “生成课程教材/讲义/阅读包” | 先查本课程 `sample_status`：未确认则走 sample-chapter（样章大纲 + 中间 1–2 章试读本 + 总结稿，含双栏 HTML 样章页）→ 用户确认/迭代 → 再正式生成；每个 HTML 内容页用 `BOOK_PAGE.html` 带左目录 + 右笔记栏，Index 用 `INDEX.html`，交付前按 `capabilities/html-reader/README.md` §7 交互回归 |
| “这几本候选教材用哪本好？” | textbook-survey：每本只读目录/前言/1 个样章/习题，做速览对比 → 推荐主/辅教材与风险 → 轻确认后再 course-setup |
| “把教材打包成一个文件” | 生成全课程合订本 `<file_title>_全课程合订_vNN.html`：单文件自包含；每章教材后紧跟自测题、每题答案用 `<details>` 折叠；保留分章文件与 Index |
| “这是应试课，考第 5–8 章” | 记录 `learning_purpose=exam`、`exam_scope`、`exam_format`，按考纲组织 |
| “用我 Obsidian 里的笔记” | 只读 `integrations.obsidian.vault_path`；区分 `active_vault` / `legacy_vault` |
| “考我这一章” | chapter-review；按蓝图评估、产出证据 |
| “总结这门课，下一步学什么” | course-review |
| “把复习指南导出来” | 归档到 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`，更新 `MANIFEST.md` |
| “我不想记录这次” | 不写会话/证据/日志 |
| “换个教材库路径” | maintenance；校验新路径，不移动源文件 |

## 资料接入

`config.yaml` 的 `source_libraries` 支持：

| 类型 | ID 前缀 | 用途 |
|---|---|---|
| `textbooks` | `TB-` | 教材主线、章节/页码 |
| `course_materials` | `CM-` | 当前课程 PPT/讲义/作业/重点 |
| `papers` | `PP-` | 专题论文、前沿 |
| `notes` | `NT-` | 用户已有笔记 |

- 源资料**只读**：不创建、不替换、不移动、不写入。
- 相对路径相对 `config.yaml`；路径可含空格/中文。
- 路径缺失/不可读时报告，不擅自创建目录。

可选 `integrations`（v1 只做文件系统，不做专有 API）：

```yaml
integrations:
  zotero:
    library_path: ""     # 只读文件根；v1 不解析 zotero.sqlite
    export_path: ""      # 可选：BibTeX/CSV/JSON 导出
    mode: "filesystem"
  obsidian:
    vault_path: ""       # 只读 Markdown vault 根目录
    active_vault: ""     # 当前主库（vault_path 下的子目录名）
    legacy_vault: ""     # 旧库（vault_path 下的子目录名）
    mode: "filesystem"
  onedrive:
    path: ""             # 可选：同步/归档目录
```

- Zotero：只读取导出文件或 `storage/` 下的附件；需要元数据时请用户导出 BibTeX/CSV。
- Obsidian：把 vault 当作 Markdown 文件夹读取；`active_vault` / `legacy_vault` 用于区分当前主库与旧库，不依赖 Obsidian 插件或数据库。
- 这些路径属于用户配置，不写进 skill。

## 生成物归档与阅读包（0.1.4+）

所有导出的教材、自测题、答案与解析、HTML 等统一放在：

```text
04_Generated_Materials/
├── MANIFEST.md
└── 01-高分子导论-2026-12-13/
    ├── v1/
    │   ├── ...（教材/自测题/答案等 Markdown）
    │   └── HTML/
    └── v4/
        ├── ..._教材_v4.md 等（<file_title>_<用途>_vNN）
        ├── assets/
        └── HTML/（index.html + 各双栏内容页 + reader.css + reader.js）
```

规则：

- `<NN>-<课程名>-<YYYY-MM-DD>` 与课程目录 / `file_title` 一致。
- 每次实质修订新建 `vN/`，不覆盖旧版本。
- 文件统一命名 `<file_title>[_<章节|范围>]_<用途>_v<NN>`（用途：`教材` / `考点梳理` / `自测题` / `答案与解析`），例如 `01-高分子导论-2026-12-13_CH-05_教材_v5.md`；重点章节每章独立一份教材、自测题、答案与解析；HTML 同名放 `HTML/`。
- 每门课正式文稿前先有样章版本：`<file_title>_样章大纲_vNN.md`、`<file_title>_CH-xx_试读本_vNN.md`、`<file_title>_总结稿_vNN.md`；样章与正式文稿共用 `vN/` 序列，在 `MANIFEST.md` 备注 `样章（待确认）` / `样章（已确认）`。
- 不把生成物放在 `04_Generated_Materials/` 根目录或课程目录。
- `HTML/index.html` 是全部子教材的入口，统一版式：自上而下 **课程名称 → 参考教材 → 知识图谱 → 最新文档（按章节分组：章节标题 + 该章知识总结 + 教材/自测题/答案入口）→ 旧版本（列表）→ 学习目的 → 来源标记等杂物**；入口下方写知识总结而非文档结构说明；主题色等参数用 CSS 变量，可按课程/教材修改；模板见 `templates/materials/INDEX.html`。Index 本身不需要侧边栏。
- **每本书的每个 HTML 内容页（教材 / 试读本 / 考点梳理 / 自测题 / 答案与解析）必须使用 `templates/materials/BOOK_PAGE.html` 生成，带左侧固定目录 + 右侧笔记批注栏两个侧边栏**，并与 `index.html` 共用同目录 `reader.css`、`reader.js`；图片放同版本 `assets/`。缺任一侧栏不得交付；样章同样适用。
- 正文体例（默认基准，可按课程内容约定调整）：**目录 → 参考书目与文献导读 → 知识概览（含思维导图）→ 主体（重组教材；教材原图优先，绘图工具按课程约定）→ 章末复习（小结/术语表/概念清单/本章略去内容与深入阅读/思考题/自测与解析；答案 `<details class="answer">` 折叠）**；元信息（来源标记、学习目的、考试信息、使用说明、详细版本说明）不写进教材正文开头。完整规范见 `capabilities/textbook/README.md`。
- 双栏阅读页（强制）：每个 HTML 内容页（教材 / 试读本 / 考点梳理 / 自测题 / 答案与解析）都必须用 `templates/materials/BOOK_PAGE.html` 生成，带左侧固定目录 + 右侧笔记批注栏两个侧边栏，并与 `index.html` 共用同目录 `reader.css`、`reader.js`；Index 用 `templates/materials/INDEX.html`（无侧边栏）。版式、笔记功能与交付前交互回归清单见 `capabilities/html-reader/README.md`；缺任一侧栏不得交付，样章同样适用。
- `MANIFEST.md` 登记路径、课程、版本、来源、生成日期、Skill 版本。
- 生成物引用课程/知识节点，不复制成第二份课程正文。

## 工作区结构

```text
My_Learning_Workspace/
├── AGENTS.md
├── CLAUDE.md              # 可选：只读取 CLAUDE.md 的平台用薄入口（导入 AGENTS.md）
├── config.yaml
├── 00_Learner/            # 档案、目标、偏好、总览、验证报告
├── 01_Knowledge/          # 原子知识节点 + 索引
├── 02_Courses/            # 课程、章节、教材映射、评估
├── 03_Learning_History/   # 会话、评估、复习（按时间）
├── 04_Generated_Materials/# <NN>-<课程名>-<YYYY-MM-DD>/<vNN>/ + MANIFEST
└── 05_System_Logs/        # 初始化日志、更新日志、备份
```

各目录的详细含义见 `references/architecture.md`。

## 设计原则

1. 通用能力与个人数据分离。
2. 教学逻辑与学科内容分离。
3. 原始资料与 AI 生成内容分离。
4. 掌握度必须有证据；一次正确回答不等于掌握。
5. 优先简单 Markdown；外部接口可选。
6. 用户可纠正 Agent 的推断；纠正是正常流程，不是失败。
7. 源资料只读；生成物只写工作区。
8. 每门课开始前单独确认学习目的（应试/科研/兴趣/项目/工作）；不把一门课的目标套用到另一门课。
9. 课程目录与人类可读文件标题使用 `<NN>-<课程名>-<YYYY-MM-DD>`；技术 ID 另行保留。
10. 所有生成物归档到 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`；旧版本不覆盖、不散落。
11. 教材按教材体例（细则见 `capabilities/textbook/README.md`）：目录 → 参考书目与文献导读 → 知识概览（含思维导图）→ 主体（重组教材，含图示与出处；教材原图优先）→ 章末复习（小结/术语表/概念清单/本章略去内容与深入阅读/思考题/自测与解析，答案 `<details class="answer">` 折叠）；来源标记、学习目的、考试信息等元信息集中在阅读包 Index 页（`HTML/index.html`）。
12. 每本书的每个 HTML 内容页都必须用 `templates/materials/BOOK_PAGE.html` 生成，带左侧固定目录与右侧笔记批注栏两个侧边栏，正文只读、笔记可导出；`HTML/index.html` 为必需入口（版式可自定义）；交付前按 `capabilities/html-reader/README.md` §7 交互回归，缺任一侧栏不得交付。
13. 核心协议与输出能力分离：教材编写、HTML 阅读页、样章审阅、文献导读、插图公式、习题等规则属于 `capabilities/` 按需加载；不建立预设学科模板或 Profile 选择步骤。

## 已知限制

- Skill 不会自动运行；需要被加载或按平台方式显式调用（如 `/learning-system`）。
- `permissions` / `safety` 配置是行为约定，不是 OS 级强制；真正边界靠当前 Agent 平台的沙箱/权限模式与用户在操作系统层设置只读（见 [INSTALL.md](INSTALL.md)）。
- PDF/PPTX/DOCX 解析取决于运行时可用工具；不可用时降级为目录/页码/笔记/页面图像。
- 不调用 Zotero/Obsidian 专有 API；v1 只读文件系统路径/导出文件；Obsidian 的 `active_vault` / `legacy_vault` 只是子目录约定。
- v1 一个工作区一个学习者；多学习者请用多个工作区。
- 评估中的主观题/数学推导可能需要用户复核；Agent 应标注不确定，而不是硬判。

## 目录导航

- `SKILL.md`：模型入口（路由 + 硬规则）
- `INSTALL.md`：跨平台安装矩阵、脚本用法与权限建议
- `scripts/`：安装脚本（`install.ps1` / `install.sh`）
- `references/architecture.md`：系统全貌与边界
- `references/data-model.md`：字段、ID、证据门、生成物归档
- `references/course-brief.md`：建课需求访谈协议与 `COURSE_BRIEF` 期望确认单
- `references/diagnosis.md`：建课前现有水平评估与教学诊断
- `references/teaching.md`：核心教学协议（教学模式、讲解、提问、检查、错误处理、会话收尾）
- `capabilities/`：按需加载的输出能力（`textbook` 教材编写、`html-reader` 双栏阅读页/Index/合订本、`sample-review` 样章审阅、`reference-guide` 文献导读、`figures-formulas` 插图公式、`exercises` 习题；见 `capabilities/README.md`）
- `references/source-intake.md`：教材/课程材料/论文/笔记/Zotero/Obsidian/OneDrive 接入
- `workflows/`：具体任务步骤（含 `sample-chapter.md` 样章与阅读风格确认）
- `templates/`：可复制模板（`templates/materials/`：`INDEX.html`、`BOOK_PAGE.html`、`reader.css`、`reader.js`、`bundle.css`）
- `examples/minimal-workspace/`：全虚构示例
- `CHANGELOG.md`：版本记录

## 许可

暂未添加开源许可证；在决定分享方式前按私有项目处理。
