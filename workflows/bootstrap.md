# Workflow：Bootstrap（创建工作区）

## 何时用

- 当前 cwd 没有 `config.yaml`，用户第一次使用。
- 用户要新建一个独立的学习工作区。
- 用户要把现有目录改造成学习工作区。

不要用它来“修复”一个损坏的 config；损坏走 `maintenance.md`。

## 前置

- 已加载 `learning-system`。
- 能读 `templates/` 与 `references/data-model.md`。

## 步骤

### 1. 定位

检查当前 cwd 是否有 `config.yaml`：

- 有且可解析 → 这是已有工作区；跳到第 6 步校验。
- 有但损坏 → 停止，读 `maintenance.md`，不要覆盖。
- 没有 → 继续。

### 2. 确认工作区路径

问用户：

> “要把当前目录 `<abs cwd>` 作为学习工作区，还是指定另一个目录？”

规则：

- 展示绝对路径。
- 未确认不创建。
- 若目标目录非空且没有 `config.yaml`，警告：“这里已有文件；我只创建缺少的学习目录，不覆盖现有文件。继续吗？”
- 不要默认在 skill 仓库或 skill 安装目录里创建工作区。

### 3. 检查目标

- 目标存在：列出已有内容，判断是否像学习工作区。
- 目标不存在：询问是否创建；用户确认后再创建。
- 不要删除/移动任何现有文件。

### 4. 创建目录

只创建缺失的：

```text
00_Learner/
01_Knowledge/
02_Courses/
03_Learning_History/Sessions/
03_Learning_History/Assessments/
03_Learning_History/Reviews/
04_Generated_Materials/
05_System_Logs/backups/
```

`04_Generated_Materials/` 根目录只放 `MANIFEST.md`；按课程/版本的归档目录（`04_Generated_Materials/<NN>-<课程名>-<YYYY-MM-DD>/<vNN>/`）在首次导出生成物时再创建，不预建旧版目录（如 `Textbooks/`、`Exercises/`、`Study_Guides/`）。

### 5. 写根文件

从模板复制/生成：

- `AGENTS.md` ← `templates/workspace/AGENTS.md`
- `CLAUDE.md` ← `templates/workspace/CLAUDE.md`（可选：只读取 `CLAUDE.md` 的平台用薄入口，导入 `AGENTS.md`）
- `config.yaml` ← `templates/config.yaml`
- `05_System_Logs/initialization.log.md` ← `templates/workspace/INITIALIZATION_LOG.md`
- `05_System_Logs/update.log.md` ← `templates/workspace/UPDATE_LOG.md`
- `03_Learning_History/INDEX.md` ← `templates/workspace/HISTORY_INDEX.md`
- `04_Generated_Materials/MANIFEST.md` ← `templates/workspace/MANIFEST.md`
- `00_Learner/PROFILE.md` ← `templates/learner/PROFILE.md`（`initialization_status: not_started`）
- 其他 learner 文件可先不建，等 initialization 时生成；也可以先建空模板。
- `01_Knowledge/INDEX.md` ← `templates/knowledge/INDEX.md`

不要覆盖已存在文件。已存在就保留，问用户是否合并。

### 6. 校验 config 与源资料

1. 读 `config.yaml`；检查 YAML 可解析、`schema_version`、`source_libraries`。
2. 对每个源资料条目：
   - 解析绝对路径（相对 config 所在目录）。
   - 检查存在、类型、可读。
   - 记录结果；缺失只报告，不创建。
3. 如果用户还没填源资料：允许空列表；提醒之后可在 `maintenance.md` 添加。

### 7. 写日志

`initialization.log.md` 追加：

```markdown
| 时间 | 事件 | 路径/结果 | 备注 |
|---|---|---|---|
| 2026-12-11T20:15+08:00 | workspace.bootstrap | <workspace> | 创建学习目录结构；config 已生成 |
| 2026-12-11T20:16+08:00 | source.validate | TB-001 | OK（只读） |
```

### 8. 下一步

问用户：

> “工作区已建好。要现在做初始化访谈（约 10–12 个问题，可跳过），还是先建课程？”

- 访谈 → `initialization.md`
- 建课 → `course-setup.md`（档案可先 `not_started`）

## 输出

- 工作区目录结构。
- `config.yaml`。
- `AGENTS.md`（可选 `CLAUDE.md`）。
- 日志与索引。
- `PROFILE.md`（`not_started`）。

## 退出标准

- `config.yaml` 可解析。
- 目录结构完整。
- 没有写入任何源资料库。
- 没有覆盖任何既有文件。
- 用户知道下一步。

## 失败处理

| 情况 | 行为 |
|---|---|
| 用户不确定路径 | 先展示 cwd 与候选路径；不要创建 |
| 目标目录是 skill 仓库 | 拒绝；要求独立工作区 |
| 目录无写权限 | 报告；请用户换目录或修权限 |
| 已有 `config.yaml` | 视为已有工作区；不要重建 |
| 已有同名文件 | 保留；询问是否合并，不覆盖 |
| 源资料路径缺失 | 报告；不创建；可继续空列表 |
