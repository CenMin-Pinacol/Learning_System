# Install — 跨平台安装说明

`learning-system` 是一个纯 Markdown 的 Skill 文件夹：一个 `SKILL.md`（frontmatter 仅 `name` + `description`）加 `references/`、`workflows/`、`capabilities/`、`templates/`、`examples/`。没有运行时依赖、后台服务或专有 API。

## 1. 安装前置检查

- [ ] `SKILL.md` 可读；frontmatter 只有 `name: learning-system` 与非空 `description`（≤500 字符）。
- [ ] 整个 `Learning_System/` 目录保持完整（资源都用相对路径，从 `SKILL.md` 所在目录解析）。
- [ ] 学习工作区是 skill 仓库之外的**独立目录**（不要把工作区建在 `Learning_System/` 内部）。

## 2. 平台与安装位置

把本仓库的 `Learning_System/` 目录以 `learning-system` 为名复制或链接到目标 skill 根目录：

| 平台 / 约定 | 项目级（推荐） | 用户级 | 状态 |
|---|---|---|---|
| 共享约定（`.agents`） | `<workspace>/.agents/skills/learning-system/` | `~/.agents/skills/learning-system/` | DSH 已确认扫描该位置；其他 Agent 视其是否支持 `.agents` 约定 |
| DeepSeek Harness（DSH） | `<workspace>/.dsh/skills/learning-system/` | `~/.dsh/skills/learning-system/` | 已在 0.2.2-rc.5 验证发现/加载（T1） |
| Claude Code | `<workspace>/.claude/skills/learning-system/` | `~/.claude/skills/learning-system/` | 按 Claude Code 公开的 Agent Skills 约定编写，未在本机验证 |
| Qoder | 通过 Qoder 的本地 Skill 归档（`.zip` / `.skill`）安装入口导入，或按 Qoder 文档指定的 skill 目录放置 | 同左 | 未验证 |
| 其他支持 Agent Skills 的 Agent | 以 `<skill-root>/learning-system/SKILL.md` 形式放置，具体根目录查阅对应文档 | — | 通用约定 |

说明：

- 不同平台对 “project root” 的定义不同（有的取会话 cwd，有的取最近的 `.git` 祖先）。把**工作区根目录**作为会话 cwd 打开最稳妥。
- 用户级安装在任何目录都可见，但 skill 仍需知道当前学习工作区；v1 建议项目级安装 + 工作区 `AGENTS.md`。

## 3. 安装方式

### 方式 A：脚本安装（推荐）

Windows PowerShell（目录 junction，或复制）：

```powershell
powershell -File scripts\install.ps1 -WorkspaceRoot <workspace> -Platform agents -Mode junction
# Platform: agents | claude | dsh；Mode: junction | copy；加 -Force 覆盖已有安装
# 也可用 -SkillsRoot <dir> 直接指定 skill 根目录
```

macOS / Linux（symlink，或复制）：

```bash
bash scripts/install.sh <workspace> agents symlink
# 平台: agents | claude | dsh；模式: symlink | copy；末尾加 -f 覆盖已有安装
```

说明：Windows 上优先用 `install.ps1`（junction 不需要管理员权限/开发者模式）；macOS/Linux 用 `install.sh` 的 symlink。个别 Windows 环境的 Git Bash 创建 symlink 受限，同样建议用 PowerShell 脚本。

### 方式 B：手动复制

把整个 `Learning_System/` 目录复制为 `<skill-root>/learning-system/`（例如 `<workspace>/.agents/skills/learning-system/`）。分发/复制时可以不含 `.git`。

### 方式 C：手动链接（开发期推荐，避免复制漂移）

Windows（PowerShell）：

```powershell
New-Item -ItemType Junction `
  -Path "<workspace>\.agents\skills\learning-system" `
  -Target "<repo>\Learning_System"
```

macOS / Linux：

```bash
ln -s "<repo>/Learning_System" "<workspace>/.agents/skills/learning-system"
```

## 4. 工作区入口文件

装好 skill 之后，在工作区根目录准备入口文件：

- `AGENTS.md` ← 复制 `templates/workspace/AGENTS.md`（跨工具通用）。
- `CLAUDE.md` ← 复制 `templates/workspace/CLAUDE.md`（可选；仅给只读取 `CLAUDE.md` 的 Agent，如 Claude Code 的薄入口，内容导入 `AGENTS.md`）。

## 5. 权限与只读边界

- 源教材/论文/笔记只读是 skill 的硬规则，但真正强制依赖平台权限：建议在 Agent 平台里把源资料目录设为禁止写入/只读，或在操作系统层设为只读。
- `config.yaml` 的 `safety` 字段是行为约定，不是 OS 级强制。

## 6. 升级与卸载

按 `workflows/maintenance.md`：备份工作区 → 替换 skill 安装副本（或更新 junction/symlink 目标）→ 读 `CHANGELOG.md` → 校验。卸载即删除安装副本/链接，**不要删除学习工作区**。

## 7. 验证状态

| 平台 | 发现/加载 | 说明 |
|---|---|---|
| DSH 0.2.2-rc.5 | 通过（T1） | 目录出现 `learning-system`，加载返回正文 + base directory |
| 其他平台 | 待验证 | 复用 skill 的 T1–T14 测试矩阵逐平台补测 |
