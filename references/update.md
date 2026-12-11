# 更新协议

## 1. 原则

1. **先读后写**：任何更新前先读当前文件；不要凭记忆覆盖。
2. **最小变更**：只改需要改的段落/表格行；不因“整理格式”重写整篇。
3. **证据先行**：掌握度变更必须有证据 ID；没有证据不改级别。
4. **用户优先**：用户手改过的内容优先；冲突时问，不静默覆盖。
5. **可审计**：每次重要变更追加 `05_System_Logs/update.log.md`。
6. **可恢复**：覆盖可能手改过的档案前备份到 `05_System_Logs/backups/<timestamp>/`。

## 2. 什么算“重要变更”

- `PROFILE.md`、`OBJECTIVES.md`、`PREFERENCES.md` 的 claim/目标/偏好变化。
- 知识节点的 `mastery`、`prerequisites`、`sources`、`courses` 变化。
- 课程 `status`、`SYLLABUS.md` 章节顺序/来源映射变化。
- 删除/合并节点、重命名课程、改 ID。
- schema 迁移。

普通正文补充（如教学笔记）可以只更新 `updated` 字段；但不要删除用户内容。

## 3. 标准流程

```text
1. 读当前文件（必要时读相关索引/证据）
2. 计算 proposed change
3. 若 config 要求确认：向用户展示 diff/摘要
4. 若覆盖用户可能手改过的文件：备份
5. 写入
6. 追加 update.log.md
7. 校验（frontmatter、ID、链接、路径）
```

## 4. 确认策略

读 `config.yaml`：

- `learning.confirm_profile_updates: true` → 档案变更前给用户看摘要。
- `learning.confirm_mastery_updates: true` → 掌握度变更前逐条/批量确认。
- `learning.record_sessions: true` → 写会话摘要；用户说“不要记录”时覆盖此设置。

即使配置为 `false`，以下仍需确认：

- 删除/合并节点；
- 改 ID；
- 覆盖用户手写内容；
- 把 `inferred` 改成 `verified`；
- 降级掌握度。

## 5. 备份

在覆盖以下文件前，若存在且可能被用户手改过：

- `00_Learner/*.md`
- `01_Knowledge/**/*.md`
- `02_Courses/**/COURSE_INFO.md`、`SYLLABUS.md`

备份到：

```text
05_System_Logs/backups/20261211T201500+0800/
  PROFILE.md
  CHEM-ORG-NS-001.md
```

不必为每次会话/日志备份；只备份“可能丢失用户内容”的覆盖。

## 6. 更新日志

追加到 `05_System_Logs/update.log.md`：

| 时间 | 操作 | 目标 | 变更摘要 | 证据/依据 | Skill 版本 |
|---|---|---|---|---|---|
| 2026-12-11T20:15+08:00 | mastery.update | CHEM-ORG-NS-001 | Level 1→2 | EV-20261211-01 | 0.1.0 |

操作名：

- `profile.update`
- `objective.update`
- `preference.update`
- `mastery.update`
- `node.create` / `node.merge`
- `course.update`
- `config.update`
- `schema.migrate`
- `correction`

规则：

- 只追加，不改历史行。
- 更正用新行 + `correction`，并引用被更正的行/ID。
- 不写敏感全文；用文件名/ID 引用。

## 7. 掌握度更新

1. 收集证据（会话/评估中的 `EV-*`）。
2. 对照 `references/data-model.md` 的证据门。
3. 写建议：当前级别 → 建议级别、依据、置信度、是否 `provisional`。
4. 用户确认后改节点 `mastery`。
5. 更新 `01_Knowledge/INDEX.md` 对应行、`KNOWLEDGE_OVERVIEW.md` 汇总。
6. 追加日志。

禁止：

- 无证据升级；
- 用“用户说懂了”升级；
- 一次会话把 Level 1 直接升到 3；
- 把 `disputed` 节点静默改回正常。

## 8. 档案更新

- `explicit`：用户明确说 → 直接记录，但仍不等于掌握。
- `inferred`：写进 `VALIDATION_REPORT.md`，请用户确认；确认后才改 `explicit`。
- `verified`：必须有诊断/评估证据。
- `disputed`：用户不同意；保留原陈述与用户纠正，暂停使用。

用户纠正时：

1. 在 `VALIDATION_REPORT.md` 的“已纠正”表加一行；
2. 更新相关 claim 状态；
3. 追加 `correction` 日志；
4. 不要删除原推断（保留审计轨迹）。

## 9. 课程/知识库更新

- 新节点：先查 `01_Knowledge/INDEX.md`；同名/同义概念能复用就复用。
- 合并节点：保留一个 ID，另一个标 `superseded` 并链接；更新所有 `courses`/`prerequisites` 引用。
- 删除节点：默认不物理删除；标 `archived`，保留证据。
- 课程改大纲：保留旧 `SYLLABUS.md` 的变更记录（可在 `COURSE_REVIEW` 或日志中）。

## 10. 校验清单

写入后检查：

- [ ] frontmatter 可解析；`schema_version`/`type` 存在。
- [ ] ID 唯一；引用存在。
- [ ] 没有绝对路径泄露（`config.yaml` 源路径除外）。
- [ ] 没有把源资料全文粘进工作区。
- [ ] 掌握度变更都有证据 ID。
- [ ] 日志已追加。
- [ ] 用户手改内容未被覆盖。

## 11. 冲突处理

- 用户说“这不是我”，以用户为准；标 `disputed`，重新诊断。
- 两个证据矛盾：保留双方，标 `disputed`，安排复验。
- 文件被外部修改：先读，不要覆盖；问用户是否合并。
- 配置损坏：报告错误；不要自行重建覆盖；用户确认后再修。
