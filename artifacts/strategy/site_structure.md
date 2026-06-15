# site_structure.md — Ming 作品集页面结构

> 本文件定义整站页面划分、导航层级、每页核心内容块。
> html_preview 和 project 按此文件执行，不得自行增删页面或改变层级。

---

## 一、导航结构

```
顶部导航（全局固定）
├── Logo / 署名「Ming」（链接回首页）
├── Work（链接到首页案例区锚点，或 /work/ 独立列表页）
├── About（/about.html）
└── Contact（邮件链接：2427983247@qq.com）
```

页面共 6 个：

| 文件路径 | 页面名称 | 角色 |
|---|---|---|
| `index.html` | Home | 入口，展示定位 + 案例卡片 |
| `about.html` | About | 人物背景 + 能力 + 转型故事 |
| `work/tuling.html` | 途灵出行 Case | 锚点案例，最长 |
| `work/nexelio.html` | Nexelio Case | 深度案例 |
| `work/huanxin.html` | 焕芯换电 Case | 广度案例 |
| `work/ishipping.html` | iShipping Case | 潜力案例 |

---

## 二、index.html — 首页

### 2.1 页面节奏（从上到下）

```
[Hero]
[Cases]
[Brief Bio]
[Footer]
```

### 2.2 各区块内容

**Hero**
- 主标题：「Ming」（设计师署名，大字）
- 副标题：「UX / Product Designer · 善于在复杂信息中提炼结构，将模糊需求转化为可执行方案」
- 状态标签：「Available for opportunities」
- CTA：「View Work」（锚点到 Cases 区）

**Cases**
- 共 4 张案例卡，排列顺序：途灵 → Nexelio → 焕芯换电 → iShipping
- 途灵占全宽（第一行独占），其余 3 张同行三等分（或两行 2+2）
- 每张卡片内容：
  - 项目封面图（占位图，比例 16:9）
  - 项目名称
  - one_line_positioning（来自 case.md front matter）
  - 标签（来自 case.md tags，最多显示 2 个）
  - 「View Case →」链接

**Brief Bio**（可选，放案例区下方）
- 2-3 行文字：当前角色 + 核心能力方向
- 「Learn more →」链接到 About 页

**Footer**
- 邮箱 / 联系方式
- 版权行

---

## 三、about.html — 关于

### 3.1 页面节奏

```
[Profile Header]
[Career Arc]
[Core Differentiator]
[Skills & Tools]
[CTA]
```

### 3.2 各区块内容

**Profile Header**
- 照片占位（比例 1:1，圆形或方形）
- 名字：Mingwen DU（Ming）
- 一句话定位（与首页相同）

**Career Arc**（转型叙事，此页完整呈现）
- 环境艺术设计（2018–2022）→ 技术员·水电六局西北分局（2023.03–2024.09）→ 自由 UX 设计师（2024.09–今）
- 核心叙事：「空间设计的结构化思维迁移到信息架构，技术员经历带来了跨职能推进和容错落地的底气」
- 不超过 200 字，不写成简历格式

**Core Differentiator**
- 重复首页定位句，加 1-2 句具体展开
- 可引用：「4 个项目各自面对的是不同类型的'模糊'——」简短列举

**Skills & Tools**
- 4 个能力方向（非工具清单）：
  - UX Research（访谈 / 竞品分析 / 问卷 / 可用性测试）
  - Information Architecture（旅程图 / IA / 流程图）
  - Product Design（0→1 / 改版 / B2B / 移动端）
  - Visual Design（设计系统 / 品牌重塑 / 界面工艺）
- 工具栈（简短一行）：Figma · Ps · Axure · 3Dmax

**CTA**
- 「View My Work」（链回首页案例区）
- 「Get in Touch」（邮件链接）

---

## 四、case 页面通用结构

所有 4 个 case 页使用相同的版式骨架，内容来自对应的 `case.md`。

### 4.1 页面骨架（从上到下）

```
[Case Header]
[Hero Image]
[Overview Bar]
[Case Body — Sections]
[Next Case]
```

### 4.2 区块规格

**Case Header**
- 项目名称（大标题）
- 副标题（来自 case.md 的 H1 副标题）
- Meta 行：role · timeline · tags

**Hero Image**
- 全宽横图，比例 16:9（项目封面）
- 占位图路径：`project/material/[项目名]/hero.jpg`

**Overview Bar**（横排信息条）
- 字段：Project Type / Role / Timeline / Status
- 来源：case.md front matter + 项目背景段

**Case Body**
- 按 case.md 的 Section 顺序渲染
- Section 标题（## 级别）→ 对应 `<h2>` 或视觉分隔
- 图片占位：每个需要插图的 section 用比例占位块（宽度由内容决定，全宽/半宽/四分之三）
- 图片路径：`project/material/[项目名]/[section]-[序号].jpg`
- 表格：原样渲染
- 引用块（`>`）：高亮样式（来自 design_manual 的 `--color-bg-highlight`）
- 代码块（流程/IA 树）：等宽字体区块

**Section 图片占位规则：**

| 案例 | 预计图片区块位置 |
|---|---|
| 途灵 | 用户流程图 / 竞品截图 / IA 树 / 原型截图 / 测试记录 |
| Nexelio | 用户旅程图 / IA 树 / 原型截图 / 设计规范截图 / 关键界面 |
| 焕芯换电 | Before/After 对比 / 品牌色方案 / LOGO 方案 / 界面截图 |
| iShipping | 竞品截图 / 各屏设计稿 |

**Next Case**（页面底部）
- 「Next →」链接到下一个 case（循环：iShipping → 途灵）
- 显示下一 case 的项目名 + one_line_positioning

---

## 五、case 顺序与 URL 映射

| 顺序 | 案例 | URL | portfolio_role |
|---|---|---|---|
| 1 | 途灵出行 | `/work/tuling.html` | 锚点 |
| 2 | Nexelio | `/work/nexelio.html` | 深度 |
| 3 | 焕芯换电 | `/work/huanxin.html` | 广度 |
| 4 | iShipping | `/work/ishipping.html` | 潜力 |

---

## 六、媒体占位约定

所有图片在构建阶段使用占位，真实媒体放入 `project/material/` 后替换。

占位规格（构建时写死）：
- `aspect-ratio: 16/9`（项目封面 / 界面截图）
- `aspect-ratio: 4/3`（流程图 / IA 图）
- `aspect-ratio: 1/1`（头像 / LOGO / 图标）
- `aspect-ratio: 3/2`（竞品截图 / Before-After 对比）

背景色：`var(--color-placeholder, #F0F0F0)`，不内联真实颜色值。

---

## 七、响应式断点预设

| 断点 | 处理 |
|---|---|
| ≥ 1280px | 桌面版，3 列 case 网格（途灵独占第一行） |
| 768–1279px | 平板，2 列 case 网格 |
| < 768px | 移动端，单列；导航折叠为汉堡菜单 |
