# Capabilities（可选能力模块）

## 1. 定位

`capabilities/` 存放**按用户需求加载的任务能力**（例如生成教材、渲染 HTML 阅读页、生成习题等），不存放学科 Profile，也不替代 `references/` 的核心学习协议或 `workflows/` 的工作流。

- **核心协议（`references/`）**：学习者模型、诊断/评估、教学互动、证据与更新、资料接入、通用质量门；任何学习任务都适用。
- **工作流（`workflows/`）**：任务步骤、顺序与确认门禁保持不变；能力模块只提供该流程需要的编写规范、模板说明和质量检查。
- **能力模块（`capabilities/`）**：只在对应任务被触发时加载；不要求每门课程、每次会话调用全部能力。
- **课程内容约定**：具体课程的内容要求（体例、详略、插图、输出物等）来自该课程的 `COURSE_BRIEF.md`、`SAMPLE_REVIEW.md` 与源资料，不使用预设学科模板。

## 2. 能力加载规则

1. **按任务触发，不按学科选择**：没有“选择数学/文科/理科 Profile”步骤；由用户意图、课程内容与输出需求决定加载哪个能力。
2. **纯学习/讨论不加载写作能力**：用户只问概念、做练习、讨论或整理知识时，只加载核心教学协议与相关节点，不加载教材/HTML/样章规范。
3. **最小加载**：生成教材时才加载 `textbook`；需要 HTML 时才加载 `html-reader`；需要参考文献导读/插图/习题时分别加载对应能力。
4. **工作流与门禁优先**：建课流程（`workflows/course-setup.md`）、三轮访谈与三道确认门（水平评估报告、`COURSE_BRIEF`、样章）以及生成物归档规则不因能力拆分而改变；能力文档只定义“做了什么、按什么标准做”。
5. **课程内容约定优先于能力默认值**：能力默认值保证可用与一致性；`COURSE_BRIEF.md` / `SAMPLE_REVIEW.md` 中用户确认的课程级约定（内容体例、插图规则、输出规则等）优先适用，但不得违反核心安全/真实性/版权/结构底线。

## 3. 现有能力清单

| 能力 | 触发场景 | 文档 | 依赖/说明 |
|---|---|---|---|
| `textbook` | 生成/修订教材、讲义、考点梳理、试读本等正文内容 | `capabilities/textbook/README.md` | 引用 `reference-guide`、`figures-formulas`、`exercises`、`html-reader`、`sample-review`（按输出需要） |
| `html-reader` | 生成 HTML 阅读页、Index、全课程合订本 | `capabilities/html-reader/README.md` | 纯展示与阅读能力，独立于学科；模板在 `templates/materials/` |
| `sample-review` | 正式全量教材/阅读包前的样章审阅 | `capabilities/sample-review/README.md` | 与 `workflows/sample-chapter.md` 配合；工作流步骤不变 |
| `reference-guide` | 参考书目与文献导读 | `capabilities/reference-guide/README.md` | 与 `Sources/REFERENCE_MAP.md` 配合 |
| `figures-formulas` | 插图、公式、图表、结构式/几何图/数值图等 | `capabilities/figures-formulas/README.md` | 规则可按课程内容约定选择（密度/来源/工具等） |
| `exercises` | 自测题、习题、答案与解析 | `capabilities/exercises/README.md` | 与 `QUESTIONS.md` / `EXERCISES.md` 模板配合 |

> 说明：以上是当前已有实际内容的能力；不预建空模块。未来如实际需要证明训练、文本分析、案例研究、项目学习、考试复习等能力，再按第 4 节契约新增。

## 4. 能力契约模板（新增能力时使用）

```markdown
# <能力名>

## 触发条件
- 用户明确要求… / 工作流需要…（写明何时加载、何时不加载）

## 输入
- COURSE_BRIEF / SAMPLE_REVIEW / 源资料 / 学习目标 / 其他能力输出

## 默认规则与可配置项
- 默认值：
- 可按课程内容约定覆盖的选项：

## 依赖
- 依赖哪些能力/模板/核心协议

## 输出与交付检查
- 产出物位置（遵循既有归档命名）
- 质量检查清单
- 与工作流门禁的关系（不改步骤/顺序）
```

## 5. 与工作流的关系

- `workflows/*.md` 的文件名、步骤顺序、确认门禁与输出格式保持现有约定。
- 需要产物的步骤改为引用对应能力文档（例如生成教材引用 `capabilities/textbook/`，生成 HTML 引用 `capabilities/html-reader/`），不改变流程逻辑。
- 课程级内容选择（如是否生成教材、插图规则、输出格式、HTML/Index/合订本等）记在课程 `COURSE_BRIEF.md` 与 `SAMPLE_REVIEW.md` 中，作为可选偏好而非强制学科模板。
- 不得把某一学科/某一次课程的深度示例（如 `capabilities/textbook/presets/chem-bio-deep.md`）当作所有课程的必选要求。
