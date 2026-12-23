---
schema_version: 1
type: index
created: 2026-01-01
updated: 2026-01-01
status: active
skill_version: 0.1.0
sources: []
---

# Learning History Index

| 日期 | 类型 | ID | 课程 | 主题 | 关键结果 | 文件 |
|---|---|---|---|---|---|---|
| 2026-01-01 | session | SES-20260101-01 | COURSE-SUBJ-2026-01 | <topic> | <result> | `Sessions/SES-20260101-01.md` |
| 2026-01-01 | assessment | ASM-20260101-01 | COURSE-SUBJ-2026-01 | <chapter> | partial | `Assessments/ASM-20260101-01.md` |
| 2026-01-01 | review | REV-20260101-01 | COURSE-SUBJ-2026-01 | <chapter> | <next> | `Reviews/REV-20260101-01.md` |

读取规则：先读本索引 + 最近 3 条，不要全量扫描。
