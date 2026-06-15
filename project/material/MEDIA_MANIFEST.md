# Media Manifest — 媒体清单

所有路径均相对于 `project/` 根目录。构建期全部用占位图，真实媒体替换后删除本行注释。

---

## 途灵出行 (tuling/)

| 路径 | 比例 | 用途 | 状态 |
|---|---|---|---|
| `material/tuling/thumb.jpg` | 3:2 | 首页卡片缩略图 | 待替换 |
| `material/tuling/cover.jpg` | 21:9 | 案例页顶部封面 | 待替换 |
| `material/tuling/storyboard.jpg` | 16:9 | 故事板（FigJam 12格） | 待替换 |
| `material/tuling/ia.jpg` | 4:3 | IA 架构图 | 待替换 |
| `material/tuling/visual.jpg` | 16:9 | 设计语言系统 | 待替换 |
| `material/tuling/screens.jpg` | 16:9 | 五屏 UI 展示 | 待替换 |
| `material/tuling/testing.jpg` | 3:2 | 走查记录 | 待替换 |

---

## Nexelio (nexelio/)

| 路径 | 比例 | 用途 | 状态 |
|---|---|---|---|
| `material/nexelio/thumb.jpg` | 3:2 | 首页卡片缩略图 | 待替换 |
| `material/nexelio/cover.jpg` | 21:9 | 案例页顶部封面 | 待替换 |
| `material/nexelio/ia.jpg` | 4:3 | IA 架构图 | 待替换 |
| `material/nexelio/screens.jpg` | 16:9 | 关键界面展示 | 待替换 |

---

## 焕芯换电 (huanxin/)

| 路径 | 比例 | 用途 | 状态 |
|---|---|---|---|
| `material/huanxin/thumb.jpg` | 3:2 | 首页卡片缩略图 | 待替换 |
| `material/huanxin/cover.jpg` | 21:9 | 案例页顶部封面 | 待替换 |
| `material/huanxin/color-compare.jpg` | 3:2 | 品牌色对比 | 待替换 |
| `material/huanxin/logo-before-after.jpg` | 3:2 | LOGO 改版对比 Before/After | 待替换 |
| `material/huanxin/ip.jpg` | 4:3 | IP 形象展示 | 待替换 |
| `material/huanxin/screens-before-after.jpg` | 16:9 | 改版前后对比 Before/After | 待替换 |

---

## iShipping (ishipping/)

| 路径 | 比例 | 用途 | 状态 |
|---|---|---|---|
| `material/ishipping/thumb.jpg` | 3:2 | 首页卡片缩略图 | 待替换 |
| `material/ishipping/cover.jpg` | 21:9 | 案例页顶部封面 | 待替换 |
| `material/ishipping/hero-compare.jpg` | 16:9 | Hero 改版对比 | 待替换 |

---

## 使用方式

1. 把真实媒体文件放入对应的 `material/[项目]/` 目录，文件名与上表一致
2. 在对应的 `src/data/[项目].js` 中，将 `thumb` 和 `cover` 字段的路径从 `null` 更新为 `/material/[项目]/thumb.jpg`
3. 各 section 的 `media.src` 字段同理更新
4. `WorkCard` 组件的 `thumb` prop 非 null 时显示真实图片，null 时显示占位块
