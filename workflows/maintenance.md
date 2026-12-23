# Workflow：Maintenance（配置、迁移、升级）

## 何时用

- 改语言/时区/学习偏好/评估阈值。
- 添加/移除/改源资料路径。
- 移动工作区、换电脑、备份/恢复。
- Skill 升级导致 schema 变化。
- 修复损坏的 `config.yaml`。

## 原则

- 先读后写；不覆盖用户内容。
- 改配置前备份 `config.yaml`。
- 移动工作区时保留相对路径；源资料路径可能要重写。
- 不删除学习记录；用 `archived`/`superseded`。
- 迁移前先读 `CHANGELOG.md` 与 `references/data-model.md`。

## 1. 改配置

1. 读 `config.yaml`。
2. 展示将要改的字段（旧值 → 新值）。
3. 用户确认后写入。
4. 校验 YAML、路径、枚举值。
5. 追加 `update.log.md` 的 `config.update`。
6. 如果改了语言/时区，提醒后续生成文件使用新设置；旧文件不强制重写。

## 2. 添加/移除源资料

1. 读 `source_libraries`。
2. 新增：分配唯一 ID（`TB-`/`PP-`/`NT-`），校验路径。
3. 移除：先检查是否被课程/节点引用；有引用则先改引用或标 `archived`。
4. 不移动/删除源文件本身。
5. 更新 `config.yaml`；追加日志。

## 3. 改源路径（文件搬家）

1. 让用户确认新路径。
2. 校验新路径存在/可读。
3. 更新 `config.yaml`。
4. 检查课程 `Sources/TEXTBOOK_MAP.md` 是否引用旧路径；更新为来源 ID（推荐）或新路径。
5. 追加日志。

## 4. 移动/复制工作区

1. 复制整个工作区目录（含 `config.yaml`、所有数据）。
2. 若源资料用相对路径，确认相对关系仍成立；否则改绝对路径。
3. 在新位置打开会话；bootstrap 应识别已有 `config.yaml`，不要重建。
4. 检查当前平台的 skill 安装副本/junction/symlink 是否仍指向 skill；必要时按 `INSTALL.md` 重建。
5. 旧工作区保留一段时间，确认无误后再归档。

## 5. 备份/恢复

备份：

- 至少备份 `00_Learner/`、`01_Knowledge/`、`02_Courses/`、`03_Learning_History/`、`config.yaml`。
- 大导出物（`04_Generated_Materials/`）可选。
- 可以用工作区 git；也可以 zip。

恢复：

1. 恢复到新目录。
2. 检查 `config.yaml` 路径。
3. 检查文件完整性（frontmatter/索引）。
4. 不要覆盖现有工作区；先并存验证。

## 6. Schema 迁移

1. 读 `CHANGELOG.md` 与当前 `schema_version`。
2. 找出需要迁移的文件类型。
3. 先备份。
4. 逐类迁移：补字段、改枚举、更新 ID 引用。
5. 更新 `schema_version`、`skill_version`。
6. 校验 frontmatter/链接/ID。
7. 追加 `schema.migrate` 日志。
8. 迁移不成功时回滚备份；不要半迁移状态继续教学。

## 7. 修复损坏的 config

1. 报告具体错误（YAML 行/字段）。
2. 读现有内容；不要直接覆盖。
3. 给出修复建议/最小重建方案。
4. 用户确认后写；先备份损坏文件为 `config.yaml.broken-<timestamp>`。
5. 校验；追加日志。

## 8. 升级 skill

1. 备份工作区。
2. 替换当前平台的 skill 安装副本（或更新 junction/symlink 目标）；平台路径见 `INSTALL.md`。
3. 读新 `CHANGELOG.md`；如有 schema 变化，走迁移。
4. 运行一次 bootstrap 校验（已有 config 不应重建）。
5. 抽查一个课程/节点/会话能否正常读取。
6. 追加日志。

注意：`CHANGELOG.md` 中未发布的改动在 `## Unreleased` 下；版本号只在发布/上传时统一修改（见 `references/quality-gates.md` 发布前检查）。

## 9. 卸载

- 删除 skill 安装副本/junction/symlink；**不要删除工作区**。
- 工作区数据仍可读；只是没有 skill 指令。
- 重新安装后可继续使用。

## 退出标准

- 配置可解析，路径可读。
- 数据未丢失；变更可审计。
- 迁移后 frontmatter/链接/ID 校验通过。
- 用户知道如何回滚。

## 失败处理

| 情况 | 行为 |
|---|---|
| 新路径不可读 | 不写入；保留旧配置 |
| 迁移中途失败 | 停止；用备份回滚；报告 |
| 用户不确定 | 先复制/备份；不要在原文件上试 |
| 源资料被课程引用 | 先改引用再移除；不要留悬空 ID |
