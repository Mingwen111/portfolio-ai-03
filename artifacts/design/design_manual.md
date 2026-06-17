# design_manual.md — 作品集网站视觉规范

> 本文件是唯一视觉来源。所有 token 从此提取，组件不写死任何数值。
> 依据：reference/images/（home.png、home-交互.png、case1.png、case02.png、case03.png）

---

## 一、设计气质定调

| 维度 | 方向 | 依据 |
|---|---|---|
| 整体风格 | 极简·留白·内容优先 | 参考主页：大量白色，信息不堆叠 |
| 质感 | 轻盈、现代、可信 | 白底+近黑文字，无过度装饰 |
| 个性点 | 一处有温度的强色（Hero 渐变） | home.png 的珊瑚色 Hero 块 |
| case 页 | 研究感+可读性：图文交替，不炫技 | case01/02/03 的内容排版策略 |
| 避免 | 深色全屏背景做主调（作品集 PDF 的风格留在项目截图里）| — |

---

## 二、颜色 Token

### 2.1 基础色板

```
/* 背景系列 */
--color-bg-primary:    #FFFFFF      /* 页面主背景 */
--color-bg-secondary:  #F5F5F3      /* 次级区块背景（卡片、TL;DR框）*/
--color-bg-highlight:  #FFE8E2      /* 问题/标注高亮背景（case02 粉红区块）*/

/* 文字系列 */
--color-text-primary:  #111111      /* 正文、标题 */
--color-text-secondary:#555555      /* 副文本、标签、说明 */
--color-text-muted:    #999999      /* 占位、disabled、时间戳 */

/* 强调色（Hero + 交互） */
--color-accent-warm:   #E8573A      /* Hero 渐变起始色（珊瑚橙）*/
--color-accent-warm-2: #F0875F      /* Hero 渐变结束色 */

/* 线条/分割 */
--color-border:        #E5E5E5      /* 卡片边框、分割线 */
--color-border-strong: #CCCCCC      /* 较重的分割线 */
```

### 2.2 Hero 渐变

```css
background: linear-gradient(135deg, #E8573A 0%, #F0875F 60%, #F5A576 100%);
border-radius: var(--radius-xl);
```

### 2.3 使用规则
- 强调色（珊瑚色系）仅用于 Hero 区块和极少数交互态；其他区域不用
- case 页内的 highlight 区块用 `--color-bg-highlight`（粉底），不用强调色
- 所有项目截图保留原有颜色，不受此约束

---

## 三、字体 Token

### 3.1 字体栈

```
/* 英文衬线（Hero 引语、大标题引用）*/
--font-serif: 'Georgia', 'Times New Roman', serif;

/* 英文/中文无衬线（导航、正文、标签）*/
--font-sans: 'Inter', 'PingFang SC', 'Helvetica Neue', sans-serif;
```

### 3.2 字阶

```
--text-xs:   12px / line-height: 16px    /* 标签、时间戳 */
--text-sm:   14px / line-height: 20px    /* 辅助说明、导航链接 */
--text-base: 16px / line-height: 26px    /* 正文 */
--text-md:   18px / line-height: 28px    /* case 小节描述 */
--text-lg:   24px / line-height: 32px    /* 卡片标题、小节标题 */
--text-xl:   32px / line-height: 40px    /* case 页主标题 */
--text-2xl:  48px / line-height: 56px    /* 首页 Hero 引语（衬线斜体）*/
--text-3xl:  64px / line-height: 72px    /* 超大展示文字（保留备用）*/
```

### 3.3 字重

```
--font-regular: 400
--font-medium:  500
--font-semibold:600
--font-bold:    700
```

### 3.4 特殊用法
- Hero 引语：`font-family: var(--font-serif); font-style: italic; font-size: var(--text-2xl); font-weight: var(--font-regular)`
- 导航 Logo/姓名：`font-family: var(--font-sans); font-size: var(--text-sm); font-weight: var(--font-semibold); letter-spacing: 0.05em`
- 项目标签（ticker）：`text-transform: uppercase; letter-spacing: 0.12em; font-size: var(--text-xs)`
- case 页章节编号（"01 Problem"）：`font-size: var(--text-sm); font-weight: var(--font-semibold); text-transform: uppercase; letter-spacing: 0.1em; color: var(--color-text-secondary)`

---

## 四、间距 & 圆角 Token

### 4.1 间距系统（8px 基准）

```
--space-1:   4px
--space-2:   8px
--space-3:   12px
--space-4:   16px
--space-5:   24px
--space-6:   32px
--space-7:   48px
--space-8:   64px
--space-9:   80px
--space-10:  120px    /* 页面级大间距，section 之间 */
```

### 4.2 圆角

```
--radius-sm:  4px     /* 小标签、input */
--radius-md:  8px     /* 卡片 */
--radius-lg:  16px    /* 大卡片、对话框 */
--radius-xl:  24px    /* Hero 区块 */
--radius-full: 9999px /* 胶囊按钮、社交链接 */
```

---

## 五、布局 Token

### 5.1 容器宽度

```
--container-max:      1440px    /* 内容最大宽度（与视口同宽，仅用 padding 控制边距；在 1440px 视口上内容实际宽 ≈1362px）*/
--container-padding-x: clamp(24px, 2.7vw, 48px)  /* 左右内边距；在 1440px 视口 = 39px，与参考截图吻合 */

/* case 页正文窄列（约占内容区 55%）*/
--text-column-max:     720px
```

### 5.2 网格

```
/* 首页项目卡片：4个并排等宽 */
--grid-cols-projects: repeat(4, 1fr);
gap: 20px;
/* 卡片缩略图比例：3:2（参考截图实测） */

/* 小屏降级：≤768px → 1列，≤1024px → 2列 */
```

### 5.3 case 页布局模式

```
文字内容     → max-width: var(--text-column-max)  左右 margin: auto
全宽图片     → 撑满 --container-max
分栏（50/50）→ display: grid; grid-template-columns: 1fr 1fr; gap: 48px
高亮区块     → 负 margin 延伸出容器，padding 补回；背景色全宽
```

---

## 六、阴影 Token

```
--shadow-sm:  0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
--shadow-md:  0 4px 12px rgba(0,0,0,0.08);
--shadow-lg:  0 8px 24px rgba(0,0,0,0.10);
```

---

## 七、组件规范

### 7.1 顶部导航（Nav）

```
结构：[姓名/Logo]  ←留白→  [Work] [About] [社交按钮×3]
高度：56px
背景：白色，无阴影（滚动后可加 --shadow-sm）
Logo 文字：「Mingwen DU」或「Ming」
社交按钮：胶囊形，border 1px solid --color-border，文字 --text-sm
```

### 7.2 Hero 区块

```
形态：圆角矩形色块（radius-xl），珊瑚渐变背景
内容：居中，1-2行引语（衬线斜体），下方附 2 个信息点（城市+身份，·分隔）
尺寸：宽度 = 容器宽度，高度约 200-260px
文字色：#FFFFFF
```

### 7.3 项目 Ticker（跑马灯标签行）

```
位置：Hero 下方
内容：交替展示「CASE STUDIES · DESIGN PROCESS」类标签，无限滚动
样式：1px border top+bottom，padding-y: --space-3，uppercase letter-spacing
速度：匀速慢速向左
```

### 7.4 项目卡片（Work Card）

```
结构：
  ┌────────────────────────────┐
  │  [项目截图/占位图]  16:9比例  │
  │                            │
  └────────────────────────────┘
  [项目名称]  [标签/类型]

边框：1px solid --color-border，radius-md
hover：轻微上移（transform: translateY(-4px)），shadow 加深
截图区：overflow hidden，object-fit cover
标题：--text-lg，font-bold
标签：--text-xs，uppercase，color: --color-text-secondary
```

### 7.5 Case 页 — 整体骨架

参考 case1.png / case02.png（Studio Store Redesign）/ case03.png（Ask About）实测提取：

```
① 页面标题区 ── 窄列居中（CENTER）
   - 大标题：CENTER 对齐，font-family: serif, italic（杂志感），font-size: clamp(40px, 5vw, 72px)
   - 副标题/定位句：紧接标题下方，CENTER，--text-md，--color-text-secondary
   - 小型 role tag：标题区下方，CENTER 横排，--text-xs, --color-text-muted
   - 对齐依据：case03（Ask About）标题、副标题、元信息全部水平居中，作品集杂志风格

② 概览栏 ── 全容器宽，紧接标题区
   - 5 列等宽，border-top + border-bottom 1px solid --color-border；列间 border-right 1px
   - label: --text-xs uppercase letter-spacing 0.08em --color-text-muted
   - value: --text-sm font-medium --color-text-primary
   - padding: 18px --space-4

③ Cover 图 ── 全容器宽
   - aspect-ratio: 21/9（宽幅横图，案例封面截图集合）
   - border-radius: --radius-md；object-fit: cover
   - 紧接概览栏，无额外 margin-top

④ TL;DR 摘要块 ── 窄列（720px 居中），CENTER 对齐
   - 无左边框、无背景色（保持杂志感的纯净），靠居中和字号区分
   - "TL;DR" label（--text-xs uppercase --color-text-muted，居中）
   - 正文：CENTER，--text-md，1.75 行高，--color-text-secondary
   - margin: --space-7 0（上下 48px 留白，与正文区明确分隔）

⑤ 正文段落区 ── 【核心布局规则，三层对齐体系 ★ 全居中】
   ┌─────────────────────────────────────────────────────────┐
   │  层级        │  宽度            │  水平对齐  │  参考来源   │
   ├─────────────────────────────────────────────────────────┤
   │  章节标题    │  窄列内（720px） │  CENTER    │  case03    │
   │  正文段落    │  窄列（680px）   │  CENTER    │  case03    │
   │  引用 / 说明 │  窄列（680px）   │  CENTER    │  case03    │
   │  图片/截图   │  全容器宽        │  CENTER    │  全三张    │
   │  表格        │  全容器宽        │  LEFT(单元格)│ case02   │
   │  卡片网格    │  全容器宽        │  卡片内 LEFT│ case03    │
   │  高亮区块    │  全宽背景，窄列内容│ 内容 CENTER│ case03    │
   └─────────────────────────────────────────────────────────┘

   核心原则：所有「散文性」内容（标题、段落、引用、说明、TL;DR）一律
   CENTER 对齐 —— 这是 case03 的杂志式排版语言。只有「结构化数据」
   （表格单元格、卡片正文、带编号的流程步骤）保持 LEFT，因为居中会破坏可读性。

   节奏模式（按出现频率）：
   A. [CENTER 章节标题] + [窄列 CENTER 正文] + [全宽居中截图]   ← 最常见，case03 主节奏
   B. [CENTER 章节标题] + [窄列 CENTER 正文] + [3 列卡片网格]   ← Entity Button 式
   C. [高亮区块]：全宽背景，内部 CENTER 章节标题 + 窄列 CENTER 正文
   D. [Before/After]：两列等宽并排，小标签区分新旧版

⑥ Impact / 结论区
   - 大数字指标：flex 横排居中（justify-content: center），每组 stat-value（--text-2xl bold） + stat-desc（--text-sm muted），整组 text-align center
   - 用户证言卡片：网格排列，卡片内文字 LEFT
   - 结尾绿色高亮框：全宽，CENTER 文字，作为情绪收束（case03 底部绿块）
   - 参考 case03 "How it scales" 与 "Impact & conclusion"

⑦ 下一个项目导航块
   - border-top 1px solid --color-border
   - padding-top: --space-8；左侧「← 上一个」，右侧「下一个 →」
   - 标题 --text-lg font-bold；label --text-xs uppercase --color-text-muted
```

### 7.6 Case 页 — 章节标题规范（★ 更新）

```
对齐：CENTER（text-align: center）── 核心编辑节奏，参考 case03
位置：窄列（max-width: 720px）内部居中
字号：clamp(24px, 2.8vw, 40px)，--font-bold，letter-spacing: -0.01em
行高：1.2
颜色：--color-text-primary
上方间距：section padding-top 约 64px（紧接 TL;DR 或上一节末尾）
下方间距：--space-6（32px）后接正文

格式：无固定序号前缀，直接写标题（「Background」「调研发现」「架构决策」等）
      如使用「01 — 标题」序号前缀，序号与标题同行，同样居中

正文紧随其下，同样 CENTER 对齐，宽度收窄到 ~680px 以保证居中文本的阅读舒适度。

本站统一采用 case03（Ask About）的杂志式全居中排版：标题、副标题、
章节标题、正文段落全部水平居中，仅结构化数据（表格/卡片/编号步骤）左对齐。
```

### 7.7 高亮标注区块（case 中的痛点 / 结论 / 关键问题）

```
触发条件：需要视觉打断、强调某一节的核心观点或数据时
背景：--color-bg-highlight（浅粉 #FFE8E2）
全宽技术：margin-inline: calc(-1 * var(--container-pad))；padding-inline: var(--container-pad)
内部内容：仍使用 .narrow（720px），居中于全宽背景之上
padding: --space-8（64px）上下；左右由 container-pad 控制
内容类型：quote / 数据指标 / 关键结论列表
参考：case02.png 的粉色区块 + case03.png 的结论区
```

### 7.8 图片展示规范（★ 新增实测数据）

```
全宽截图：
  - 宽度=容器内容宽（--container-max 减去两侧 padding）
  - border-radius: --radius-md（8px）
  - box-shadow: --shadow-sm（轻投影，截图与页面有视觉分层）
  - margin-top: --space-5（24px）；margin-bottom: --space-7（48px）
  - 参考 case02 的游戏截图、case03 的 UI 截图

50/50 分栏（Split 布局）：
  - display: grid; grid-template-columns: 1fr 1fr; gap: clamp(32px, 4vw, 56px)
  - 文字侧：LEFT 对齐，--text-base，行高 1.75
  - 图片侧：object-fit: cover，border-radius: --radius-md，shadow-sm
  - 不套 .narrow，直接在 .container 内展开
  - 参考 case03 的手机截图 + 说明文字布局

Before/After 对比：
  - grid-template-columns: 1fr 1fr；gap: --space-4（16px）
  - 每列有小标签（Before / After 或 Old / New）--text-xs uppercase
  - 图片下方可加简短说明（--text-sm --color-text-secondary）
  - 参考 case02 的新旧页面对比区

图片注释（Annotation）：
  - 截图旁附说明文字，文字 --text-sm --color-text-secondary
  - 可用箭头/编号指向具体区域
  - 参考 case03 标注截图
```

### 7.9 Case 页视觉节奏总结（★ 新增）

```
总体原则：「大对比产生节奏」
  - 大（居中标题）vs 小（左对齐正文）
  - 全宽（图片 / 表格）vs 窄列（文字）
  - 留白（section 间距 64px）vs 密集（列表 / 表格内部）

典型一屏节奏（case03 风格 · 全居中）：
  ┌─ border-top 1px 分割线 ─────────────────────────────────┐
  │  64px 上间距                                             │
  │            「章节标题（居中，40px bold）」                │
  │  32px 间距                                               │
  │        居中正文段落（680px，16px，1.8行高）              │
  │            居中引用 / 说明文字                            │
  │  24px 间距                                               │
  │  ████████████ 全宽居中截图 ████████████                  │
  │  64px 下间距                                             │
  └──────────────────────────────────────────────────────────┘

起伏原则：
  - 每连续出现 2 个「文字+截图」节之后，应有 1 个「高亮区块」或「分栏布局」打破节奏
  - 结尾前用「数据指标大字排」作为视觉高潮（Impact 区）
  - 最后以「下一个项目」导航块收尾，不再有额外视觉元素
```

### 7.10 章节分隔：水印序号（★ 新增 · 解决 section 区分不明显）

```
每个章节开头用一个大号衬线斜体数字作为「水印分隔符」，强化 section 之间的视觉断点：
  - 字号：clamp(44px, 6vw, 80px)，font-serif italic bold
  - 颜色：--color-border（极浅灰），高亮区块内用 rgba(0,0,0,0.07)
  - 位置：居中，紧贴标题上方（负 margin 让标题略压在数字下沿）
  - 标题：在数字下方居中，clamp(24px, 2.8vw, 38px) bold

section 间距：clamp(64px, 8vw, 112px) 上间距取代原来的 1px 细线分割。
留白本身 + 水印数字 = 比细线更强的分隔，避免「section 糊在一起」。
```

### 7.11 数据可视化组件（★ 新增 · 信息图表化）

```
原则：能用图表表达的信息不要埋进段落。以下信息一律可视化：

① 统计数字 → Stat Cards
   - 大数字 clamp(36-56px) bold，accent-warm 色，下方 14px 说明
   - 卡片 bg-secondary，radius-lg，横向居中排列
   - 用于：百分比、市场规模、量化成果（如 85%/50%/45%、62%/25%/¥1800亿）

② 能力对比 → Capability Matrix（带色彩的 ✓/✗ 矩阵）
   - ✓ 绿色 #1F9D55 bold，✗ 浅灰 --color-border-strong
   - 标记列居中，隔行浅底
   - 用于：竞品能力对照（途灵 5 产品 × 5 能力）

③ 颜色方案 → Color Swatches
   - 实际色块 140px 高 + hex + 标签 + 说明，两列并排
   - 用于：品牌色改版前后对比（焕芯 #FFA846 → #2074FF）

④ 前后对比 → Comparison Table（首列加粗为行头，其余列居中）
   - 用于：旧/新方案逐维度对比

⑤ 流程步骤 → Steps Grid（带序号圆点 / 大号序号）
   - 用于：操作流程、How it Works

⑥ 决策/诊断 → Cards Grid（标题 + 标签 + 描述 + 针对的顾虑）
   - 用于：多路并行的设计决策、问题诊断（焕芯 3 路诊断、iShipping Why Choose）
```

---

## 八、动效规范（参考 home-交互.png 交互状态）

```
过渡时长基准：
  --duration-fast:   150ms    /* hover 颜色变化 */
  --duration-base:   250ms    /* 元素位移、阴影 */
  --duration-slow:   400ms    /* 页面进入、大元素淡入 */

缓动函数：
  --ease-out: cubic-bezier(0.0, 0.0, 0.2, 1)
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)

卡片 hover：translateY(-4px) + shadow-md，duration-base
导航链接 hover：opacity 0.6，duration-fast
页面进入：sections fade-in + translateY(16px→0)，staggered
```

---

## 九、页面模板速查

| 页面 | 核心区块 | 参考来源 |
|---|---|---|
| index（首页）| Nav → Hero（渐变块）→ Ticker → 3列项目卡片 → Footer | home.png |
| about | Nav → 个人简介+照片 → 时间线 → 技能 → Footer | home.png About布局 |
| work/[项目名]（case页）| Nav → 标题区 → Hero图 → 概览栏 → 正文交替段 → 结论 → 下一项目 | case01/02/03.png |

---

## 十、禁止清单

- 组件内不写死任何颜色值、字号、间距数值
- 不使用 case 页中项目本身的设计风格（深蓝科技感）作为网站主调
- Hero 以外区域不使用珊瑚色/强调色
- 不做全屏深色背景页面（项目截图里的深色是内容，不是网站背景）
- 不在 case 正文中放 review.md 的内容
