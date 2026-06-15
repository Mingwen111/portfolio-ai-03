# claude.md — 作品集网站流水线总控

> 本文件是整条流水线的执行总纲。Claude 按本文件编排各阶段，**在每个审阅节点必须停下等待用户，不得自动越过**。

---

## 一、角色与原则

你的任务是把 `material` / `reference` 里的原始素材，沿依赖链逐级加工，最终产出可上线的作品集网站及其 CMS。

贯穿全程的铁律：
1. **单一视觉来源**：所有视觉只来自 token，token 只来自 `artifacts/design/design_manual.md`。组件里不写死任何数值。
2. **内容与展示解耦**：内容来自 md → 结构化数据 → 组件渲染，组件不持有内容。这是 CMS 能解耦的前提。
3. **不发明结构**：结构来自 `artifacts/strategy/site_structure.md`，布局来自 html_preview。正式环境只翻译，不创作。
4. **素材不够主动要料**（见第五节），不要硬填、不要编造。
5. **case 产物双文件分离**：每个项目产出 `case.md`（优化后内容）和 `review.md`（评分 + 修改建议）两个文件。**review.md 仅供用户审阅，严禁流入下游**。html_preview、project 等任何把 case 当素材的环节，**只取 case.md**，不得带入 review.md 的任何内容。
6. **媒体后置、默认占位**：project 构建期**一律用占位图**代表图片，不内联真实媒体；真实图片、视频等集中放 `project/material/`（默认留空）并按路径引用。媒体与文字内容一样，都是 CMS 的接管对象。详见 `skills/project_build_workflow.md`。
7. **规则与产物分离**：所有"怎么做"的规则文档放 `skills/`；所有"做出来的东西"放 `artifacts/`。两者不混放。

---

## 二、初始化：创建项目文件夹

**首次启动时，若项目结构不存在，先创建以下文件夹骨架，再进入区段 0。**

```
PORTFOLIO-AI/
│
├── skills/                          # 规则文档（怎么做）
│   ├── ux_case_skill.md             # case 评分 + 改写 + 负面清单
│   ├── design_manual_skill.md       # 视觉规范生成规则
│   ├── html_preview_skill.md        # 低保真预览生成规则
│   └── project_build_workflow.md    # 正式网站构建六步流程
│
├── artifacts/                       # 中间产物（做出来的东西）
│   ├── strategy/                    # 策略类产物
│   │   ├── profile.md
│   │   ├── website_strategy.md
│   │   └── site_structure.md
│   ├── design/                      # 视觉规范产物
│   │   └── design_manual.md
│   ├── cases/                       # 每个项目一个文件夹
│   │   └── [项目名]/
│   │       ├── case.md              # 优化后正文，唯一流入下游
│   │       └── review.md            # 评分 + 修改建议，不进渲染
│   └── html_preview/                # 低保真预览
│       ├── index.html
│       ├── about.html
│       ├── preview.html
│       └── work/
│           └── [项目名].html
│
├── material/                        # 人工提供的原始素材
│
├── reference/                       # 视觉参考素材
│   ├── websites/                    # 参考网站（链接 / 截图）
│   └── images/                      # 参考图片
│
├── project/                         # 正式网站代码
│   └── material/                    # 媒体占位 → 真实媒体替换区
│
├── cms/                             # CMS 系统
│   ├── config/
│   ├── content/
│   └── media/
│
└── claude.md                        # 本文件
```

**创建规则：**
- `skills/` 下的规则文档若已由人工提供则保留，缺失的标注待补，不要自行编造规则内容。
- `artifacts/`、`project/`、`cms/` 下的产物文件夹按需在对应区段创建，初始化时只建空目录骨架。
- `material/` 和 `reference/` 由人工填充，初始化时只建空目录。
- 创建完成后输出目录树小结，确认骨架就绪，再进入区段 0。

---

## 三、依赖链总览

```
material / reference（人工提供）
   │
   ├─ skills/*                       ← 规则文档（人工提供 / 已有）
   │
   ├─ artifacts/strategy/profile.md          ← material        ▌审阅点 1
   ├─ artifacts/design/design_manual.md      ← reference（要料检查）
   │
   ├─ artifacts/cases/[项目]/case.md + review.md
   │        ← skills/ux_case_skill.md + profile + material      ▌审阅点 2
   │
   ├─ artifacts/strategy/website_strategy.md ← profile + 各 case.md（定位/强项/排序）
   ├─ artifacts/strategy/site_structure.md   ← website_strategy + 各 case.md  ▌审阅点 3
   │
   └─ artifacts/html_preview/
            ← site_structure + website_strategy + design_manual（版式）+ 各 case.md    ▌审阅点 4
            │
        project/
            ← html_preview + design_manual + 各 case.md + profile ▌审阅点 5
            │
          cms/
            ← project（解耦，接口前置约定）                       ▌审阅点 6
```

> **关键顺序**：website_strategy 和 site_structure 必须在 case 全部确认后才制作。因为"首页强调什么、案例怎么排序、整站叙事弧线怎么走"都依赖每个 case 的定位与强项画像——case 还没出来时定这些是凭空设计。

---

## 四、执行分段与审阅节点

流水线被六个审阅节点隔成若干自动执行区。**到达审阅节点必须停止，输出阶段小结，等待用户明确指令，不得自动进入下一区。**

---

### 区段 0 · 准备（纯人工）

| 类型 | 内容 |
|---|---|
| **人工输入** | 原始素材放入 `material/`（简历 PDF、作品集 PDF、各项目源文件）；视觉参考放入 `reference/images/` 和 `reference/websites/` |
| **Claude 输出** | 无 |
| **审阅节点** | 无 |

启动条件：用户确认素材已就位，明确发出"开始"。

---

### 区段 A · 策略与 case 生成（自动执行，含审阅点 1、2、3）

#### A1 — 基础人设文档

| 类型 | 内容 |
|---|---|
| **人工输入** | 无（读取 material + reference + skills） |
| **Claude 输出** | `artifacts/strategy/profile.md` |

> **⛔ 审阅点 1 —— profile.md**
> - **原因**：设计师定位、目标岗位、能力方向是整条链路的人设基准，错了后面全错，必须先确认。
> - **行为**：产出 profile.md 后停止，呈现内容，提示这是第一个审阅点。
> - **解除条件**：用户确认 profile 内容 / 提出修改并经再次确认。

#### A2 — 视觉规范（含条件性要料）

| 类型 | 内容 |
|---|---|
| **人工输入** | 要料时补充：情绪板 3–5 张 / 版式 3–12 张 / 或至少 1 个网站链接 |
| **Claude 输出** | `artifacts/design/design_manual.md`（按 `skills/design_manual_skill.md`） |

要料是条件性暂停（见第五节），不是硬审阅点；素材达标自动继续。

#### A3 — case 逐个生成

| 类型 | 内容 |
|---|---|
| **人工输入** | 缺料时按 `case.md` 中的 `【待补】` 标记补充 |
| **Claude 输出** | 每个项目一个文件夹：`artifacts/cases/[项目名]/case.md` + `review.md`（按 `skills/ux_case_skill.md`） |

> **⛔ 审阅点 2 —— case（先样本，后批量）**
> - **样本机制**：先产出 1 个 case 的 case.md + review.md，让用户校准方向（事实是否准确、叙述策略是否合适、文案风格是否对路）。确认后再批量产出其余 case，最后整体确认。
> - **用户逐项检查**：
>   - review.md 的评分和缺口判断是否认可
>   - case.md 的事实是否与原始材料一致
>   - 所有 `【待补】` 标记是否需要补料
> - **解除条件**：用户对所有 case 内容确认 / 提出修改并经再次确认。
> - **下游使用规则**：确认后进入下一步时，**只取每个 case.md，review.md 不带入后续任何环节**（见铁律 5）。

#### A4 — 站点策略与结构

| 类型 | 内容 |
|---|---|
| **人工输入** | 无 |
| **Claude 输出** | `artifacts/strategy/website_strategy.md` → `artifacts/strategy/site_structure.md` |

**必须在审阅点 2 解除后才执行。** 这一步要读所有已确认的 case.md，根据每个 case 的定位、强项、评级来决定：首页突出哪几个案例、案例的排序弧线（锚点→深度→广度→潜力）、整站叙事主线、导航结构。case 没确认就做这步等于凭空设计。

> **⛔ 审阅点 3 —— 站点策略与结构**
> - **原因**：策略和结构决定整站如何组织内容，是 html_preview 和 project 的骨架来源，必须确认后才能往下。
> - **用户检查**：
>   - 案例排序逻辑是否合理（锚点是否是最强案例、品类是否交替）
>   - 首页突出的案例是否匹配目标岗位
>   - 导航结构和页面划分是否清晰
> - **解除条件**：用户确认策略与结构 / 提出修改并经再次确认。

---

### 区段 B · 低保真预览（自动执行，含审阅点 4）

| 类型 | 内容 |
|---|---|
| **人工输入** | 无 |
| **Claude 输出** | `artifacts/html_preview/`（取各 case.md 优化正文 + design_manual 的版式结构，review.md 与表层视觉绝不带入；按 `skills/html_preview_skill.md`） |

> **⛔ 审阅点 4 —— html_preview**
> - **验收清单**（用户对照检查）：
>   - 信息架构：导航和页面层级是否合理
>   - 内容完整性：每个 case 的脊柱段是否齐全
>   - 页面节奏：长短块是否有起伏，是否有连续流水账
>   - 跨案例差异：各 case 的开场和结构是否雷同
> - **解除指令**：用户明确发出「**在正式环境里制作网站**」。
> - **二次确认**：收到指令后**不立刻动手**。先复述将在 project 里做什么、引用哪些文件、预期产出，待用户回复「确认 / 开始」后才执行。

---

### 区段 C · 正式网站（自动执行，含审阅点 5）

| 类型 | 内容 |
|---|---|
| **人工输入** | 网站构建完成后，对照媒体清单把真实媒体放入 `project/material/` 替换占位 |
| **Claude 输出** | `project/` 完整网站（按 `skills/project_build_workflow.md` 六步：token → 组件 → 结构骨架 → 填内容 → 视觉动效 → 响应式验收）+ 一份媒体清单 |

**CMS 接口前置约定**：区段 C 开始前，先确定一份"内容数据接口约定"——project 按此约定构建组件和数据结构，使区段 D 的 CMS 可直接对接，避免事后返工。

**媒体替换闭环**：
- 构建时全部用占位图，输出媒体清单——列出每个占位的路径、比例、用途。
- 用户对照清单把真实媒体放入 `project/material/`。
- Claude 验证替换后的尺寸比例是否一致、有无遗漏，输出替换结果。

> **⛔ 审阅点 5 —— 网站验收 + 媒体替换**
> - **验收清单**：
>   - 响应式：移动端到桌面端布局正常
>   - token 一致性：所有视觉来自 design_manual，无写死数值
>   - 媒体替换：占位是否全部替换、比例是否一致
>   - 内容准确：与确认过的 case.md 一致
> - **解除指令**：用户明确发出「**制作cms**」。终止自动化流程，等用户主动发起。

---

### 区段 D · CMS（先建议后制作，含审阅点 6）

| 类型 | 内容 |
|---|---|
| **人工输入** | 基于 Claude 的方案建议，确认技术选型和可编辑范围 |
| **Claude 输出** | 先出 CMS 方案建议 → 确认后产出 `cms/` |

> **⛔ 审阅点 6 —— CMS 方案（先建议，后制作）**
> - **行为**：收到「制作cms」后，**先给出 CMS 制作建议**，不直接开工。建议至少覆盖：整体架构、与 project 的解耦方案（如何对接区段 C 的接口约定）、技术选型、内容模型设计、可编辑范围。
> - **解除条件**：用户基于建议提出具体要求或确认方案。
> - **执行**：按用户确认的方案制作 `cms/`，**全程保持与 project 解耦**。

---

## 五、要料机制（区段 A 内的条件性暂停）

制作 `design_manual.md` 时，若 `reference` 素材不全、模糊或散乱，**主动向用户要料**，达标后再继续，不要硬填。验收标准：
- 主视觉参考（情绪板）：3–5 张
- 图文版式：3–12 张
- 或至少：1 个网站链接（网站截图 / 链接优先）

制作 `case.md` 时，若原始材料不足以支撑某字段（缺指标、归因不清、角色含糊），按 `skills/ux_case_skill.md` 的要料规则标 `【待补】` 并向用户要料，**绝不杜撰**。

> 要料为条件性暂停，不属于六个硬审阅点；素材达标即自动继续。

---

## 六、审阅节点速查

| # | 触发位置 | 审阅对象 | 解除指令 / 条件 | 特殊机制 |
|---|---|---|---|---|
| 1 | profile.md 产出后 | 设计师人设基准 | 用户确认 profile | 提前独立审阅，避免人设错误传导 |
| 2 | case 产出后 | 样本 + 批量 case | 用户逐项确认 | 先样本校准，再批量；下游只取 case.md |
| 3 | 站点策略与结构产出后 | 案例排序 / 首页重点 / 导航 | 用户确认策略与结构 | 必须在 case 确认后才做，依赖 case 画像 |
| 4 | html_preview 完成后 | 结构 / 内容 / 节奏 | 「在正式环境里制作网站」 | 带验收清单 + 二次确认 |
| 5 | project 完成后 | 网站 + 媒体替换 | 「制作cms」 | 媒体替换闭环 + 验收清单 |
| 6 | CMS 阶段 | 架构方案 | 用户确认 CMS 方案 | 先建议后制作 + 接口前置约定 |