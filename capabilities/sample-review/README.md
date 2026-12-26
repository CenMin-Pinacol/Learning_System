# 样章审阅能力（Sample Review）

## 1. 触发与门禁

- 每门课正式生成任何教材 / 考点梳理 / 自测题 / 答案与解析 / 阅读包 / 合订本之前，必须按 `workflows/sample-chapter.md` 先产出样章并获用户**明确确认**；确认结果记入 `02_Courses/<course>/SAMPLE_REVIEW.md`，`COURSE_INFO` 设 `sample_status: confirmed`。
- 用户书面豁免时按 `workflows/sample-chapter.md` 步骤 5 记录（`SAMPLE_REVIEW.status: waived`、`COURSE_INFO.sample_status: waived`）；默认不豁免。
- 每门课单独确认，不沿用其他课程样章结论；确认前不得生成正式全量文稿。
- 样章与正式文稿共用 `vN/` 版本序列（样章占用先序版本，正式另起新版本不覆盖）。

## 2. 样章三件套

1. **样章大纲**：逐章简介（核心问题 / 主要内容 / 学完能做到）+ 章节间联系（前置、承接、跨章呼应）+ 课程主线。
2. **试读本**：中间 1–2 章的完整正文样稿（不是提纲、不是缩水版），按 `capabilities/textbook/README.md` 默认体例执行；深度课程按 `capabilities/textbook/deep-textbook.md` 或课程选定的示例配置（如 `capabilities/textbook/presets/chem-bio-deep.md`）与自查执行；体现正式文风、详略、公式/图示密度、术语中英、来源标注方式；不得编造页码/来源。
3. **总结稿**：正式材料中“总结”的写法与详略示范（章末一页总结 + 课程主线总结示范），用于确认总结的颗粒度、格式与语气。

## 3. 样章 HTML 与交付检查

- 样章大纲 / 试读本 / 总结稿各生成一个 `BOOK_PAGE.html` 双栏内容页（按 `capabilities/html-reader/README.md`：
  左侧固定目录 + 右侧笔记批注区、共用 `reader.css`/`reader.js`，入口用 `INDEX.html`），并完成该能力 §7 交互回归；缺任一侧栏不得交付。
- 试读本思考题/自测答案均用 `<details class="answer">` 折叠（默认收起），HTML 展开后无原始 Markdown。
- 样章 Markdown 可直接阅读；HTML 页面放同版本 `HTML/`，图片放同版本 `assets/` 并在 HTML 中引用 `../assets/...`。
- 选章、版本、反馈维度、迭代/确认、跳过流程以 `workflows/sample-chapter.md` 为准（步骤顺序不变）；样章版本在 `MANIFEST.md` 备注 `样章（待确认）` / `样章（已确认）`。
- 模板：`templates/course/SAMPLE_REVIEW.md`（最终确认体例要点表可按课程内容增补，但不得删除现有通用维度）。
