---
name: project_build_workflow
description: >
  把已确认的 html_preview、design_manual、case.md 翻译成正式上线的作品集网站。
  技术栈 React + Vite。严格按六步执行：环境初始化 → 媒体归集 → 设计 token →
  组件 → 页面 → 组装验收。所有视觉只来自 token，组件不持有内容，内容来自
  case.md，图片一律占位待替换。
---

# Project Build Workflow · SKILL.md

---

## 流水线位置（执行前必读）

**位置**：本 skill 是流水线区段 C 的执行规则。

- **上游输入**：`artifacts/html_preview/`（结构）+ `artifacts/design/design_manual.md`（视觉）+ 各 `artifacts/cases/[项目名]/case.md`（内容）+ `artifacts/strategy/profile.md` + `site_structure.md`
- **输出产物**：`project/`（React + Vite 完整网站）+ `project/material/`（媒体占位目录）+ `project/material/MEDIA_MANIFEST.md`（媒体替换清单）
- **下游消费**：`cms/`（对接 project 的 data 层和 material 层，见 §4 接口前置约定）
- **审阅**：审阅点 5——网站验收 + 媒体替换闭环

> 铁律见下方 §0「这个 workflow 的定位」。核心三条：单一视觉来源（只用 token）、内容与展示解耦（组件不持有内容）、媒体后置占位。

---

## 0. 这个 workflow 的定位

project 是流水线区段 C 的产物，把前面所有中间产物落地成真正能跑的网站。

它和 html_preview 的根本区别：
- html_preview 是黑白结构草图，验证"结构对不对"
- project 是上了完整视觉的正式网站，要"能上线"

**三条铁律在这一阶段最吃紧：**
1. **单一视觉来源**：所有颜色、字体、间距只来自 token，token 只来自 design_manual。组件里不写死任何数值。
2. **内容与展示解耦**：组件不持有内容，内容从 case.md 来。组件是空容器，内容是填进去的数据。
3. **媒体后置占位**：构建期图片视频一律占位，真实媒体集中放一个目录，按路径引用，等人工替换。

**一句话边界**：project 把 html_preview 的结构 + design_manual 的视觉 + case.md 的内容三者合成，不发明新结构，不创造 token 之外的视觉。

---

## 1. 输入文件

| 文件 | 读它干什么 |
|---|---|
| `artifacts/html_preview/` | 结构骨架——页面有哪些、每页的区块顺序、组件怎么分布。正式网站照它的结构翻译 |
| `artifacts/design/design_manual.md` | 视觉全集——颜色、字体、间距、圆角、阴影、动效。token 全部从这里抽 |
| `artifacts/cases/[项目名]/case.md` | 页面内容——填进组件的文字、媒体声明、block 结构。**只读 case.md，不读 review.md** |
| `artifacts/strategy/profile.md` | 关于页内容 + 全站个人信息 |
| `artifacts/strategy/site_structure.md` | 路由结构——页面路径、导航关系、案例顺序 |

---

## 2. 六步构建流程

```
第一步  初始化 React + Vite 环境
第二步  归集媒体素材到统一目录（占位）
第三步  读 design_manual，建立设计 token
第四步  读 html_preview + design_manual，抽离组件，先写组件
第五步  读 case.md，写页面，把内容填进组件
第六步  组装全站 + 响应式验收
```

每一步完成后做该步的自检，全部通过才进下一步。

---

## 第一步 · 初始化 React + Vite 环境

### 做什么
在 `project/` 下初始化一个 React + Vite 工程。

### 目录约定
```
project/
├── public/                  # 静态资源
├── src/
│   ├── tokens/              # 设计 token（第三步产出）
│   ├── components/          # 可复用组件（第四步产出）
│   ├── pages/               # 页面（第五步产出）
│   ├── data/                # 从 case.md 解析出的内容数据
│   ├── styles/              # 全局样式、token 注入
│   ├── App.jsx              # 路由根
│   └── main.jsx             # 入口
├── material/                # 媒体素材目录（第二步，占位待替换）
├── index.html
├── vite.config.js
└── package.json
```

### 自检
- [ ] `npm run dev` 能启动，空白工程跑得起来
- [ ] 路由库已装（react-router）
- [ ] 目录骨架按上面约定建好

---

## 第二步 · 归集媒体素材到统一目录

### 做什么
建立 `project/material/` 作为全站媒体的唯一存放处，构建期全部用占位，等人工替换真实文件。

### 规则
- 所有图片、视频按 case 和用途组织子目录：`material/[项目名]/[用途].png`
- 构建期不放真实媒体，用占位组件（见第四步的 Placeholder 组件）按路径引用
- 占位的**比例、尺寸**必须和未来真实媒体一致——从 case.md 的 media 声明里取 ratio，保证替换时布局不抖动
- 产出一份**媒体清单**（`material/MEDIA_MANIFEST.md`），列出每个占位的：路径、比例、用途说明、来源 case。这是人工替换时的对照表

### 媒体清单格式
```markdown
| 路径 | 比例 | 用途 | 来源 |
|---|---|---|---|
| material/nexelio/hero.png | 16:9 | 首页 hero 全局界面截图 | nexelio/case.md |
| material/nexelio/editor-annotated.png | 16:9 | 课程编辑器标注图 | nexelio/case.md |
```

### 自检
- [ ] `material/` 目录建好，按项目分子目录
- [ ] 媒体清单 `MEDIA_MANIFEST.md` 产出，每个占位都有记录
- [ ] 清单里的比例与 case.md 的 media 声明一致

---

## 第三步 · 读 design_manual，建立设计 token

### 做什么
把 design_manual 里的所有视觉决策，抽成 token 变量，存进 `src/tokens/`。**这是全站视觉的唯一来源，后续组件和页面只引用 token，不写死任何值。**

### token 分类
从 design_manual 抽取，至少覆盖：

| token 类别 | 内容 |
|---|---|
| 颜色 | 主色、辅色、中性灰阶、语义色（成功/警告/错误）、背景、文字 |
| 字体 | 字体家族、字号层级、字重、行高 |
| 间距 | 间距尺度（4/8/16/24…）、区块外边距、容器内边距 |
| 栅格 | 栏数、栏宽、间隔、断点 |
| 圆角 | 各级圆角值 |
| 阴影 | 各级阴影 |
| 动效 | 过渡时长、缓动曲线 |

### 实现方式
- token 用 CSS 变量（`:root { --color-primary: ... }`）+ 一份 JS/TS 导出对象，二者同源。
- CSS 变量供样式引用，JS 对象供组件逻辑读取（如动态计算）。
- token 文件结构示例：
```
src/tokens/
├── colors.css      / colors.js
├── typography.css  / typography.js
├── spacing.css     / spacing.js
├── layout.css      / layout.js       # 栅格、断点
└── index.css       / index.js        # 汇总注入
```

### 铁律检查
**token 是唯一视觉来源。** 抽完 token 后，design_manual 里的任何一个视觉数值都应该能在 token 里找到对应变量。后续若发现组件里需要某个值而 token 没有 → 回来补 token，**绝不在组件里写死**。

### 自检
- [ ] design_manual 里的颜色、字体、间距、栅格、圆角、阴影、动效都已成 token
- [ ] CSS 变量 + JS 对象两套同源
- [ ] token 已在全局注入，组件能直接引用
- [ ] 没有任何 design_manual 的视觉值游离在 token 之外

---

## 第四步 · 抽离组件，先写组件

### 做什么
读 html_preview 的结构 + design_manual 的版式，识别出可复用的 UI 单元，逐个写成 React 组件。**组件只管"长什么样 + 怎么布局"，不持有任何具体内容**——内容靠 props 传入。

### 组件识别方法
对照 html_preview 各页面，找出重复出现或结构独立的单元，自下而上拆：

| 层级 | 组件示例 |
|---|---|
| 原子 | Button、Tag、Heading、Text、Placeholder（媒体占位） |
| 分子 | NavBar、CaseCard（首页案例卡）、MetaBar（角色/周期信息条）、Blockquote、DataTable |
| 区块 | CaseBlock（按 data-weight 渲染 anchor/standard/light 的内容块）、SectionHeader、Footer |
| 模板 | CaseDetailLayout、HomeLayout、AboutLayout |

### 组件铁律
- **组件不写死内容**：文字、图片路径、链接全部从 props 进。组件是空壳。
- **组件不写死视觉**：颜色、字号、间距全部引用第三步的 token 变量。
- **媒体用 Placeholder 组件**：接收 `ratio`、`caption`、`src`（构建期 src 指向占位，真实媒体替换时改 material 路径即可）。Placeholder 按 ratio 撑出占位空间，保证替换不抖动。
- **CaseBlock 按权重渲染**：读 case.md block 的 `data-weight`，配合 design_manual 的版式规则，渲染 anchor（通栏深度块）/ standard（常规块）/ light（短促块）的不同版面。

### 写组件的顺序
原子 → 分子 → 区块 → 模板。下层组件稳定后再组合上层，避免返工。

### 自检
- [ ] 每个组件内容全部来自 props，无写死文字/图片
- [ ] 每个组件视觉全部引用 token，无写死颜色/字号/间距
- [ ] Placeholder 组件按 ratio 正确撑出占位空间
- [ ] CaseBlock 能按 data-weight 渲染三种版面
- [ ] 组件可独立预览（每个组件能单独跑起来看）

---

## 第五步 · 读 case.md，写页面，填入内容

### 做什么
把每个 case.md 解析成内容数据，存进 `src/data/`，再用第四步的组件搭出页面，把数据填进去。**内容与组件解耦——数据在 data/，组件在 components/，页面负责把二者接起来。**

### 内容解析
- 每个 `case.md` 解析成一份结构化数据（JS/JSON），存 `src/data/[项目名].js`。
- 解析出：元信息（标题、副标题、角色、周期、范围）、block 序列（每块的类型、权重、正文、媒体声明）。
- **只解析 case.md，不碰 review.md**。
- 内容**原样搬运**，不增删改——优化已在区段 A 完成。

### 页面构建
按 site_structure 的路由，用组件搭页面：

| 页面 | 用哪些组件 + 数据 |
|---|---|
| 首页 `/` | HomeLayout + CaseCard 列表，数据来自各 case 的元信息 + website_strategy 的排序 |
| 案例详情 `/work/[项目名]` | CaseDetailLayout + CaseBlock 序列，数据来自对应 case.md |
| 关于 `/about` | AboutLayout，数据来自 profile.md |

### 解耦检查
页面层只做"取数据 + 塞进组件"，不在页面里写死任何内容或视觉。如果某段内容只能写在页面里、塞不进组件 → 说明组件抽得不对，回第四步调整。

### 自检
- [ ] 每个 case.md 都解析成了 data/ 下的数据文件
- [ ] 页面内容全部来自 data/，页面里无硬编码内容
- [ ] 路由与 site_structure 一致
- [ ] 案例顺序与 website_strategy 一致
- [ ] 内容与 case.md 逐字一致，无增删改

---

## 第六步 · 组装全站 + 响应式验收

### 做什么
把所有页面接入路由组成完整网站，上视觉动效，做响应式适配，跑完整验收。

### 组装
- App.jsx 配置路由，串起首页、案例页、关于页。
- 导航栏全站统一，链接关系按 site_structure。
- 案例详情页之间「上一个/下一个」按 website_strategy 的弧线顺序。

### 视觉动效
- 动效只用 design_manual 定义的过渡时长和缓动曲线（已在 token 里）。
- 常见：页面切换过渡、滚动进入动画、hover 微交互。
- 克制——动效服务于内容呈现，不喧宾夺主。尊重 `prefers-reduced-motion`。

### 响应式
- 按 token 里的断点适配移动端到桌面端。
- 重点检查：导航在移动端的收纳、案例卡列表的换列、CaseBlock 各权重在窄屏的降级、媒体占位的比例保持。

### 最终验收清单（对应 claude.md 审阅点 4）
- [ ] **响应式**：移动端到桌面端布局正常，无溢出、无错位
- [ ] **token 一致性**：全站视觉都来自 token，搜不到任何写死的颜色/字号/间距
- [ ] **内容解耦**：组件不持有内容，内容全在 data/，改内容不动组件
- [ ] **媒体占位**：所有图片是占位，比例正确，媒体清单完整
- [ ] **内容准确**：与确认过的 case.md 逐字一致
- [ ] **路由完整**：所有页面可达，导航和上下篇跳转正确
- [ ] **动效克制**：动效来自 token，尊重 reduced-motion

---

## 3. 完成后的输出

整站构建完成后，输出网站完成小结：
- 完成了哪些页面（列路由）
- 六步各步的自检结果
- 第六步最终验收清单的逐项结果
- 媒体清单 `MEDIA_MANIFEST.md` 的路径，提示用户对照替换真实媒体
- 提示这是审阅点 4，等待用户验收或发出「制作cms」

---

## 4. CMS 接口前置约定（区段 C 必须遵守）

为了让区段 D 的 CMS 能直接对接、避免返工，project 构建时就要满足：

- **内容全部在 `src/data/`**，结构化、可被外部读写。CMS 接管时直接对接这一层。
- **数据结构稳定且文档化**：每个 case 的数据 schema 一致（元信息 + block 序列），字段命名规范。
- **媒体路径可配置**：媒体引用走 material 目录的相对路径，CMS 替换媒体时只改路径不动组件。
- **组件与数据零耦合**：组件不假设任何具体内容，CMS 改任何内容都不需要碰组件代码。

这套约定保证 project 和 cms 天然解耦，区段 D 只做"给 data 层和 material 层加一个可视化编辑界面"，不重构 project。

---

# End