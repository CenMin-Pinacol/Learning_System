---
schema_version: 1
id: COURSE-SUBJ-YYYY-NN
type: course
component: info
title: ""
course_no: ""              # 两位序号：01、02...
course_name: ""
start_date: ""             # 首次建课/开始日期 YYYY-MM-DD
file_title: ""             # <NN>-<课程名>-<YYYY-MM-DD>
subject: ""
status: draft              # draft | active | paused | complete | archived
skill_version: 0.1.0
brief_status: draft        # draft | confirmed（COURSE_BRIEF 确认状态）
baseline_status: pending   # pending | in_review | confirmed | declined（建课前现有水平评估与报告确认）
baseline_confirmed: ""     # YYYY-MM-DD；用户确认/修改/补充评估报告后填写
sample_status: pending     # pending | in_review | confirmed | waived
sample_version: ""         # 已确认样章版本，如 v1
sample_confirmed: ""       # YYYY-MM-DD
learning_purpose: ""       # 应试 | 科研 | 兴趣 | 项目 | 工作（每门课单独问）
exam_scope: []             # 应试课：考试章节/范围
exam_format: ""            # 应试课：题型/形式/时长
created: 2026-01-01
updated: 2026-01-01
source_ids: []
primary_source: null
target: ""
---

# Course Info

## 学习目的

- 目的（应试/科研/兴趣/项目/工作）：
- 若应试：考试范围、题型、时长、指定教材：
- 与长期目标的关系：
- 本课程不沿用其他课程的目的；以上由用户逐门确认。

## 课程期望确认

- 确认单：`COURSE_BRIEF.md`（`status: draft | confirmed`，确认日期：）
- 现有水平评估：`Assessments/DIAGNOSTIC_TEST.md`（原始记录）+ `Assessments/BASELINE_ASSESSMENT_REPORT.md`（水平评估报告，用户确认/修改/补充）（`baseline_status: pending | in_review | confirmed | declined`）
- 用户确认的期望与目的要点：

## 样章确认

- 记录：`SAMPLE_REVIEW.md`（`status: in_review | confirmed | waived`；样章开始前本文件 `sample_status` 为 `pending`）
- 已确认样章版本：；确认日期：
- 确认的体例要点：见 `SAMPLE_REVIEW.md`“最终确认的体例要点”

## 课程概述

- 文件标题：`<NN>-<课程名>-<YYYY-MM-DD>`
- 课程名：
- 学科：
- 目标：
- 时间预算：
- 期望深度：

## 来源

| 来源 ID | 标题/版本 | 类型 | 主/辅 | 备注 |
|---|---|---|---|---|
|  |  |  |  |  |

## 范围

- 包含：
- 不包含：
- 先修要求：

## 成功标准

-

## 假设与待确认

-
