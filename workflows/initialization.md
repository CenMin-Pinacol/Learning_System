# Workflow：Initialization（初始化访谈与档案）

## 何时用

- 新工作区 bootstrap 后。
- 用户说“完善档案/更新目标/重新诊断”。
- `PROFILE.md` 的 `initialization_status` 是 `not_started` / `in_progress` / `partial`。

## 前置

- 工作区已存在，`config.yaml` 可解析。
- 已读 `references/interview.md` 与 `references/diagnosis.md`。
- 已读现有 `00_Learner/PROFILE.md`（若有）。

## 步骤

### 1. 读状态

读 `PROFILE.md` frontmatter：

- `not_started` → 从头开始。
- `in_progress` / `partial` → 问用户从哪一部分继续；不要重复已确认的问题。
- `complete` → 问用户要更新哪一部分（目标/偏好/诊断）。

### 2. 选本次范围

单次不超过 12 题，建议：

- 第一次：背景 3 + 目标 2 + 偏好 2 + 诊断 3 = 10 题左右。
- 后续：只补未完成/用户想改的部分。

告诉用户：

> “这次我会问大约 8–10 个问题，可以随时跳过或停止。”

### 3. 访谈

按 `references/interview.md`：

- 一次一题。
- 用户回答后，用一句话复述确认。
- 不打断、不连续追问隐私。
- 记录：原话要点、`explicit/inferred`、依据。

### 4. 初步诊断（可选）

按 `references/diagnosis.md`：

- 用户指定 1 个学科。
- 3–5 个递进问题。
- 不普查所有学科；不把诊断变成考试。
- 记录证据（可在 `VALIDATION_REPORT.md` 的“诊断记录”）。

### 5. 生成/更新文件

从 `templates/learner/` 生成/更新：

- `PROFILE.md`
- `OBJECTIVES.md`
- `PREFERENCES.md`
- `KNOWLEDGE_OVERVIEW.md`
- `VALIDATION_REPORT.md`

规则：

- 用户明确说的 → `explicit`；推断 → `inferred` + 依据；诊断验证 → `verified` + 证据 ID。
- 不确定 → `unknown`，不要编造。
- `VALIDATION_REPORT.md` 必须列出“我可能推断错的地方”。
- `initialization_status`：
  - 访谈完成、用户已确认 → `complete`
  - 有可用档案但诊断/部分问题未完成 → `partial`
  - 访谈中断 → `in_progress`

### 6. 用户确认

给用户看摘要（不是整篇文件）：

```markdown
我记录了：
- 目标：...
- 偏好：...
- 我推断的：...
- 我还不确定的：...
请逐条纠正；我会写进 VALIDATION_REPORT.md。
```

用户纠正时：

- 在 `VALIDATION_REPORT.md` 的“已纠正”表加一行。
- 更新相关 claim 状态。
- 追加 `05_System_Logs/update.log.md` 的 `correction` 行。

### 7. 写日志

`initialization.log.md` 追加阶段记录；`update.log.md` 追加档案变更。

### 8. 结束

告诉用户：

- 档案当前状态（`partial`/`complete`）。
- 下一步：建课程 / 开始学习 / 继续补诊断。
- 强调：`partial` 不阻塞学习。

## 输出

- 五件套文件。
- `VALIDATION_REPORT.md` 的推断/纠正记录。
- `initialization_status` 更新。
- 日志。

## 退出标准

- 五个文件存在且 frontmatter 可解析。
- 用户看过验证报告。
- 没有把推断写成事实。
- 没有编造用户背景。
- 状态与实际情况一致。

## 失败处理

| 情况 | 行为 |
|---|---|
| 用户不想做访谈 | 标 `not_started`/`partial`；允许先建课；不强迫 |
| 用户拒绝诊断 | 标 `unknown`；用教学中的检查题补 |
| 用户回答矛盾 | 记录双方；标 `disputed`；下次澄清 |
| 用户情绪受挫 | 停止追问；回到能答的问题；改天继续 |
| 已有档案冲突 | 先读；问用户保留哪版；不要覆盖 |
