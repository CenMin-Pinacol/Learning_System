# Workflow：Learning Session（一次教学）

## 何时用

- 用户说“继续学/讲讲这个/我有个问题/陪我练”。
- 用户指定 direct/deep/socratic/review。
- 课程进行中的日常教学。

## 前置

- 工作区存在，`config.yaml` 可解析。
- 已读 `00_Learner/PROFILE.md`（至少目标/偏好/状态）。
- 已读课程章节与相关节点；不要全量读历史。
- 已读 `references/teaching.md`。

## 步骤

### 1. 定位上下文

读：

- `00_Learner/PROFILE.md` 摘要、`PREFERENCES.md`；
- `02_Courses/<course>/LEARNING_PLAN.md` / 当前章节 `OUTLINE.md`；
- `01_Knowledge/` 相关节点与前置节点；
- `03_Learning_History/INDEX.md` 最近 3 条。

如果用户问的是独立问题、没有课程：只读 profile + 相关节点；不要强行建课。

### 2. 明确本次目标

问一句：

> “这次你想达到什么：快速搞懂一个点、系统学一小节、做题，还是复习？”

用户已明确时不要重复问。

### 3. 选模式

- 用户指定 → 照做。
- `adaptive` → 用 1–2 个问题诊断，再选：
  - 事实/定义 → `direct`
  - 新概念/系统理解 → `deep`
  - 有基础、想练思考 → `socratic`
  - 复习/考前 → `review`

### 4. 教学

按 `references/teaching.md`：

- 小块推进；每块 1 个检查问题。
- 前置缺口先补最小必要前置。
- 引用来源时标 ID + 章节/页码；不确定写 `unknown`。
- 用户说“直接讲”时停止提问，切换 direct/deep。

### 5. 记录证据

在会话中记录：

- 用户答对了什么、在什么条件下；
- 卡在哪里、什么类型的错误；
- 是否用了提示；
- 哪些是自述、哪些是验证。

不要事后补造；没有记录就写“未记录”，不要编。

### 6. 收尾

1. 3–5 行总结。
2. 问 1–3 个反馈问题（是否太浅/太深/节奏）。
3. 给 1–3 个后续建议。
4. 提出掌握度变更建议（带证据）；按 `config.learning.confirm_mastery_updates` 确认。
5. 写入：
   - `03_Learning_History/Sessions/SES-*.md`
   - 相关节点 `mastery.evidence`
   - `01_Knowledge/INDEX.md` / `KNOWLEDGE_OVERVIEW.md`（如级别变化）
   - `05_System_Logs/update.log.md`
6. 用户说“不要记录” → 跳过 5，不写任何文件；最多在对话中总结。

## 输出

- 会话文件（除非用户拒绝记录）。
- 证据与掌握度建议。
- 节点/索引/日志更新（按确认）。
- 下一步建议。

## 生成物（如果用户要求导出/指南/HTML）

**前置门（强制）：正式生成前必须先完成本课程样章确认**

- 检查 `COURSE_INFO.md`：`brief_status: confirmed`、`baseline_status: confirmed | declined` 且 `sample_status: confirmed | waived`；读 `02_Courses/<course>/SAMPLE_REVIEW.md` 的“最终确认的体例要点”。
- 若 `baseline_status` 为 `pending` / `in_review`：先回到 `workflows/course-setup.md` 步骤 0.1 完成现有水平评估并请用户确认/修改/补充《现有水平评估报告》（`Assessments/BASELINE_ASSESSMENT_REPORT.md`）；不得跳过评估或未确认的报告直接生成课程文稿。
- 未做样章或样章未确认 → **不要**生成本节任何正式文稿，先执行 `workflows/sample-chapter.md`：样章大纲（每章简介 + 章节间联系）+ 中间 1–2 章试读本 + 总结稿 → 用户阅读 → 不满意按反馈迭代新版本 → 用户明确确认。
- 每门课分别确认；不得沿用其他课程样章结论；确认前不得生成正式全量文稿。
- 样章占用课程版本序列（如 `v1`、`v2`…），正式文稿另起尚未使用的新版本号（不复用、不覆盖样章版本）；已确认的试读本内容可沿用为正式版本对应章节。
- 正式文稿必须沿用 `COURSE_BRIEF.md` 的阅读偏好与 `SAMPLE_REVIEW.md` 已确认的体例要点（文风、详略、推导、图示、术语、来源标注、总结形态、自测风格）。

教材体例按 `capabilities/textbook/README.md` 与课程内容约定（`COURSE_BRIEF.md` / `SAMPLE_REVIEW.md`）执行；深度/科研课程按 `capabilities/textbook/deep-textbook.md` 或课程选定的示例配置（如 `capabilities/textbook/presets/chem-bio-deep.md`）执行。参考书目/插图公式/习题/HTML 阅读页分别按对应能力文档（`capabilities/reference-guide`、`figures-formulas`、`exercises`、`html-reader`）。来源标记说明、学习目的、考试信息、使用说明等元信息放阅读包 `HTML/index.html`，不在教材正文开头重复。

1. 先检查 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/` 下已有的 `vN/`。
2. 新建下一个版本文件夹（如 `v5/`），不要覆盖旧版本；同一版本内按类型建 `HTML/`、`assets/`。
3. 文件统一命名 `<file_title>[_<章节|范围>]_<用途>_v<NN>`（用途：`教材` / `考点梳理` / `自测题` / `答案与解析`；样章用途为 `样章大纲` / `试读本` / `总结稿`），如 `01-高分子导论-2026-12-13_CH-05_教材_v5.md`；重点章节每章独立一份教材、自测题、答案与解析；每份 Markdown 同名生成 HTML 放 `HTML/`。
4. **HTML 内容页必须双栏**：每个内容页（教材 / 试读本 / 考点梳理 / 自测题 / 答案与解析）一律按 `capabilities/html-reader/README.md` 用 `templates/materials/BOOK_PAGE.html` 生成（左侧固定目录 + 右侧笔记批注栏 + 正文只读；与 `index.html` 共用同目录 `reader.css`、`reader.js`；图片放同版本 `assets/`，页面引用 `../assets/...`）；不得改约定 ID 或移除脚本。缺任一侧栏不得交付。
5. `HTML/index.html` 作为全部子教材的必需入口（模板 `templates/materials/INDEX.html`，版式/主题可按 `capabilities/html-reader/README.md` 自定义）：默认版式自上而下为 课程名称 → 参考教材 → 知识图谱 → 最新文档（按章节分组：章节标题 + 该章知识总结 + 教材/自测/答案入口排在一起）→ 旧版本（列表）→ 学习目的 → 来源标记等杂物；入口下方写知识总结而非文档结构说明；主题色等参数用 CSS 变量（默认蓝色）。Index 本身不需要侧边栏，但必须导航完整并指向同版本双栏内容页。
6. **交付前交互回归（强制）**：按 `capabilities/html-reader/README.md` §7 用无头浏览器/自动化验证其清单全部通过（目录、答案折叠、图片、高亮/批注/刷新恢复/删除、正文只读、导出、返回 Index 等；详见该能力 §7）。测试失败不得交付。
7. 更新 `04_Generated_Materials/MANIFEST.md`：路径、版本、来源、日期、Skill 版本。
8. 不要把生成物放在 `04_Generated_Materials/` 根目录、`02_Courses/` 或 `work/`。
9. （可选）用户要求“打包成一个文件”时，生成**全课程合订本** `<file_title>_全课程合订_v<NN>.html` 放同版本 `HTML/`：保留分章文件与 `index.html` 不变；每章教材（或考点梳理）后紧跟该章自测题，每题答案用 `<details>` 折叠在题后；CSS（`reader.css` + `templates/materials/bundle.css`）、图片、MathJax 全部内嵌，跳转用页内锚点（章节前缀避免重名）；末尾附录（学习目的、来源标记等）；登记 MANIFEST。合订本不替代分章双栏内容页。

## 退出标准

- 用户知道本次解决了什么、还没解决什么。
- 证据可追溯。
- 没有无证据升级。
- 没有整本读教材/全量读历史。
- 用户拒绝记录时没有落盘。

## 失败处理

| 情况 | 行为 |
|---|---|
| 用户问题超出课程范围 | 先答；标记“课外”；不要硬拉回大纲 |
| 前置缺口大 | 补最小前置或拆目标；不要硬讲 |
| 用户受挫 | 降到能答的问题；换例子；停止追问 |
| 用户要答案不想学 | 可以给答案；说明这是 direct；不记录为掌握证据 |
| 来源冲突 | 保留双方；标 `disputed`；不静默选一个 |
| 上下文太长 | 只读索引/相关节点；说明省略 |
| 用户要生成教材/阅读包但本课程未做样章 | 先转 `workflows/sample-chapter.md`；未确认样章前不生成正式全量文稿 |
| HTML 内容页缺左目录或右笔记侧边栏 / 交互回归失败 | 按 `templates/materials/BOOK_PAGE.html` 重建或缺项修复，重跑 `capabilities/html-reader/README.md` §7 回归；未通过不得交付 |
| 用户说“不要记录” | 不写文件；不追加日志 |
