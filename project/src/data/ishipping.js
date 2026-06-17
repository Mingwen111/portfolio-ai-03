export const ishipping = {
  slug: 'ishipping',
  title: 'iShipping',
  titleEn: 'iShipping',
  tagline: 'Logistics Platform Homepage Redesign',
  hook: 'Logistics Platform Homepage Redesign',
  role: 'UX / UI Designer',
  timeline: 'Landing Page · Conversion',
  type: '物流平台官网首页改版',
  tags: ['Web Design', 'Landing Page', 'Logistics Platform', 'Conversion'],
  thumb: '/material/ishipping/thumb.jpg',
  cover: '/material/ishipping/cover.jpg',
  thumbAspect: '3/2',

  tldr: '面向新西兰电商卖家的物流集成平台，改版聚焦官网首页：重新组织内容、突出平台优势、强化注册入口。',

  overview: [
    { label: 'Role', value: 'UX / UI Designer' },
    { label: 'Type', value: '官网首页改版' },
    { label: 'Platform', value: 'Web · Landing Page' },
    { label: 'Market', value: '新西兰电商卖家' },
    { label: 'Discipline', value: 'Landing Page · Conversion' },
  ],

  sections: [
    {
      id: 'brief',
      eyebrow: 'Project Brief',
      heading: '02 — 用首页承接广告流量，转化注册',
      body: [
        '客户要用 Google、Facebook、Instagram 广告把本地电商卖家引到官网，首页必须接住这波流量：让人快速看懂 iShipping 的价值，并完成注册。',
        '任务不是重做整站，而是优化首页——价值更清晰、优势更易懂、CTA 更突出。客户定下的目标很明确：',
      ],
      infoGroups: [
        { label: 'Client Goal', items: ['提高首页转化率', '吸引新用户注册', '强化首页营销功能', '面向中小型电商与家庭企业'] },
      ],
    },
    {
      id: 'value',
      eyebrow: 'Product Value',
      heading: '03 — 首页要说清 iShipping 的核心优势',
      body: ['iShipping 帮中小卖家低门槛完成发货，主打低价、无发货量门槛和本地支持。首页要讲清的完整能力清单：'],
      infoGroups: [
        { label: 'Core Advantages', items: ['多快递服务商整合', 'NZ Post、Aramex、DHL、Fliway', 'Shopify、TradeMe、WooCommerce 订单同步', '支持手动录入订单', '比较快递价格', '批量打印面单', '包裹追踪', '无最低发货量门槛', '本地服务支持'] },
      ],
    },
    {
      id: 'issues',
      eyebrow: 'Existing Issues',
      heading: '04 — 旧首页的问题集中在识别和转化入口',
      body: ['旧首页内容齐备，却在首屏表达、视觉层级和行动引导上失分——用户既抓不住核心价值，也不容易被引导去注册。具体问题集中在：'],
      infoGroups: [
        { label: 'Main Issues', items: ['CTA 不明显，对比度不足', 'Logo 与文字层级接近，品牌识别弱', '产品特色位置不够突出', '部分模块缺少可点击暗示', '抽象图标不利于理解服务范围', '排版混乱，图片质量不稳定', '标题、正文和图片关联弱'] },
      ],
    },
    {
      id: 'competitor',
      eyebrow: 'Competitor Reference',
      heading: '05 — 取两家之长，补它们的短',
      body: ['两家各做对了一半，却都没把"价值清晰"和"信任建立"同时做好——先看它们各自的优劣：'],
      dual: {
        left: { label: 'Zappy', tone: 'neutral', items: ['优 · 文案直接、引导明确、轻量', '缺 · 风格泛化，物流识别度弱'] },
        right: { label: 'Starshipit', tone: 'neutral', items: ['优 · 专业可信、真实图片与插图', '缺 · 信息深，卖点被稀释'] },
      },
      infoGroups: [
        { label: 'iShipping 要合到一起的点', items: ['借鉴 Zappy 的直接文案和强 CTA', '借鉴 Starshipit 的专业感和信任信息', '避免信息过载', '突出低价、无门槛、本地支持'] },
      ],
    },
    {
      id: 'strategy',
      eyebrow: 'Design Strategy',
      heading: '06 — 从功能展示改为价值表达',
      body: ['改版不是加内容，而是重排已有内容：先说"为什么值得看"，再说"平台怎么用"，最后用可信信息和 CTA 收口。落成三条策略：'],
      infoGroups: [
        { label: 'Value First', items: ['首屏直接回应运费成本，而非平台介绍', '主标题：Still Paying Too Much for Shipping?'] },
        { label: 'Function as Benefit', items: ['功能翻译成卖家利益：更低运费、更少手动、更易管理订单和面单'] },
        { label: 'Trust Before Action', items: ['合作快递、平台集成、本地支持、用户评价先建立可信，再引导注册'] },
      ],
    },
    {
      id: 'structure',
      eyebrow: 'Homepage Structure',
      heading: '07 — 把首页排成一条转化路径',
      body: ['首页按浏览顺序重排成一条转化路径：建立价值 → 解释用法 → 展示优势与信任 → 引导注册。对应到下面这组区块：'],
      infoGroups: [
        { label: 'Homepage Sections', items: ['Hero · 运费痛点 + 主 CTA', 'How iShipping Works · 四步流程', 'Carrier Partners · 合作快递', 'Store Integration · 电商平台连接', 'Why Sellers Choose · 三类优势', 'Testimonials · 用户评价', 'Final CTA · 底部再引导'] },
      ],
    },
    {
      id: 'hero',
      eyebrow: 'Hero Section',
      heading: '08 — 首屏优先传达成本优势',
      body: ['首屏用 "Still Paying Too Much for Shipping?" 直接戳中小卖家最敏感的运费问题。副标题点明"一个平台预订多家快递、拿更好价格"，CTA 用 Start Saving 和 Explore More 对应立即行动与继续了解。'],
      media: { type: 'placeholder', aspect: '16/9', label: 'Hero Section 改版' },
      infoGroups: [
        { label: 'Design Decisions', items: ['主标题聚焦运费成本', '副标题说明平台核心能力', 'CTA 放在首屏高优先级', '减少首屏干扰信息', '强化物流发货场景感'] },
      ],
    },
    {
      id: 'how-it-works',
      eyebrow: 'How It Works',
      heading: '09 — 用四步流程降低理解成本',
      body: ['功能多，不如先讲清"怎么用"——四步说明从导入订单到追踪包裹的全过程：'],
      steps: [
        { num: '01', title: 'Import Your Orders', desc: '从 Shopify、TradeMe、WooCommerce 同步订单，或手动输入。' },
        { num: '02', title: 'Compare Courier Rates', desc: '比较不同快递价格，选择合适方案。' },
        { num: '03', title: 'Print & Pack', desc: '生成并打印面单，完成打包。' },
        { num: '04', title: 'Track Every Parcel', desc: '追踪包裹状态，减少后续查询成本。' },
      ],
    },
    {
      id: 'feature',
      eyebrow: 'Feature Communication',
      heading: '10 — 把平台能力翻译成卖家利益',
      body: ['功能区不罗列系统能力，而是围绕三个卖家利益展开：'],
      cards: [
        { title: 'Low Cost', desc: '更好的商业快递价格，无最低发货量门槛——每周只发几个包裹也能用平台价。' },
        { title: 'Easy to Use', desc: '一个后台管理订单、快递、标签和追踪，减少复制粘贴和手动处理。' },
        { title: 'Local Support', desc: '面向新西兰卖家的本地化服务，支持本地配送逻辑和 TradeMe 工作流。' },
      ],
    },
    {
      id: 'trust',
      eyebrow: 'Trust & CTA',
      heading: '11 — 用合作伙伴和评价补足信任',
      body: ['物流牵涉订单、地址、配送和客户体验，注册前需要可信信号。页面底部用 "Ship smarter. Spend less." 收口，再以 "Get Started Now" 引导注册。注册前提供的信任信号包括：'],
      infoGroups: [
        { label: 'Trust Elements', items: ['NZ Post', 'Aramex', 'DHL', 'Fliway', 'Shopify', 'TradeMe', 'WooCommerce', 'Customer Testimonials', 'Local Support'] },
      ],
    },
    {
      id: 'visual',
      eyebrow: 'Visual Direction',
      heading: '12 — 清晰、可信、适合快速扫读',
      body: ['视觉以清晰可信为核心，目标是提升首页扫读效率，具体改进有：'],
      infoGroups: [
        { label: 'Visual Improvements', items: ['强化首屏标题层级', '提升 CTA 对比度', '统一按钮和图标风格', '减少抽象装饰', '增强模块分区', '使用真实物流与电商场景视觉'] },
      ],
    },
    {
      id: 'outcome',
      eyebrow: 'Outcome',
      heading: '13 — 一个更聚焦的物流平台首页',
      highlight: true,
      body: [
        '改版把分散的功能介绍重组成清晰的转化结构：运费痛点吸引 → 流程解释 → 合作伙伴与评价建立信任 → 引导注册。',
        '重点不在复杂交互，而在商业网页的信息组织——让首页一眼说清"我是谁、适合谁、有什么优势、下一步做什么"。这次改版沉淀的价值：',
      ],
      infoGroups: [
        { label: 'Project Value', items: ['明确首页核心价值', '突出低价和无门槛', '梳理首页信息顺序', '强化 CTA 可见性', '提高平台可信感', '形成适合广告承接的首页结构'] },
      ],
    },
  ],

  prevCase: { slug: 'huanxin', title: '焕芯换电' },
  nextCase: null,
}
