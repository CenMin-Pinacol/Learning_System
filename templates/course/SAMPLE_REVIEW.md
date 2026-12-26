---
schema_version: 1
id: COURSE-SUBJ-YYYY-NN-SAMPLE
type: course
component: sample_review
course: COURSE-SUBJ-YYYY-NN
created: 2026-01-01
updated: 2026-01-01
status: in_review        # in_review | confirmed | waived
confirmed_version: ""    # 已确认的样章版本，如 v1；waived 留空
confirmed: ""            # YYYY-MM-DD
skill_version: 0.1.0
sources: []
---

# Sample Review（样章与阅读风格确认）

> 用途：记录每门课正式生成文稿前的样章版本、用户反馈与最终确认的体例要点。正式文稿必须沿用本页“最终确认的体例要点”。
>
> 状态说明：`in_review` 审核中；`confirmed` 已确认（填写 `confirmed_version` 与 `confirmed`）；`waived` 用户书面豁免（`confirmed_version`、`confirmed` 留空，在“用户确认”记录授权原话与日期，并将 `COURSE_INFO.sample_status` 设为 `waived`）。

## 选章

- 试读章节：CH-xx（或 CH-xx–xx）
- 选择理由：（中间章 / 覆盖主要文体与难度 / 用户指定）

## 版本记录

| 版本 | 日期 | 样章文件 | 用户反馈 | 修改要点 | 结论 |
|---|---|---|---|---|---|
| v1 |  | 样章大纲 / 试读本 / 总结稿 |  |  | 待确认 / 修改后再审 / 已确认 |

## 最终确认的体例要点

| 维度 | 确认结果 |
|---|---|
| 大纲与章节叙事 |  |
| 正文结构 |  |
| 文风与语气 |  |
| 详略与篇幅 |  |
| 公式 / 推导深度 |  |
| 图示与表格 |  |
| 术语与中英比例 |  |
| 来源标注 |  |
| 总结稿形态 |  |
| 自测题风格（若适用） |  |
| HTML 阅读页（双栏目录/笔记、折叠答案、图示） |  |
| 其他（可按课程内容增补维度，如证明严格度/文本依据/论证/案例/实践作品等） |  |

## 用户确认

- 确认版本：
- 确认日期：
- 用户原话要点：
- 是否豁免样章：否（默认）/ 是（将 `status` 设为 `waived`，并在此记录授权原话与日期）

## 未解决 / 后续观察

-
