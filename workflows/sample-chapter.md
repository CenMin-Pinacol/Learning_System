# Workflow：Sample Chapter（样章与阅读风格确认）

## 何时用

- **每门课**在首次正式生成文稿（教材 / 考点梳理 / 自测题 / 答案与解析 / 阅读包 HTML / 合订本）之前——即使建课已完成、用户直接说“生成教材/阅读包”，也必须先走本流程。
- 用户对已生成文稿的阅读风格不满意、要求换风格/改版时。
- 已有课程但从未做过样章确认，用户要求修订/新增章节文稿时（先补样章）。

## 前置

- `COURSE_BRIEF.md` 已生成并由用户确认（`COURSE_INFO.brief_status: confirmed`），且建课前现有水平评估报告已完成并经用户确认/修改/补充或记录 `declined`（`COURSE_INFO.baseline_status: confirmed | declined`，见 `Assessments/BASELINE_ASSESSMENT_REPORT.md`）。
- 已读 `COURSE_INFO.md`、`SYLLABUS.md`、`LEARNING_OBJECTIVES.md`、`LEARNING_PLAN.md`、`Sources/TEXTBOOK_MAP.md`、`00_Learner/PREFERENCES.md`、`COURSE_BRIEF.md`。
- 已读 `references/teaching.md`（核心教学协议）、`capabilities/textbook/README.md`（教材体例）、`capabilities/figures-formulas/README.md`（图号/插图规范）与 `capabilities/html-reader/README.md`（如需 HTML）。
- 课程大纲（`SYLLABUS.md` + 各章 `OUTLINE.md`）已就绪；若只有草稿，可先补足各章信息再出样章大纲。

## 硬规则

1. **未确认样章，不得正式生成全量文稿。** 不得跳过本流程直接生成各章教材/自测题/答案/阅读包。
2. **样章三件套缺一不可**：
   - **样章大纲**：每一章都有简介（核心问题 / 主要内容 / 学完能做到）+ 章节间的联系（前置、承接、跨章呼应）。
   - **试读本**：**中间某一两章**的完整正文样稿（1–2 章；不是提纲、不是缩水版），按 `capabilities/textbook/README.md` 与课程内容约定写（深度课程按 `capabilities/textbook/deep-textbook.md` 或课程选定的示例配置，如 `capabilities/textbook/presets/chem-bio-deep.md`；正文顺序、章末复习、`<details class="answer">` 答案折叠与自查见对应文档）。
   - **总结稿**：正式材料中“总结”的写法与详略示范（见步骤 2）。
3. **每门课单独做样章与确认**；不得沿用其他课程的风格确认直接生成。
4. **用户不满意就迭代**：按反馈修改并新建样章版本，反复提交，直到用户**明确确认**（“可以 / 按这个生成 / 确认”）才进入正式生成；不得把“看过了 / 还行”当成确认。
5. **版本只增不覆盖**：样章与正式文稿共用课程版本序列 `<vNN>`；每次修改新建下一版本；正式文稿使用确认后尚未使用的新版本号。
6. **样章 HTML 也必须双栏**：样章大纲 / 试读本 / 总结稿各生成一个 HTML 内容页，按 `capabilities/html-reader/README.md` 使用 `BOOK_PAGE.html` + `reader.css` + `reader.js`（入口用 `INDEX.html`），并完成该能力 §7 交互回归；缺任一侧栏或回归失败不得提交用户审核。

## 步骤

### 1. 准备与选章

- 读前置文件；从 `COURSE_BRIEF.md` 提取已确认的目的、深度、产出物与阅读风格偏好，作为样章语气/详略/体例的依据。
- 选择试读章节：
  - 优先选**中间位置的 1–2 章**（例如 10 章选 CH-05 或 CH-05–06；6 章选 CH-03–04），避开第 1 章（常偏导论）与最后 1 章（常偏总结/应用）。
  - 优先选能代表主要文体与难度的章节（有核心概念、机制/公式、图示、典型案例）。
  - 用户指定章节则从用户；在 `SAMPLE_REVIEW.md` 记录选择理由。
- 确定样章版本号 `vNN`：取 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/` 下未使用的最小序号（例如首次为 `v1`；已有 v1–v3 则用 `v4`）；创建或更新 `02_Courses/<course>/SAMPLE_REVIEW.md`（`status: in_review`）并设 `COURSE_INFO.sample_status: in_review`。

### 2. 生成样章三件套

放到 `04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`（命名遵循 `<file_title>[_<章节|范围>]_<用途>_v<NN>`）：

| 文件 | 用途 | 必含内容 |
|---|---|---|
| `<file_title>_样章大纲_v<NN>.md` | `样章大纲` | 课程定位/主线（2–4 句）→ 逐章列表：`CH-NN 标题` + **本章简介**（2–4 句：核心问题、主要内容、学完能做到什么）+ **章节联系**（前置是什么、承接上一章什么、为下一章/后续哪章铺垫、跨章呼应）；建议标明“本章来源教材章节 + 预计会话数”。最后用一段话总述课程叙事主线。 |
| `<file_title>_CH-xx_试读本_v<NN>.md` | `试读本` | 选定的中间章完整正文（1–2 章则每章一份，或合并为 `_CH-xx-yy_试读本_v<NN>.md`）。严格按 `capabilities/textbook/README.md` 教材体例与课程内容约定（深度课程按 `capabilities/textbook/deep-textbook.md` 或选定示例配置）；体现正式文稿的文风、详略、公式与图示密度、术语中英、来源标注方式；不得省略成提纲，也不得编造页码/来源。 |
| `<file_title>_总结稿_v<NN>.md` | `总结稿` | 总结写法与详略示范：样章章节的“一页总结”（3–5 条关键结论/公式/易错点 + 与前后章的联系）＋全课程/主线知识总结示范（按样章大纲的课程叙事浓缩成 5–8 条主线要点）。让用户确认总结的颗粒度、格式（要点/导图/清单）与语气。 |

- 来源/图注：教材插图按原书位置标注（读不到就标 `unknown`，不猜）；AI 示意图标注“AI 绘制示意”；正文不堆来源标签，按教材能力与文献导读规范归并到图注/参考书目/章首说明。
- **HTML 样章页（必须，三页均双栏）**：在同版本 `HTML/` 下按 `capabilities/html-reader/README.md` 生成样章大纲、试读本、总结稿三个 `BOOK_PAGE.html` 内容页（共用 `reader.css`、`reader.js`；入口 `index.html` 用 `templates/materials/INDEX.html`；图片放同版本 `assets/`，HTML 引用 `../assets/...`），完成该能力 §7 无头浏览器交互回归后再提交。同时保证 Markdown 可直接阅读。
- 登记 `04_Generated_Materials/MANIFEST.md`（备注：`样章（待确认）`）；在 `SAMPLE_REVIEW.md` 记下版本与文件清单；追加 `update.log.md`。

### 3. 呈现给用户并收集反馈

在对话中给出：

- 三份样章的入口路径（以及一句话说明：这是**样章**，用于确认阅读风格，不是正式全量文稿）；
- 建议用户重点看的维度（不是只问“满不满意”）：
  1. 大纲：章节划分、每章简介是否抓住核心、章节之间的联系是否清楚；
  2. 试读本：文风/语气、结构与叙事顺序、详略与篇幅、公式推导深度、图示与表格、术语中英、来源标注、例子与难度；
  3. 总结稿：总结的详略、格式与落点（结论/公式/易错点/主线）。
- 1–2 个开放问题：“哪一部分最不像你想要的？你希望改成什么样？”“有没有想参考的教材/讲义/笔记风格？”同时可给常见调整方向作参照（更简洁/更详细、多图/少图、多推导/多直觉、更教科书/更像讲义、术语多中文/保留英文等），选项只作提示，允许用户自由描述。

### 4. 判断：确认还是迭代

**用户明确确认**（“可以 / 确认 / 就按这个生成”）：

1. 更新 `02_Courses/<course>/SAMPLE_REVIEW.md`（`templates/course/SAMPLE_REVIEW.md`）：填版本记录、最终确认的体例要点（大纲叙事/正文结构/文风/详略/推导/图示/术语/来源标注/总结形态/自测风格等）、确认日期与用户原话要点；`status: confirmed`、`confirmed_version: <vNN>`。
2. 更新 `COURSE_INFO.md`：`sample_status: confirmed`、`sample_version: <vNN>`、`sample_confirmed: YYYY-MM-DD`。
3. 追加 `05_System_Logs/update.log.md`；把 MANIFEST 中该样章备注改为 `样章（已确认）`。
4. 进入正式生成（`workflows/learning-session.md` “生成物”）：**另起新版本** `<vNN+1>`（不复用、不覆盖样章版本），按已确认的体例要点与 `COURSE_BRIEF.md` 生成全部章节教材/考点梳理/自测题/答案与解析/Index/合订本；已确认的试读本内容可沿用为新版本对应章节，但文件位置/命名按正式规范。未确认前不得执行本步。

**用户有修改意见**：

1. 在 `SAMPLE_REVIEW.md` 版本记录中追加：当前版本、用户反馈原话要点、准备修改的项。
2. 按反馈修改样章三件套（可能只改文风/详略，也可能要改大纲结构或换试读章节）；无法同时满足的取舍先向用户确认（如“更详细会导致篇幅明显变长，接受吗？”）。
3. 新建下一个样章版本 `vNN+1`（不覆盖旧版），重新提交并收集反馈——**循环直到用户明确确认**。
4. 每次迭代更新 MANIFEST 与 `update.log.md`。

### 5. 若用户要求跳过样章

- 说明这是硬规则：直接生成全量文稿容易在文风/详略/结构上大返工，样章是为了先低成本对齐阅读风格。
- 争取用户快速过目“样章大纲 + 1 章试读本 + 总结稿”（通常只需几分钟）。
- 若用户仍明确、书面要求豁免：在 `SAMPLE_REVIEW.md` 记录 `status: waived`、授权原话与日期（`confirmed_version`、`confirmed` 留空），并更新 `COURSE_INFO.md`：`sample_status: waived`（`sample_version`、`sample_confirmed` 留空）；至少确认 `COURSE_BRIEF.md` 的阅读偏好已明确；随后方可正式生成。默认不豁免。

## 输出

- 样章版本目录（`样章大纲` + `试读本` + `总结稿` + 同版本 `HTML/` 双栏三页与 `index.html`、`assets/`）。
- `SAMPLE_REVIEW.md`（反馈历史、确认体例要点、确认记录）。
- `COURSE_INFO.md` 的 `sample_status` / `sample_version` / `sample_confirmed`。
- `MANIFEST.md` 与 `update.log.md` 登记。
- 用户明确确认（或记录豁免授权）。

## 退出标准

- 样章三件套齐全，试读本按教材能力（`capabilities/textbook/README.md` 与课程内容约定：目录 → 参考书目与文献导读 → 知识概览含思维导图 → 主体 → 章末复习，含“本章略去内容与深入阅读”位于概念清单后、思考题/自测前；非提纲），大纲含每章简介与章节间联系，总结稿体现总结写法与详略。
- 试读本思考题/自测答案均用 `<details class="answer">` 折叠，HTML 中默认收起、展开后无原始 Markdown 语法。
- 三个样章 HTML 内容页均按 `capabilities/html-reader/README.md` 使用 `BOOK_PAGE.html`（双侧边栏齐全）且 §7 交互回归通过。
- 用户明确确认（或书面豁免已记录）。
- 确认的体例要点已落盘，后续正式生成可依据。
- 确认前没有生成任何正式全量文稿；没有覆盖旧样章版本；没有编造来源/页码。

## 失败处理

| 情况 | 行为 |
|---|---|
| 教材读不到/OCR 差 | 标 `unknown`，用可读部分出样章；报告缺口，不编页码 |
| 课程大纲尚未定稿 | 先用现有大纲出样章大纲，标注 draft 部分；请用户确认或补充 |
| 用户只说“还行/看过了” | 追问具体维度：“文风、详略、图示、总结哪一项可以？哪一项要改？”明确确认后才算通过 |
| 用户要求大改/换风格 | 新建样章版本重做受影响文件；保留旧版本；记录反馈 |
| 用户迟迟未反馈 | 停在本步骤，不自动进入正式生成；可提醒一次 |
| 用户要求跳过样章 | 说明风险；争取快速过目；若用户明确书面豁免，按步骤 5 记录后生成 |
| HTML 样章缺侧边栏 / 交互测试失败 / 答案未折叠 | 用 `BOOK_PAGE.html` 重建或修复（`details.answer` 须默认收起），按 `capabilities/html-reader/README.md` §7 重测通过后再提交；不得提交残缺版 |
| 多门课连续建课 | 每门课分别走本流程；不复制上一门课的样章确认 |
