export const tuling = {
  slug: 'tuling',
  title: '途灵出行',
  titleEn: 'Tuling',
  tagline: 'AI 智能行程规划与导航 APP',
  hook: 'AI 智能行程规划与导航 APP',
  role: 'UX / UI Designer',
  timeline: 'Mobile UX · AI Planning',
  type: 'iOS App',
  tags: ['Mobile UX', 'AI Planning', 'Trip Management', 'Navigation'],
  thumb: '/material/tuling/thumb.jpg',
  cover: '/material/tuling/cover.jpg',
  thumbAspect: '3/2',

  tldr: '把行程规划、AI 辅助与导航执行收进同一条体验：一次规划，出发即导航。',

  overview: [
    { label: 'Role', value: 'UX / UI Designer' },
    { label: 'Type', value: 'AI 行程规划与导航 App' },
    { label: 'Platform', value: 'iOS · 移动端' },
    { label: 'Focus', value: '多目的地连续出行' },
    { label: 'Discipline', value: 'AI Planning · Navigation' },
  ],

  sections: [
    {
      id: 'overview',
      eyebrow: 'Overview',
      heading: '02 — 从行程规划到导航执行',
      body: [
        '导航工具擅长把你带到一个地点，却不擅长组织"一天去好几个地方"。用户只能反复搜地址、手动排序，在导航和行程工具之间来回切换。',
        '途灵把行程规划、AI 辅助和导航执行收进同一条体验——一次规划，出发即导航。',
      ],
    },
    {
      id: 'problem',
      eyebrow: 'Problem',
      heading: '03 — 多目的地出行的体验断点',
      body: [
        '用户要的不是"到达一个点"，而是完成一组连续的出行任务。',
        '客户拜访、城市短途、自驾出行——地点顺序、时间、停留时长、路线都要同时盘算，而现有导航以单次目的地为核心，接不住完整行程。断点集中在这几处：',
      ],
      infoGroups: [
        { label: '典型断点', items: ['多个地点反复搜索', '目的地顺序手动判断', '计划与导航分散在不同工具', '到达一个点，还要重开下一段导航'] },
      ],
    },
    {
      id: 'research',
      eyebrow: 'Research',
      heading: '04 — 压力不在路线，在操作断点',
      body: ['访谈高频导航用户后发现：多目的地出行的真正压力，不在路线本身，而在"规划、排序、连续导航"之间反复手动操作。'],
      quotes: [
        { text: '多个地点挨个导航很麻烦。' },
        { text: '如果能帮我智能规划路线和日程，我会尝试。' },
        { text: '手机导航更常用，因为操作更方便。' },
        { text: '工作中经常需要来回跑，出行规划会很有用。' },
      ],
    },
    {
      id: 'opportunity',
      eyebrow: 'Opportunity',
      heading: '05 — 两类工具之间，留着一段没人接的空白',
      body: ['途灵的切入点，正是连接两类工具中间那段没人接住的空白——先看它们各自的强弱：'],
      dual: {
        left: { label: '地图导航工具', tone: 'neutral', items: ['强：实时定位、路线、路况', '弱：多目的地行程组织'] },
        right: { label: '行程规划工具', tone: 'neutral', items: ['强：计划整理与复用', '弱：实时导航承接'] },
      },
      infoGroups: [
        { label: '由此看到的机会', items: ['AI 可以降低初始规划成本', '移动端可以把计划、提醒、导航连成一条连续体验'] },
      ],
    },
    {
      id: 'direction',
      eyebrow: 'Design Direction',
      heading: '06 — AI 辅助规划，但不替用户决定',
      body: [
        '顺着这个机会，AI 被定位成"规划辅助者"而非"替你拿主意的人"：先帮你整理目的地和路线，再由你确认、调整、保存为可导航行程。',
        'AI 的价值不是给一个不可改的答案，而是把"想去哪里"到"怎么安排"的第一步成本降到最低。这一判断落成五个设计目标：',
      ],
      infoGroups: [
        { label: '设计目标', items: ['快速生成行程方案', '支持选择和调整目的地', '自动安排路线顺序和时间', '行程一键转为导航任务', '保留用户对 AI 结果的控制感'] },
      ],
    },
    {
      id: 'core-flow',
      eyebrow: 'Core Flow',
      heading: '07 — AI 行程规划体验闭环',
      body: ['把上面的目标串起来，是一条闭环主流程——AI 规划不是终点，导航执行才算完成：'],
      flows: [
        { name: 'Core Flow', steps: ['输入出行需求', 'AI 推荐目的地', '选择与调整', '生成路线和时间', '加入行程计划', '按计划导航'] },
      ],
    },
    {
      id: 'ai-strategy',
      eyebrow: 'AI Strategy',
      heading: '08 — 分步确认，降低 AI 出错成本',
      body: ['AI 规划拆成两步走，避免一次性推荐错误让用户放弃：先给候选目的地，用户勾选或替换；确认后再按位置、营业时间、停留时长和距离生成顺序。背后的设计判断：'],
      infoGroups: [
        { label: '设计判断', items: ['先推荐目的地，再生成路线', '候选地点支持勾选和替换', '行程结果支持重新生成', '可继续通过对话调整计划'] },
      ],
    },
    {
      id: 'trip-management',
      eyebrow: 'Trip Management',
      heading: '09 — 行程管理不只是清单',
      body: [
        '行程页不该是静态清单，而要回答三个问题：接下来去哪、什么时候出发、怎么进入导航。',
        '页面置顶最近行程，用地图路径和时间节点呈现安排，清单与日历负责长期复用。',
      ],
      media: { type: 'placeholder', aspect: '16/9', label: '行程管理页' },
      infoGroups: [
        { label: '设计判断', items: ['置顶最近行程，提升出发效率', '日历 + 清单降低理解成本', '地图路径帮助理解整体路线', '行程卡片快速查看节点'] },
      ],
    },
    {
      id: 'navigation',
      eyebrow: 'Navigation',
      heading: '10 — 从行程节点到导航任务',
      body: ['行程加入计划后，系统按时间提醒出发，把当前节点直接转成导航任务——不用重新搜地址，也不用在多个 App 间切换。这正是途灵的核心价值：让"规划好的行程"变成"可直接执行的导航"。'],
      flows: [
        { name: 'Execution Flow', steps: ['查看最近行程', '收到出发提醒', '一键进入导航', '到达后切换下一节点', '完成整段出行'] },
      ],
    },
    {
      id: 'vehicle',
      eyebrow: 'Vehicle Assistant',
      heading: '11 — 车辆能力作为出行增强',
      body: ['对智能车用户，车辆状态与远程控制是出行执行的增强项，服务于"出发前的准备"，而不是替代 AI 行程主流程，具体包含：'],
      infoGroups: [
        { label: 'Assistant Features', items: ['车辆状态查看', '远程解锁', '车辆召唤', '充电管理', '出行前状态确认'] },
      ],
    },
    {
      id: 'ui-foundation',
      eyebrow: 'UI Foundation',
      heading: '12 — 面向智能出行的视觉系统',
      body: ['深色背景加高亮强调色，突出地图路径、行程节点和关键操作。视觉系统服务于移动场景下的快速识别——一眼看懂路线、时间、下一步和当前位置。'],
      media: { type: 'placeholder', aspect: '16/9', label: '设计语言系统' },
      infoGroups: [
        { label: 'System Elements', items: ['深色背景', '高亮路径色', '行程卡片', '地图节点', '底部导航', '快捷操作按钮'] },
      ],
    },
    {
      id: 'outcome',
      eyebrow: 'Outcome',
      heading: '13 — 一个从规划到执行的 AI 出行体验',
      highlight: true,
      body: ['途灵把多目的地规划、AI 推荐、行程管理和导航执行收成一条连续体验：AI 降低规划成本，用户保留选择权，导航承接最终执行。'],
      media: { type: 'placeholder', aspect: '16/9', label: '关键界面总览' },
      infoGroups: [
        { label: 'Key Screens', items: ['AI 输入页 · 自然语言发起规划', '目的地推荐页 · 先选点再生成', '行程详情页 · 时间轴 + 地图路径', '导航执行页 · 节点一键导航', '车辆管理页 · 出行前准备'] },
        { label: 'Project Value', items: ['明确多目的地出行痛点', '建立 AI 行程规划流程', '连接行程管理与导航执行', '保留用户对 AI 的控制感', '形成移动端出行体验闭环'] },
      ],
    },
  ],

  prevCase: null,
  nextCase: { slug: 'nexelio', title: 'Nexelio' },
}
