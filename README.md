# Learning System

一个可迁移的个人学习 Skill：把“学习者档案、知识诊断、课程、教学、评估、证据更新”做成一套纯 Markdown 协议，Skill 与用户数据完全分离。

- Skill 标识：`learning-system`
- 显示名：Learning System
- 版本：0.1.0
- 数据 schema：1
- 适用 Harness：DeepSeek Harness 0.2.2-rc.5（按 skill 文件系统约定编写）

## 它解决什么问题

- 新用户第一次使用时，通过访谈建立 Learner Profile，而不是让 Agent 猜。
- 学习者说“我学过”不等于“已掌握”；掌握度必须有证据。
- 教材、论文、笔记只读；所有生成物留在学习工作区。
- 同一门课可以整合多本教材；知识点跨课程复用，不重复创建。
- 换一个用户、换一个学科、换一本教材，Skill 不需要改。

## 不做什么

- 不代写作业、不伪造学习记录。
- 不强制每次提问都走完整教学流程。
- 不依赖 Zotero、Obsidian、向量数据库或 PDF 解析服务；这些是可选接入。
- 不是常驻服务：没有“安装后自动运行”的后台任务。

## 安装

### 方式 A：工作区本地安装（推荐）

把整个 `Learning_System/` 目录复制到学习工作区：

```text
<workspace>/.dsh/skills/learning-system/
```

开发时可以用 Windows directory junction，避免复制漂移：

```powershell
New-Item -ItemType Junction `
  -Path "<workspace>\.dsh\skills\learning-system" `
  -Target "<path>\Learning_System"
```

然后确保工作区根目录有 `AGENTS.md`，内容见 `templates/workspace/AGENTS.md`。把工作区根目录作为会话 cwd 打开；否则 `.dsh/skills` 与 `AGENTS.md` 可能不在 project root 链上。

**不要把学习工作区建在 `Learning_System/` 仓库内部。** 该仓库自带 `.git`，会话 cwd 在它内部时 project root 会变成 `Learning_System/`，工作区的 `.dsh/skills` 就不会被扫描。学习工作区应是 skill 仓库之外的独立目录。

### 方式 B：用户级安装

复制到 `~/.dsh/skills/learning-system/`。这种方式在任意 cwd 都可见，但 Skill 仍需要知道当前学习工作区；v1 建议配合工作区 `AGENTS.md` 和“打开工作区根目录”使用。

## 第一次使用

1. 在空的学习工作区打开会话。
2. 对 Agent 说“开始学习”或“帮我初始化学习系统”。
3. Agent 应加载 `learning-system`，执行 `workflows/bootstrap.md`：确认工作区、生成目录、写 `config.yaml`。
4. 填写/确认源教材、论文、笔记路径；Agent 校验路径，但不会创建或修改这些目录。
5. 进入 `workflows/initialization.md`：访谈、初步诊断、生成五件套档案。
6. 用户可以逐条纠正 Agent 的推断；纠正写入 `VALIDATION_REPORT.md`。

## 日常使用

| 你说 | Agent 应做什么 |
|---|---|
| “继续学第三章” | 读档案/课程/节点/最近会话，按 adaptive 教学 |
| “直接告诉我什么是 X” | direct 回答；不强行展开 |
| “用苏格拉底式问我” | socratic 问题阶梯 |
| “帮我建一门课，用这两本教材” | course-setup；读目录、建大纲、做前置诊断 |
| “考我这一章” | chapter-review；按蓝图评估、产出证据 |
| “总结这门课，下一步学什么” | course-review |
| “我不想记录这次” | 不写会话/证据/日志 |
| “换个教材库路径” | maintenance；校验新路径，不移动源文件 |

## 工作区结构

```text
My_Learning_Workspace/
├── AGENTS.md
├── config.yaml
├── 00_Learner/            # 档案、目标、偏好、总览、验证报告
├── 01_Knowledge/          # 原子知识节点 + 索引
├── 02_Courses/            # 课程、章节、教材映射、评估
├── 03_Learning_History/   # 会话、评估、复习（按时间）
├── 04_Generated_Materials/# 生成物：<课程标题>/v1、v2… + MANIFEST
└── 05_System_Logs/        # 初始化日志、更新日志、备份
```

各目录的详细含义见 `references/architecture.md`。

## 设计原则

1. 通用能力与个人数据分离。
2. 教学逻辑与学科内容分离。
3. 原始资料与 AI 生成内容分离。
4. 掌握度必须有证据；一次正确回答不等于掌握。
5. 优先简单 Markdown；外部接口可选。
6. 用户可纠正 Agent 的推断；纠正是正常流程，不是失败。
7. 源资料只读；生成物只写工作区。
8. 每门课开始前单独确认学习目的（应试/科研/兴趣/项目/工作）；不把一门课的目标套用到另一门课。
9. 课程目录与人类可读文件标题使用 `<NN>-<课程名>-<YYYY-MM-DD>`；技术 ID 另行保留。
10. 所有生成物归档到 `04_Generated_Materials/<课程标题>/<vNN>/`；旧版本不覆盖、不散落。

## 已知限制

- Skill 不会自动运行；需要被加载或用户显式 `/learning-system` 调用。
- `permissions` / `safety` 配置是行为约定，不是 OS 级强制；真正边界靠 DSH sandbox/permission preset。
- PDF 解析取决于运行时可用工具；不可用时降级为目录/页码/笔记/页面图像。
- 不内置 Zotero/Obsidian 专有接口；可先把它们的资料导出为 Markdown/PDF/文件路径。
- v1 一个工作区一个学习者；多学习者请用多个工作区。
- 评估中的主观题/数学推导可能需要用户复核；Agent 应标注不确定，而不是硬判。

## 目录导航

- `SKILL.md`：模型入口（路由 + 硬规则）
- `references/`：稳定协议与 schema
- `workflows/`：具体任务步骤
- `templates/`：可复制模板
- `examples/minimal-workspace/`：全虚构示例
- `CHANGELOG.md`：版本记录

## 许可

暂未添加开源许可证；在决定分享方式前按私有项目处理。
