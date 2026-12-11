# Workflow：Chapter Review（章节评估）

## 何时用

- 用户说“考我这一章/做章节测验/复习评估”。
- 课程计划到达章节检查点。
- 用户要求复验某个 `stale`/`disputed` 节点。

## 前置

- 课程 `status: active`。
- 已读 `LEARNING_OBJECTIVES.md`、章节 `OUTLINE.md`、相关节点。
- 已读 `references/assessment.md` 与 `references/data-model.md`。

## 步骤

### 1. 定范围与条件

问用户（一次问清）：

- 范围：本章全部/指定小节/指定节点。
- 时长：30/45/60 分钟。
- 条件：闭卷/开卷、是否限时、是否允许提示。
- 题型偏好：解释/推导/解题/混合。

默认：闭卷、不限时、混合题型。

### 2. 写蓝图

按 `references/assessment.md`：

- 目标 → 题目 → 证据类型 → 权重。
- 覆盖概念、解释、应用；Level 3/4 目标加推导/迁移。
- 不出与目标无关的偏题。

给用户看蓝图（可简短）：

```markdown
本次覆盖：
1. 解释 SN1/SN2 差异（explanation）
2. 推导 rate law（derivation）
3. 判断新反应机理（problem）
```

### 3. 出题与作答

- 一次一题或整卷，按用户偏好。
- 不提前给答案；不暗示。
- 记录用户原话/步骤；不要替用户补全。
- 用户卡住：按条件决定是否给提示；记录“用了提示”。

### 4. 评分

用 rubric：

- 概念/步骤/粗心/前置缺口/题意误解/表达问题。
- 主观题给维度评分；不确定标“需复核”。
- 不因为一个错误否定整体；看证据分布。

### 5. 产出证据

为每个评分项写 `EV-*`：

```yaml
- evidence_id: EV-20261211-02
  type: derivation
  result: partial
  conditions: closed-book
  session_id: ASM-20261211-01
  note: "机理正确；速率方程漏了稳态近似"
```

### 6. 掌握度建议

- 按节点列：当前 → 建议 → 依据 → 置信度。
- 遵守证据门：无证据不升级；Level 3/4 需 2 条独立证据；单次优秀 `provisional`。
- 用户确认后更新节点、索引、总览、日志。

### 7. 写文件

- `03_Learning_History/Assessments/ASM-*.md`
- `02_Courses/<course>/Chapters/CH-NN/REVIEW.md`
- `03_Learning_History/Reviews/REV-*.md`（可选，章节复习快照）
- `05_System_Logs/update.log.md`

### 8. 收尾

- 告诉用户：哪些目标达成、哪些没达成、下一步补什么。
- 安排复验：失败/`provisional` 节点在 2–7 天后复验。
- 不公开成绩；除非用户要求导出。

## 输出

- 评估记录（题目/作答/rubric）。
- 证据 ID。
- 掌握度建议/更新。
- 章节复习与下一步。

## 退出标准

- 每条掌握度变更都有证据 ID。
- 评估条件已记录。
- 用户知道结果与下一步。
- 没有伪造/代替用户作答。

## 失败处理

| 情况 | 行为 |
|---|---|
| 用户不想考试 | 改为“检查理解”的轻量问答；不写正式评估 |
| 题目太难/太易 | 调整难度；记录调整；不要用偏题凑分 |
| 评分不确定 | 标“需复核”；给 rubric 依据；不硬判 |
| 用户争议 | 标 `disputed`；保留双方；复验 |
| 证据不足 | 保持原级别；安排补测 |
