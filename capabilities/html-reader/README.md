# HTML 阅读页能力（HTML Reader）

## 1. 定位与触发

- **独立展示与阅读能力**：与具体学科、教学方式无关；只负责把教材/试读本/考点梳理/自测题/答案与解析等内容渲染为可通过浏览器阅读、批注的 HTML 页面。
- **触发**：用户要求生成 HTML 阅读页、HTML 阅读包、双栏阅读页、Index 或合订本时；教材能力需要输出 HTML 时调用。
- **不触发**：纯 Markdown/笔记/对话教学不加载本能力。
- **工作流不变**：样章与正式生成的工作流、门禁、归档命名不变；本文件只规定页面结构、模板与交付检查。

## 2. 核心强制要求

1. **每个 HTML 内容页必须使用 `templates/materials/BOOK_PAGE.html` 生成**，同时具备：
   - 左侧固定目录侧边栏 `#toc-sidebar`；
   - 右侧笔记批注栏 `#notes-sidebar`；
   - 中间只读正文 `#article`。
   缺任一侧栏不得交付；样章同样适用。
2. **Index 是必需入口**：每个生成版本的 `HTML/index.html` 使用 `templates/materials/INDEX.html` 生成，作为全部内容页入口；Index 本身默认不需要左右侧边栏。Index 的具体版式/主题可由用户自定义（见 §5），但必须存在且导航完整可达。
3. **共用同目录文件**：同一 `HTML/` 目录放各内容页、`index.html`、`reader.css`（来自 `templates/materials/reader.css`）、`reader.js`（来自 `templates/materials/reader.js`）；图片放同版本 `../assets/`，页面引用 `../assets/...`。
4. **不得移除** `reader.css` / `reader.js` / MathJax，不得修改约定 ID；主题色在 `reader.css` / `index.html` 的 `:root` 变量调整（默认蓝色 `--accent:#1d5fa8`）。

## 3. 内容页模板结构与行为（`BOOK_PAGE.html`）

模板占位符：`{{PAGE_TITLE}}`、`{{BOOK_TITLE}}`、`{{CONTENT}}`、`{{EXTRA_HEAD}}`、`{{FOOTER_NOTE}}`。

### 3.1 强制结构

1. 左侧 sticky `#toc-sidebar` > `#toc-nav`：`reader.js` 从正文 `h2/h3` 自动生成目录（跳过 `<details>` 内标题与“目录/版本说明”）；随滚动高亮当前小节；H2 条目加粗大字号、H3 细字缩进；窄屏/打印降级。正文仍保留自带目录（§4）。
2. 中间 `#article`：必须设 `contenteditable="false"`、`aria-readonly="true"`、`spellcheck="false"`；`reader.js` 再拦截 `beforeinput` / `paste` / `drop`。正文只读防误改；选择、高亮、批注不受影响。
3. 右侧 sticky `#notes-sidebar`（窄屏用 `#notes-toggle` 抽屉）：5 色高亮（黄/蓝/绿/粉/紫，默认黄，`input[name="highlight-color"]`）；批注输入框；`#btn-highlight`（高亮并添加批注）；`#btn-add-note`（仅添加页面普通笔记，不依赖选区）；计数、导出 Markdown、清空、批注卡片列表；打印隐藏侧栏与高亮底色。
4. 顶栏 `.topbar`：返回 `index.html` 链接、书名/页名/“正文只读”提示、`#notes-toggle`；页脚 `<footer>`（`{{FOOTER_NOTE}}` 额外说明 + 默认说明）。

### 3.2 笔记系统行为（由 `reader.js` 提供，重写脚本时须保持同等能力）

- **高亮与颜色**：划词 → 选颜色 → 可选写首条批注 → “高亮并添加批注”；颜色随高亮保存（`<mark class="user-highlight hl-…" data-color="…">`），正文与卡片颜色同步；导出 Markdown 标注颜色。
- **批注线程与时间**：每条高亮含 `created` 与多条 `annotations[{id,text,created}]`；可先只勾画不写批注；之后点击正文高亮或右侧卡片，在同一高亮下继续追加批注（再次阅读可反复追加），每条独立显示时间；普通笔记同理可后续追加。
- **跨块与跨段**：选区可跨 Markdown `- ` 列表项、段落、表格单元格；**按选中文本节点分段包裹 `<mark>`**（同一高亮 id 可有多段），禁止用单个 `<mark>` 包裹块级元素或搬动 DOM；重叠选区提示点击已有高亮追加或先删除；刷新后按“引用文本 + 出现序号”重建全部分段，并等 MathJax 排版完成后重试恢复（已有 mark 跳过，不得丢失分段或出现“未定位”卡片）。
- **删除不多行**：删除高亮只解包各段 `<mark>` 的文本子节点并 `normalize()` 父节点；不产生空行/额外 `<br>`/块级元素；删除前后 `li/p/br` 等块结构与正文长度应一致。
- **存储与导出**：`localStorage` 按页面路径隔离（键 `learning-system-notes-v1:<path>`）；本地存储不可用时提示并允许导出；导出 Markdown 含页面标题、导出时间、颜色、原文摘录、创建时间、每条批注及时间；支持清空本页（确认后）。
- **打印与窄屏**：打印隐藏两个侧栏与高亮底色；窄屏右侧笔记栏以抽屉打开。

### 3.3 内容页正文顺序（配合教材能力）

内容页正文按 `capabilities/textbook/README.md` 的默认体例生成（目录 → 参考书目与文献导读 → 知识概览（含思维导图）→ 主体 → 章末复习；答案用 `<details class="answer">` 折叠）；HTML 转换须保证 `details` 内 Markdown 正常解析，不显示原始 `**` 等语法。

## 4. 阅读包 Index 默认版式（可自定义）

`04_Generated_Materials/<课程>/<vNN>/HTML/index.html`（模板 `templates/materials/INDEX.html`）默认自上而下：

1. **课程名称**（标题 + 一行定位说明）
2. **参考教材**（主/辅教材、课程资料、版本/页码范围）
3. **知识图谱**（课程结构图或思维导图，配一句说明）
4. **最新文档**（按章节分组：每组 = 章节标题 + **该章知识总结** + 教材/考点梳理、自测题、答案与解析入口；同类入口排在同一组内）
5. **旧版本**（列表，紧随最新文档之后）
6. **学习目的**（本课程目的与考试/使用定位）
7. **来源标记等杂物**（来源标记说明、考试信息、使用说明）

规则：

- 最新文档的每个章节入口下写**该章知识总结**（核心考点），**不要**写“目录 → … → 自测”这类文档结构说明；自测题、答案与解析入口与本章教材入口排在同一组内，便于后续继续加章。
- 最新版本文档突出展示；**旧版本以列表形式**放在最新文档的下面（文件名含版本号，链接到对应 `vN/HTML/`）。
- 文件统一命名：`<file_title>[_<章节|范围>]_<用途>_v<NN>.<ext>`；HTML 同名放 `HTML/`。
- 主题参数（主色、强调色、浅底色等）用 CSS 变量；默认蓝色，按课程/教材改变量即可换色。模板见 `templates/materials/INDEX.html`、`BOOK_PAGE.html`、`reader.css`、`reader.js`。

## 5. Index 必需性与用户可自定义版式

- `index.html` 是**必需入口**，不能省略；必须包含全部最新内容页入口、旧版本链接（若有）、参考教材/学习目的/来源说明等导航信息，链接全部有效可达。
- 具体版式/主题允许用户自定义：
  - 默认使用 `templates/materials/INDEX.html` 与主题变量；
  - 用户可在用户工作区保存自己的 Index 模板/主题/样式，或指定已有 `index.html` 作为模板，供后续版本/课程复用；
  - 自定义版式可调整信息分组、顺序、附加模块与视觉样式，但必须保留文档入口与版本链接的完整性；
  - 若用户手改过现有 `index.html`，再次生成前按 `references/quality-gates.md` 的写入安全规则先读取、确认或备份，不静默覆盖。
- 内容页的双栏结构（左滚动目录 + 右笔记区）是固定契约，不随 Index 版式自定义而关闭。

## 6. 合订本（单文件导出，可选）

在保留分章文件与 `HTML/index.html` 的前提下，可额外导出一个自包含的**全课程合订本**。合订本是可选导出物，不替代分章双栏阅读页；每本书的分章内容页仍必须各自带双侧边栏。

- **命名与位置**：`<file_title>_全课程合订_v<NN>.html`，放同版本 `HTML/`；登记 `MANIFEST.md`；**不替代**分章教材、自测题、答案与 Index（原分章文件仍是权威源）。
- **结构**：封面（课程名称）/ 参考教材 / 知识图谱 / 总目录 → 各章 教材（或考点梳理，正文顺序同教材能力），每章教材后**紧跟该章自测题** → 每题答案用 `<details>` 折叠在题目之后（`<summary>查看答案与解析</summary>`，默认收起、点击展开）→ 末尾附录（学习目的、来源标记、考试信息等）。
- **自包含**：内嵌 CSS（`reader.css` + `templates/materials/bundle.css`）、全部图片（SVG/PNG → data URI）、MathJax（离线性内嵌脚本）；章间与目录跳转全部用页内锚点（合并时给每章锚点加章节前缀，避免 `#overview`、`#s81` 等重名）；不依赖任何外部文件。
- **答案映射**：按题号把 `自测题_vN` 与 `答案与解析_vN` 配对，答案正文保留原有公式与要点。
- **打印**：`bundle.css` 提供 `<details>` 样式；可在页面里加一小段脚本在 `beforeprint` 时自动展开所有 `<details>`，方便打印。
- 可选在 `HTML/index.html` 的“最新文档”处增加一个合订本入口（不改现有链接）。

## 7. 交付前交互回归（强制）

至少用无头浏览器/自动化；测试失败不得交付：

- 左侧目录条目数与层级（H2/H3）正确、滚动后 active 更新；`<details>` 默认收起/可展开且内部无原始 Markdown；图片与教材原图加载成功。
- 若页面含公式：MathJax 正常渲染，刷新后高亮/批注恢复不被公式排版破坏。
- 5 色高亮生效；跨两个 `- ` 列表项/跨段选择生成多段纯文本 `<mark>`（无搬动块级元素）；刷新后分段高亮全部恢复且 missing=0。
- 点击已有高亮可追加新批注并显示不同时间；批注与颜色保存在 localStorage；导出 Markdown 内容完整。
- 删除高亮后 `marks=0`、卡片=0，且 `textlen`、`li`、`p`、`br` 计数与删除前一致；`isContentEditable=false`、`beforeinput` 被阻止。
- 返回 Index 链接与 Index 内含链接可达；窄屏抽屉/打印样式抽检。

## 8. 交付检查清单

- [ ] 每个 HTML 内容页均使用 `templates/materials/BOOK_PAGE.html`，同时具备左侧固定目录 `#toc-sidebar` 与右侧笔记批注栏 `#notes-sidebar`？`#article` 只读（`contenteditable="false"` / `aria-readonly="true"` / `spellcheck="false"`）？
- [ ] 与 `index.html` 共用同目录 `reader.css`、`reader.js`；未改约定 ID 或移除 MathJax？
- [ ] 笔记系统能力符合 §3.2（5 色高亮、批注线程与时间、普通笔记、跨块分段与刷新恢复、删除不多行、localStorage、导出 Markdown、窄屏抽屉、打印隐藏）？
- [ ] 交付前已按 §7 用无头浏览器/自动化跑完交互回归并全部通过？缺任一侧栏或回归失败不得交付？
- [ ] `HTML/index.html` 存在且按统一版式/用户自定义版式导航完整；入口指向双栏内容页；合订本（若生成）不替代分章双栏页？
