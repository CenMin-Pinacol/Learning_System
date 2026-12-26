# Minimal Example Workspace（全虚构）

这是一个**合成示例**，用于展示 `learning-system` 的工作区结构。所有姓名、课程、教材、评估数据都是假的，不对应任何真实学习者。

- 学习者：Alex（虚构）
- 学科：`STUDY`（学习科学，虚构课程）
- 来源：`sources/mini-textbook.md`（本示例原创的迷你教材）
- 课程目录：`02_Courses/01-学习科学-2026-12-11/`（技术 ID `COURSE-STUDY-2026-01`；学习目的：兴趣（示例））
- 节点：`STUDY-META-MEM-001`（检索练习）
- 会话：`SES-20261211-01`

## 用途

1. 作为 `templates/` 的“填好之后长什么样”的黄金样例。
2. 作为测试输入：复制到隔离的测试目录后，可让 Agent 读取并进行一次教学/评估。
3. 不要把它当作真实学习档案；不要在这里写入个人数据。

## 对齐的规范

- 课程目录与人类可读文件标题使用 `<NN>-<课程名>-<YYYY-MM-DD>`；技术 ID（`COURSE-STUDY-2026-01`）保持稳定。
- 每门课在 `COURSE_INFO.md` 记录 `learning_purpose`（本示例为兴趣课，不是应试课）及 `brief_status` / `baseline_status` / `baseline_confirmed` / `sample_status` / `sample_version` / `sample_confirmed`。
- 新流程文件齐备：
  - `02_Courses/01-学习科学-2026-12-11/Assessments/DIAGNOSTIC_TEST.md`（现有水平评估原始记录）
  - `02_Courses/01-学习科学-2026-12-11/Assessments/BASELINE_ASSESSMENT_REPORT.md`（水平评估报告，含局限性声明、暂定结论与用户确认/修改/补充记录）
  - `02_Courses/01-学习科学-2026-12-11/COURSE_BRIEF.md`（课程期望与目的确认单）
  - `02_Courses/01-学习科学-2026-12-11/SAMPLE_REVIEW.md`（样章与阅读风格确认记录）
- 同时提供 `CLAUDE.md` 薄入口（导入 `AGENTS.md`），适配只读取 `CLAUDE.md` 的 Agent。
- `Chapters/CH-01/TEACHING_MATERIAL.md` 按教材体例：目录（锚点）→ 参考书目与文献导读 → 知识概览 → 主体（重组教材）→ 章末复习（含本章略去内容与深入阅读、思考题含 `<details class="answer">` 折叠答案、自测）；附 1 张 AI 绘制示意图（标注“AI 绘制示意”）。
- 自测题与练习拆分为 `QUESTIONS.md`、`EXERCISES.md`。
- 生成物规范（`04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`）：本示例含 `v1/` 样章三件套 Markdown（样章大纲、CH-01 试读本、总结稿）并登记在 `MANIFEST.md`；HTML 双栏阅读页按 `templates/materials/BOOK_PAGE.html` 生成，最小示例省略。

## 不能从示例推出的结论

- 示例里的 Level 2 不是“真实掌握度”；它只是演示证据格式。
- 示例教材是虚构的；页码/章节映射只用于演示。
- 示例不覆盖所有学科、所有评估类型；它只展示最小闭环。
- 示例中的评估报告、确认单与样章记录为虚构示例数据，不代表真实用户；HTML 双栏页与交互回归按 `capabilities/html-reader/README.md` 在真实生成时执行；教材编写规范见 `capabilities/textbook/README.md`。
