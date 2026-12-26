# 习题与自测能力（Exercises & Self-test）

## 1. 触发

- 用户要求生成自测题、习题、答案与解析、章节练习时；教材能力输出“自测题与解析”时。
- 纯教学对话中的口头检查题不需要调用本能力生成文件。

## 2. 规则

- **题答分离**：正式版 `自测题_vN` 与 `答案与解析_vN` 分开成文件（命名遵循 `<file_title>[_<章节|范围>]_<用途>_v<NN>`）；HTML 阅读版可内嵌并折叠答案，或链接独立自测页（独立页同样用 `BOOK_PAGE` 双栏）。
- **答案折叠（强制）**：思考题/习题/自测题的参考答案与解析一律用 `<details class="answer"><summary>…</summary>…</details>`（默认收起、点击展开；Markdown 源稿同样保留）。转换为 HTML 时 `details` 内 Markdown 必须正常解析（`markdown="1"` 或拆块单独转换后嵌回），不得显示原始 `**` 等语法。
- **题目设计**：围绕课程目标/章节目标设计；覆盖理解、应用、分析/迁移等（类型与比例可按课程目标自定义，模板 `QUESTIONS.md` 的 `recognition/explanation/application/derivation/transfer` 仅为示例）；难度可分层（基础/常规/变式/迁移）；答案与解析能回查依据。
- **来源与版权**：标注题目来源（教材习题/自编/变式/文献）；不大量复制受版权保护原题；答案与解析保持独立表达。
- **错误与反馈**：用户做错时记录错误类型与条件（见 `references/assessment.md`）；生成材料中的错误类型维度按课程目标/评估标准定义。
- **模板**：`templates/course/QUESTIONS.md`（检查理解/苏格拉底问题）、`templates/course/EXERCISES.md`（练习/项目）；可按课程内容增补题型与维度，不删除通用字段。
- **与教材/HTML 配合**：章末复习中的思考题/自测与解析遵循 `capabilities/textbook/README.md` 的章末顺序；HTML 页面按 `capabilities/html-reader/README.md` 双栏生成并做交互回归。
- **可配置项**：题型、题量、难度、是否提供答案/提示、是否分层、是否双语；记录在 `COURSE_BRIEF.md` / `SAMPLE_REVIEW.md`。
