export const nexelio = {
  slug: 'nexelio',
  title: 'Nexelio',
  titleEn: 'Nexelio',
  tagline: '企业内部培训平台 MVP 设计',
  hook: '企业内部培训平台 MVP 设计 · 在线培训系统',
  role: 'UX / UI Designer',
  timeline: 'B-end · Course Editor',
  type: 'Web 管理端 MVP',
  tags: ['B-end System', 'MVP', 'Training Management', 'Course Editor'],
  thumb: '/material/nexelio/thumb.jpg',
  cover: '/material/nexelio/cover.jpg',
  thumbAspect: '3/2',

  tldr: '围绕培训计划组织、课程创建、审核管理与进度追踪，搭建企业在线培训管理端 MVP。',

  overview: [
    { label: 'Role', value: 'UX / UI Designer' },
    { label: 'Type', value: '企业培训平台 MVP' },
    { label: 'Platform', value: 'Web 管理端' },
    { label: 'Core Users', value: '培训主管 + 讲师' },
    { label: 'Discipline', value: 'B-end · Course Editor' },
  ],

  sections: [
    {
      id: 'overview',
      eyebrow: 'Overview',
      heading: '02 — 从线下培训到在线管理',
      body: [
        '企业培训涉及计划制定、课程准备、通知、执行和评估，原本依赖人工沟通和分散文件，导致组织成本高、资源难复用、进度不透明。',
        '目标不是把线下培训照搬上线，而是搭一个支撑计划组织、课程生产和进度追踪的管理端平台。这次的交付范围包含：',
      ],
      infoGroups: [
        { label: 'Deliverables', items: ['信息架构', '核心流程', '管理端页面', '课程编辑器', 'UI Foundation'] },
      ],
    },
    {
      id: 'context',
      eyebrow: 'Business Context',
      heading: '03 — 多角色协作的培训流程',
      body: ['培训不是单人任务，而是多角色协作：主管组织流程，讲师生产内容，HR、部门负责人和学员参与需求、学习与结果。要找的，是其中最该优先解决的那部分。'],
      media: { type: 'placeholder', aspect: '16/9', label: '角色关系图' },
      infoGroups: [
        { label: '角色任务', items: ['培训主管：计划组织、课程审核、进度追踪', '讲师：课程创建、资源上传、内容维护', 'HR：培训记录、入职培训、员工成长', '部门负责人：培训需求、团队完成情况', '学员：接收任务、完成学习、提交反馈'] },
      ],
    },
    {
      id: 'mvp-scope',
      eyebrow: 'MVP Scope',
      heading: '04 — 先聚焦能启动流程的两个角色',
      body: ['主管决定计划能否推进，讲师决定课程能否上线——这两个角色构成培训流程的启动闭环。学员端依赖计划和课程先就位，因此放到后续阶段：'],
      dual: {
        arrow: false,
        left: { label: 'MVP 核心角色', tone: 'accent', items: ['培训主管 · 决定计划能否组织推进', '讲师 · 决定课程能否创建上线'] },
        right: { label: '后续阶段', tone: 'neutral', items: ['完整学员端', '深度报表', '复杂考试', '企业级权限配置'] },
      },
      media: { type: 'placeholder', aspect: '4/3', label: '角色优先级矩阵' },
    },
    {
      id: 'research',
      eyebrow: 'Research',
      heading: '05 — 访谈验证了聚焦方向',
      body: ['访谈主管和讲师两类高影响角色后，反复出现三个发现，也确认了计划管理与课程管理是最该先上线的两个场景：'],
      infoGroups: [
        { label: 'Key Findings', items: ['培训组织依赖人工沟通', '课程资源分散，管理成本高', '审核与通知混杂，关键任务易遗漏'] },
      ],
    },
    {
      id: 'workflow',
      eyebrow: 'Workflow & Pain Points',
      heading: '06 — 两条核心任务流',
      body: ['主管组织计划并追踪进度，讲师创建课程并完成审核上线——两条任务流共同决定 MVP 能否跑通基础闭环：'],
      flows: [
        { name: '培训主管任务流', steps: ['创建计划', '分配课程 / 讲师', '审核课程', '追踪进度', '评估结果'] },
        { name: '讲师任务流', steps: ['接收任务', '创建课程', '上传资源', '编辑内容', '提交审核', '管理课程'] },
      ],
      infoGroups: [
        { label: '培训主管痛点', items: ['计划创建复杂', '课程和讲师筛选低效', '审核通知易遗漏', '进度状态不清晰'] },
        { label: '讲师痛点', items: ['任务入口不明显', '课程资源管理分散', '复杂章节难定位', '审核状态不透明'] },
      ],
    },
    {
      id: 'goals',
      eyebrow: 'Design Goals',
      heading: '07 — 把痛点收敛成四个设计目标',
      body: ['把上面两条任务流里的高频痛点，收敛成贯穿后续所有页面决策的四个目标：'],
      infoGroups: [
        { label: '降低使用门槛', items: ['清晰导航', '统一组件', '新手引导'] },
        { label: '提升管理效率', items: ['搜索筛选', '状态标签', '关键操作前置'] },
        { label: '强化信息可视化', items: ['首页看板', '待办任务', '进度追踪'] },
        { label: '优化编辑体验', items: ['层级导航', '资源库', '审核反馈'] },
      ],
    },
    {
      id: 'features',
      eyebrow: 'MVP Features',
      heading: '08 — 功能取舍：只保证核心闭环跑通',
      body: ['功能优先级只回答一句话：计划能创建、课程能上线、进度能追踪。其余先不做：'],
      dual: {
        arrow: false,
        left: { label: 'Must Have', tone: 'pos', items: ['首页看板', '培训计划管理', '课程管理', '课程编辑器', '审核通知', '进度追踪'] },
        right: { label: 'Not Now', tone: 'neutral', items: ['完整学员端', '复杂考试系统', '移动端适配', '深度数据分析'] },
      },
    },
    {
      id: 'ia',
      eyebrow: 'Information Architecture',
      heading: '09 — 按用户任务组织导航',
      body: ['信息架构按用户任务而非部门组织：首页聚合状态，培训计划负责组织，课程管理负责内容，数据报表负责结果——减少跨模块查找成本。'],
      media: { type: 'placeholder', aspect: '4/3', label: '信息架构图' },
      infoGroups: [
        { label: 'Core Modules', items: ['首页：待办任务、数据概览、审核通知', '培训计划：创建、筛选、审核、追踪', '课程管理：课程创建、资源管理、审核状态', '数据报表：完成率、反馈、培训结果', '系统设置：角色权限、基础配置'] },
      ],
    },
    {
      id: 'ui-foundation',
      eyebrow: 'UI Foundation',
      heading: '10 — 支撑复杂后台的界面基础',
      body: ['后台要长期承载表格、状态、筛选、通知和数据模块。统一颜色、字号、按钮、标签、表格和卡片，让高频页面可复用、可扩展。'],
      media: { type: 'placeholder', aspect: '16/9', label: '组件展示图' },
      infoGroups: [
        { label: 'System Elements', items: ['颜色：稳定可信的企业化主色', '字号：适配表格、标题、数据、说明', '组件：按钮、标签、表格、卡片、筛选器、通知', '复用：计划与课程管理共用布局'] },
      ],
    },
    {
      id: 'flow-01',
      eyebrow: 'Flow 01',
      heading: '11 — 培训计划管理',
      body: ['围绕创建、分配、发布、追踪组织页面，回应主管"计划创建复杂、筛选低效、进度不清晰"的痛点。完整管理流程如下：'],
      flows: [
        { name: '培训计划管理流程', steps: ['创建计划', '选择对象', '添加课程 / 讲师', '发布计划', '跟踪进度'] },
      ],
      media: { type: 'placeholder', aspect: '16/9', label: '培训计划管理界面' },
      infoGroups: [
        { label: 'Design Decisions', items: ['主操作前置，降低创建成本', '搜索与筛选，提高检索效率', '状态标签，快速判断阶段', '折叠进阶信息，减少列表负担'] },
      ],
    },
    {
      id: 'flow-02',
      eyebrow: 'Flow 02',
      heading: '12 — 课程创建与审核',
      body: ['课程编辑器是全系统复杂度最高的页面：左侧层级导航、中间画布、资源库和审核状态反馈，一起压低复杂内容编辑的认知负担。课程从创建到审核的流程：'],
      flows: [
        { name: '课程创建与审核流程', steps: ['新建课程', '上传资源', '编辑章节', '预览课程', '提交审核'] },
      ],
      media: { type: 'placeholder', aspect: '16/9', label: '课程编辑器界面' },
      infoGroups: [
        { label: 'Design Decisions', items: ['左侧层级导航，快速定位章节', '中间画布聚焦当前内容', '资源库集中管理课件、图片、视频', '审核状态反馈，减少等待不确定性'] },
      ],
    },
    {
      id: 'outcome',
      eyebrow: 'Outcome',
      heading: '13 — 一个可扩展的培训管理端 MVP',
      highlight: true,
      body: ['Nexelio 把计划组织、课程创建、审核管理和进度追踪收敛成管理端核心闭环，形成一个可扩展的培训管理平台原型——最终落到三类关键页面与五点项目价值：'],
      infoGroups: [
        { label: 'Key Screens', items: ['首页看板 · 待办、数据、审核、引导', '培训计划页 · 状态标签 + 筛选 + 操作入口', '课程编辑器 · 目录 / 画布 / 设置三栏'] },
        { label: 'Project Value', items: ['明确核心用户', '收敛 MVP 范围', '搭建信息架构', '优化关键流程', '沉淀后台组件规范'] },
      ],
    },
  ],

  prevCase: { slug: 'tuling', title: '途灵出行' },
  nextCase: { slug: 'huanxin', title: '焕芯换电' },
}
