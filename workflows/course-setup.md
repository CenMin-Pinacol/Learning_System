# Workflow：Course Setup（建课）

## 何时用

- 用户要新建一门课程。
- 用户要给现有课程加教材/论文/笔记。
- 用户要重排课程大纲。

## 前置

- 工作区存在，`config.yaml` 可解析。
- 已读 `references/source-intake.md`、`references/diagnosis.md`、`references/data-model.md`、`references/course-brief.md`。
- 已读 `00_Learner/PROFILE.md`（可为 `partial`）。

## 步骤

### 0. 先确认课程名，再问学习目的（顺序不能反）

1. 先问：**“这门课叫什么？属于哪个学科？”** 确认是哪一门课。
2. 再问：**“这门课的学习目的是什么？”** 应试 / 科研 / 兴趣 / 项目 / 工作？
3. 如果是应试：考试范围（章节）、题型、指定教材、考试时间点？
4. 这门课与用户长期目标是什么关系？是主线、补充，还是短期任务？

硬规则：

- **不得在还没确认课程名/学科时先问学习目的**；目的必须挂在一门具体的课上。
- **不得从其他课程、用户长期目标或上一次访谈推断本课程目的。**
- 每门课单独问、单独记录到 `COURSE_INFO.md` 的 `learning_purpose`、`exam_scope`、`exam_format`。
- 目的不同，课程设计不同：应试课以考纲/题库/错题/模拟为主；科研课以文献/问题/方法为主；兴趣课以框架/案例为主。
- 用户说“和之前一样”时，也要确认具体范围/考试要求，不能直接套用。
- 学习目的确认后**立刻**进入 0.1 现有水平评估；不得先建课、先出教材再评估。

### 0.1 现有水平评估（硬门，紧接学习目的确认之后）

- **触发顺序**：确认课程名/学科与学习目的之后立即进行；必须在生成 `SYLLABUS.md`、`LEARNING_PLAN.md`、章节 `OUTLINE.md`、知识节点和任何文稿之前完成。**不得先生成教材再补诊断。** 完整协议见 `references/diagnosis.md` §2.1。
- **评估局限**：评估只基于有限抽样、单次表现与特定条件，必然**片面、暂定、有局限性**；未覆盖不等于未掌握，单次诊断只作 `provisional`。评估后必须生成《现有水平评估报告》交用户**确认/修改/补充**，确认后的基线才用于建课。
- **必须按 `references/diagnosis.md` §2.1 完成**：
  1. **先读个人档案，只补缺口**：读取 `00_Learner/PROFILE.md`（教育背景、已学课程、学科基础、关键陈述 CL-*、科研/实践经历）、`VALIDATION_REPORT.md`、`PREFERENCES.md`、`KNOWLEDGE_OVERVIEW.md` 与相关节点；复述档案已明确的相关基础（不重复问），只确认档案未提及/不确定的相关课程与水平、担心点与未记录的阅读/实验/项目/实践经历。
  2. **闭卷诊断测评**：5–10 题（15–25 分钟，可拆 2 轮），覆盖 2–4 个关键前置 + 1–2 个入口核心概念，解释题+应用题为主，记录条件与评分归因（含错误类型）；原始记录写入 `Assessments/DIAGNOSTIC_TEST.md`。
  3. **生成《现有水平评估报告》并确认**：按 `templates/course/BASELINE_ASSESSMENT_REPORT.md` 写 `Assessments/BASELINE_ASSESSMENT_REPORT.md`（`status: draft`；`COURSE_INFO.baseline_status: in_review`），含局限性、暂定结论、已具备/生疏/缺口/未评估、建议起点与课程调整草案；交用户确认/修改/补充，必要时补 1–3 个探针或重评，循环至明确确认；确认后报告 `status: confirmed`、`COURSE_INFO.baseline_status: confirmed`、`baseline_confirmed: YYYY-MM-DD`；拒绝则记 `declined` 并在后续 0.5 生成的 `COURSE_BRIEF.md` 标注保守假设。
- **确认后落盘与回写**：
  - `Assessments/DIAGNOSTIC_TEST.md` 保存原始记录；`Assessments/BASELINE_ASSESSMENT_REPORT.md` 保存确认版与用户修改/补充；
  - 回写 `00_Learner/PROFILE.md`（教育背景 / 学科基础表 / 关键陈述新增 CL-ID）与 `VALIDATION_REPORT.md`（推断/待验证/用户纠正/诊断记录），必要时同步 `KNOWLEDGE_OVERVIEW.md`；节点 `mastery.evidence` 仅在有证据时更新（单次诊断仅 `provisional`）；
  - 评估结论在 0.5 生成 `COURSE_BRIEF.md`、步骤 5 生成 `LEARNING_PLAN.md` / `SYLLABUS.md` 时写入对应章节（不在 0.1 提前创建这些文件）；追加 `update.log.md`。
- **硬门**：报告未经用户确认/修改/补充（`baseline_status` 不是 `confirmed` 或 `declined`）前，不得进入步骤 5/6 生成课程文件与知识节点，不得生成样章或任何文稿。

### 0.2 课程目录/文件标题命名

- 课程目录与人类可读文件标题：`<NN>-<课程名>-<YYYY-MM-DD>`。
- `NN`：工作区内两位序号（`01`、`02`…），按建课顺序；`YYYY-MM-DD` 为首次建课/开始日期。
- 例：`01-高分子导论-2026-12-13`。
- `COURSE_INFO.id` 仍保留稳定技术 ID（不随目录重命名而改）；`file_title` 记录人类可读标题。
- HTML/导出文件以同一前缀开头，例如 `01-高分子导论-2026-12-13_第01-04章.html`。
- 课程名用用户实际称呼；避免空格/斜杠/冒号，必要时用连字符。

### 0.3 多本候选教材：先速览再选书

- 如果候选教材**多于一本**且用户不确定以哪本为蓝本 → 先按 `workflows/textbook-survey.md` 做速览对比（目录/前言/样章/习题）与推荐，由用户轻确认（同意 / 换一本 / 你定）后得到 `primary_source` 与 secondary。
- 应试课以考纲、老师 PPT、指定教材为优先；不得只因“某本更好看”偏离考试范围。
- 只有一本教材，或用户已明确指定主教材时，跳过本步。
- 可选把对比与决定记录到 `Sources/TEXTBOOK_SURVEY.md`（`templates/course/TEXTBOOK_SURVEY.md`）。

### 0.4 建课需求深度访谈（硬规则）

- 在完成 0.1 现有水平评估并确认《现有水平评估报告》后，**必须**按 `references/course-brief.md` 完成多维度建课需求访谈；不得只问 3–4 个选择题就进入建课或生成文稿。
- 维度覆盖（7 个维度）、题量（累计≥12 题、开放题≥5）、轮次（2–3 轮、每轮 4–6 题）、开放题优先与选项收敛规则、平台选项工具容量限制，均以 `references/course-brief.md` 为准。
- 维度 C（现有基础与起点）直接引用已确认评估报告，不重复问基础自评；访谈中教材偏好/范围变化时回到 0.3 调整选书；用户说“你定”按保守默认并标 `inferred` + 授权。
- 每门课单独访谈，不沿用其他课程的目的、范围或阅读偏好。

### 0.5 生成《课程期望与目的确认单》并确认（硬门）

1. 按 `templates/course/COURSE_BRIEF.md` 生成 `02_Courses/<course>/COURSE_BRIEF.md`，内容须覆盖 `references/course-brief.md` §5 的全部条目（学习目的与动机、范围与深度、已确认评估报告结论/用户补充/起点调整、时间与节奏、产出物与阅读偏好、硬约束与个性化、推断/待确认项）。
2. 按 `references/course-brief.md` §6 在对话中展示结构化摘要，请用户**确认或直接修改**；用户修改后更新文件并追加“用户确认与修改记录”，循环至用户明确确认。
3. 用户确认后：`COURSE_BRIEF.status: confirmed` 并填 `confirmed` 日期；同步 `COURSE_INFO.md` 的 `learning_purpose`、`exam_scope`、`exam_format`、`target`、`baseline_status`，设 `brief_status: confirmed`；追加 `update.log.md`。若用户修改了目的/范围，检查 0.1 评估是否需补充探针。
4. **硬门**：`COURSE_BRIEF.status: confirmed`（或用户明确授权）之前，**不得**进入第 2 步及之后（校验来源、生成 `SYLLABUS.md`/`LEARNING_PLAN.md`/章节 `OUTLINE.md`/知识节点或任何文稿）。

### 1. 核对课程期望确认单

- 以已确认的 `COURSE_BRIEF.md` 为准，核对是否覆盖：课程名称与学科、学习目标（可观察）、来源、时间预算、期望深度、已有基础与现有水平评估结论（含起点调整）、产出物与阅读偏好；有缺项才补问，不重复已确认的问题。
- 确认 `Assessments/DIAGNOSTIC_TEST.md` 与 `Assessments/BASELINE_ASSESSMENT_REPORT.md` 已记录评估结果，报告已由用户确认/修改/补充（`status: confirmed`）或 `declined` 含保守假设，且 `COURSE_INFO.baseline_status` 与之一致。
- 后续 `SYLLABUS.md`、`LEARNING_PLAN.md`、`LEARNING_OBJECTIVES.md` 与任何生成物都必须与 `COURSE_BRIEF.md` 已确认内容及评估结论一致。

### 2. 校验来源

按 `references/source-intake.md`：

- 检查路径存在/可读；缺失只报告，不创建。
- 没有来源时：允许“无教材课程”，但提醒大纲会依赖用户输入/笔记。
- 两本及以上教材：指定 primary/secondary。

### 3. 读目录/索引

- 只读封面/目录/前言/章节标题，不整本读。
- 记录章节、印刷页/PDF 页、置信度。
- 生成 `Sources/TEXTBOOK_MAP.md` 与 `Sources/REFERENCE_MAP.md`。
- 如果无法读目录：请用户给目录/章节标题，不要编造。

### 4. 识别前置与起点（基于 0.1 评估结果）

- 从课程目标反推 5–10 个前置知识；对照 0.1 现有水平评估结果，标出“已具备 / 生疏 / 缺口”。
- 查 `01_Knowledge/INDEX.md`：已有节点直接复用；缺的节点只列清单，不急着全部创建。
- 把评估结论转成课程设计：可跳过/压缩的章节、需补的前置（或加 1 次基础地图）、建议起点、深度/会话数调整；写入 `SYLLABUS.md` 与 `LEARNING_PLAN.md`。
- 若 0.1 发现关键前置未被覆盖，可补 1–3 个诊断探针并记录证据；不在此处首次做完整诊断。

### 5. 生成课程文件

从 `templates/course/` 生成：

- `COURSE_INFO.md`
- `LEARNING_OBJECTIVES.md`
- `SYLLABUS.md`
- `LEARNING_PLAN.md`
- `Sources/TEXTBOOK_MAP.md`
- `Sources/REFERENCE_MAP.md`

要求：

- `SYLLABUS.md` 至少包含：课程章节、标题、来源、目标、前置节点、预计会话数、状态；并体现评估结论（跳过/压缩/前置补充/起点调整）。
- `LEARNING_PLAN.md` 写明基线评估与起点调整、前置缺口与补学安排、预计会话与评估节点。
- 必须体现 0.1 现有水平评估结论；不得无视评估结果套用通用大纲。

### 6. 创建知识节点（只建缺的）

- 先查 `INDEX.md`；同名/同义复用。
- 只建大纲中真正会用到的节点；不要预建整本书。
- 节点至少有一个来源，或标 `source_status: user_derived`。
- 初始掌握度只按 0.1/诊断证据填写；无证据写 Level 0，单次诊断只标 `provisional`。
- 更新 `01_Knowledge/INDEX.md`。

### 7. 给用户确认

展示：

- 课程目标与章节顺序；
- 主/辅教材与页码映射；
- 现有水平评估结论、前置缺口与建议起点（以及据此做的跳过/压缩/补前置调整）；
- 预计会话数/评估节点；
- 哪些是推断、哪些待确认。

用户确认后：

- `COURSE_INFO.status: active`
- 写 `update.log.md`
- 若用户要生成文稿（教材/考点梳理/自测题/答案/阅读包/合订本）：**不要直接生成**，转入 `workflows/sample-chapter.md`（先样章 → 用户确认/迭代 → 正式生成）；样章确认后再回到 `workflows/learning-session.md` 的“生成物”步骤。
- 否则问是否开始第一章。

### 8. 两本教材的整合

- 主教材定骨架；辅助教材补例子/习题/不同讲法。
- 冲突处在 `SYLLABUS.md` 标注“采用哪本、为什么”。
- 同一概念只建一个节点，`sources` 列两本。
- 不把两本书的目录机械合并；按学习目标重排。

### 9. 样章门（生成正式文稿前）

- 建课后用户要求生成任何正式文稿时，必须先执行 `workflows/sample-chapter.md`：产出样章（样章大纲：每章简介 + 章节间联系；中间 1–2 章试读本；总结稿）→ 用户阅读 → 不满意按反馈迭代新版本 → 用户明确确认后，才能另起新版本生成正式全量文稿。
- 每门课分别做样章与确认；不得沿用其他课程的确认结果；样章未确认前不得进入 `workflows/learning-session.md` 的正式生成步骤。

## 输出

- 课程目录与核心文件（含已确认的 `COURSE_BRIEF.md`）。
- 现有水平评估记录：`Assessments/DIAGNOSTIC_TEST.md`（原始题目/作答/评分/证据）与 `Assessments/BASELINE_ASSESSMENT_REPORT.md`（报告，含局限性、暂定结论、课程调整与用户确认/修改/补充记录）。
- 教材/参考映射。
- 必要知识节点与索引更新。
- 日志。

## 退出标准

- `COURSE_BRIEF.md` 已由用户确认（`status: confirmed`），课程文件与之一致。
- **现有水平评估在课程文件与文稿之前完成**：`Assessments/DIAGNOSTIC_TEST.md` 与 `Assessments/BASELINE_ASSESSMENT_REPORT.md` 已记录档案对照、题目/作答/评分、局限性、暂定结论与课程调整；**报告已由用户确认/修改/补充**（`status: confirmed`）或 `declined` 含保守假设；`COURSE_INFO.baseline_status`（`confirmed | declined`）与之一致；评估结论已写入 `COURSE_BRIEF.md`、`LEARNING_PLAN.md`、`SYLLABUS.md`。
- **档案已对齐并回写**：评估前的自述盘点只补问档案未提及/不确定项，未重复采集已知背景；新确认的课程/学科基础、水平与经历已回写 `00_Learner/PROFILE.md` 与 `VALIDATION_REPORT.md`（并记日志），不是只留在课程评估文件里。
- 可以按大纲开始第一章。
- 每个章节能追溯到来源。
- 没有重复节点。
- 用户确认了目标/顺序/起点；若要生成文稿，样章已确认（`sample_status: confirmed`）或已记录书面豁免（`sample_status: waived`）后才开始正式生成。
- 没有修改任何源资料。

## 失败处理

| 情况 | 行为 |
|---|---|
| 来源缺失/不可读 | 报告；用可用来源；不创建 |
| 目录读不到 | 请用户给目录/页码；不编造 |
| 用户拒绝现有水平评估 / 拒绝确认报告 | 先精简为 5 题核心探针并说明报告需确认；仍拒绝则在 `DIAGNOSTIC_TEST.md` / `BASELINE_ASSESSMENT_REPORT.md` 记 `declined` 与原因，按保守默认（补前置、全量覆盖、较低起点）设计并在后续 `COURSE_BRIEF.md` 标注；不得编造水平或声称已完成 |
| 用户修改 / 补充 / 质疑水平评估报告 | 接受纠正并写入报告第 7 节；必要时补 1–3 个探针或重评相关项，更新结论后再次确认；同步回写 `PROFILE.md` / `VALIDATION_REPORT.md`；不争辩、不把初评当定论 |
| 档案与用户回答冲突 | 以用户为准；更新 `PROFILE.md` 对应学科基础/陈述，在 `VALIDATION_REPORT.md`“用户已纠正”记一行并记日志；不静默覆盖 |
| 档案已有相关基础 | 对话中复述即可，不重复问“学过哪些相关课程”；只补问档案未提及/不确定的相关学科与水平（如已记录某基础课程、另一相关模块未提及） |
| 用户想先建课/先看教材再评估 | 拒绝顺序倒置：说明评估仅 15–25 分钟、用于选起点省时间；完成评估后才建课/出文稿 |
| 评估显示水平低于预期/缺口大 | 调整起点、先补前置或加 1 次基础地图、降低首章难度/缩小范围；写入评估与计划，不贬低用户 |
| 评估显示水平高于预期 | 跳过/压缩已掌握章节（保留抽查与自测）、提高深度或加入文献案例；写入评估与计划 |
| 两本书冲突 | 保留双方；标 primary；请用户决定 |
| 用户目标模糊 | 先问“学完能做什么”；不要替用户定目标 |
| 课程太大 | 拆成阶段/子课程；先做第一章 |
| 用户嫌访谈问题多 / 想跳过 | 至少覆盖目的、范围、产出、阅读偏好 4 类；其余按默认值标 `inferred` 写入确认单；不得跳过确认单 |
| 用户只答选择题 / 只给 3–4 个回答 | 追加开放追问（为什么、期望的样子、不喜欢什么）；仍不足则记录授权与推断项，不得直接开建 |
| 用户修改确认单 | 更新 `COURSE_BRIEF.md` 并在“用户确认与修改记录”追加，再次确认后再建课 |
| 用户要直接生成教材/阅读包 | 先检查 `baseline_status` 与 `sample_status`；未评估/报告未确认先补评估与确认报告，未样章先转 `workflows/sample-chapter.md`；不得直接生成正式全量文稿 |
