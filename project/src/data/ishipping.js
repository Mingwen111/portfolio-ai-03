export const ishipping = {
  slug: 'ishipping',
  title: 'iShipping',
  titleEn: 'iShipping',
  tagline: '旧版首页在说我是什么，没在说你能省什么',
  hook: '从「告知产品是什么」到「消除注册顾虑」',
  role: 'UX/UI 设计师（竞品分析 + 内容策略 + 视觉设计）',
  timeline: '2025.05 · 约 2.5 周',
  type: 'Web 营销官网 · B端改版',
  tags: ['B端', '改版', '物流/跨境电商', '营销官网'],
  thumb: '/material/ishipping/thumb.jpg',
  cover: '/material/ishipping/cover.jpg',
  thumbAspect: '3/2',
  client: 'iShipping（新西兰 3PL 物流平台）',

  tldr: 'iShipping 旧版首页有内容，但没有留住用户的理由——视觉老化、信息层级混乱、引导路径模糊。改版把每一屏的内容决策从「功能展示」切换成「消除注册顾虑」。',

  overview: [
    { label: 'Role', value: 'UX/UI 设计师（竞品 + 内容策略 + 视觉）' },
    { label: 'Timeline', value: '约 2.5 周 · 2025.05' },
    { label: 'Platform', value: 'Web 营销官网' },
    { label: 'Client', value: '新西兰 3PL 物流平台' },
    { label: 'Goal', value: '提高首页转化率，吸引新用户注册' },
  ],

  sections: [
    {
      id: 'problem',
      heading: '01 — 旧版首页有内容，但没有留住用户的理由',
      body: [
        'iShipping 是新西兰一家第三方物流（3PL）平台，对接 NZPost、Aramex、DHL、Fliway 等快递，帮助中小型电商卖家整合比价和自动化发货。',
        '旧版首页有 Hero 区、有功能模块、有合作伙伴 Logo——但三个问题让它失效：',
      ],
      problems: [
        { label: '视觉风格落后', desc: '品牌视觉老化，专业感不足，与竞品对比显得过时' },
        { label: '信息层级混乱', desc: '各模块并排堆叠，用户扫一眼找不到重点' },
        { label: '引导路径不清', desc: 'CTA 存在但优先级混乱，行动路径模糊' },
      ],
    },
    {
      id: 'competitive',
      heading: '02 — 竞品：Zappy 解决了亲切感，Starshipit 解决了可信度，两者都没解决价值清晰',
      competitors: [
        {
          name: 'Zappy',
          pros: '操作流程清晰，品牌调性有辨识度，轻松感降低了使用新平台的心理门槛。',
          cons: '信息节奏紧凑，缺乏视觉分组，功能堆在一起，用户难以识别「哪个对我最重要」。',
        },
        {
          name: 'Starshipit',
          pros: '专业形象建立扎实，模块层次分明。',
          cons: '首页内容密度高，把所有功能摊开展示，卖点反而被稀释；功能展示概略，说服力不足。',
        },
      ],
      insight: 'iShipping 的目标用户是中小型电商卖家，他们进首页想知道的是：这个平台能给我解决什么问题，我能相信吗？两家竞品各自做对了一件事，但都没有做到同一件事：直接告诉用户能省多少钱、为什么能省。',
    },
    {
      id: 'strategy',
      heading: '03 — 5 条设计策略，每条对应一个已知的转化障碍',
      body: ['把用户从进入首页到完成注册的路径拆开，对应 5 条策略：'],
      strategies: [
        { strategy: '首屏清晰传达核心价值', barrier: '不知道这个产品做什么', placement: 'Hero 文案' },
        { strategy: '突出产品核心优势与差异点', barrier: '不知道为什么选 iShipping', placement: '差异化卡片区' },
        { strategy: '展示使用流程', barrier: '不知道怎么用', placement: 'How it Works' },
        { strategy: '强化信任背书与价值证明', barrier: '不相信有效', placement: '合作伙伴 + 用户评价' },
        { strategy: '利用心理动因激发注册意愿', barrier: '不觉得现在要注册', placement: '数据背书 + 最终 CTA' },
      ],
    },
    {
      id: 'hero',
      heading: '04 — 首屏：Hero 文案从「我是什么」换成「你的问题是什么」',
      body: [
        '旧版标题：「iShipping — Your All-in-One Shipping Solution」——陈述品类，回答了「这是什么工具」，但没有回答「这个工具跟我有什么关系」。',
        '改版后：「Still Paying Too Much for Shipping?」——损失框架比功能陈述对转化的作用更直接：激活的是用户对「继续多付钱」的厌恶感，而不是对「试用新工具」的好奇心。',
        'CTA 做权重分层：「Start Saving」填充色（主 CTA）、「Explore More」描边色（次 CTA）。用视觉层级告诉用户「如果只点一个，点哪个」。',
      ],
      media: { type: 'placeholder', aspect: '16/9', label: 'Hero 改版对比' },
    },
    {
      id: 'how-it-works',
      heading: '05 — How it Works：4 步流程让用户在注册前看到全貌',
      steps: [
        { num: '01', title: 'Import Your Orders', desc: '从 Shopify、TradeMe 或 WooCommerce 同步，或手动录入。避免复制粘贴错误，每周节省数小时。' },
        { num: '02', title: 'Compare Courier Rates', desc: '即时对比 NZPost、Aramex、DHL、Fliway 等快递价格，拿到通常只有大客户才能享受的折扣价。' },
        { num: '03', title: 'Print & Pack', desc: '批量打印运单，支持退货处理和地址问题修正。' },
        { num: '04', title: 'Track Every Parcel', desc: '全程追踪，所有订单、快递商、运单在一个界面管理。' },
      ],
      caption: '线性步骤比功能列表消耗更少的认知资源。用户不需要在注册前理解每个功能的细节，只需要知道「我需要做几件事，是哪几件事」——这是降低注册门槛最直接的方式。',
    },
    {
      id: 'why-choose',
      heading: '06 — Why Choose：3 张卡片，每张只打一个中小卖家的顾虑',
      cards: [
        {
          title: 'Low Cost · Wholesale Rates',
          subtitle: 'No Volume Minimums',
          desc: '即使每周只发几个包裹，也能拿到通常只有大客户才有资格享受的折扣价。',
          target: '针对的顾虑：我的单量不够多，折扣和我没关系。',
        },
        {
          title: 'Easy to Use · One Dashboard',
          subtitle: 'Total Visibility',
          desc: '所有订单、快递商、运单在一个界面管理，跨平台，支持批量打印、退货处理、地址问题修正。',
          target: '针对的顾虑：多个平台之间来回切换太麻烦。',
        },
        {
          title: 'Local Support · Made for NZ Sellers',
          subtitle: 'Not a repackaged global tool',
          desc: '支持 TradeMe 工作流、新西兰地区配送逻辑，7 天本地支持。',
          target: '针对的顾虑：出了问题找不到人。',
        },
      ],
    },
    {
      id: 'trust',
      heading: '07 — 合作伙伴 + 用户评价：信任建立的两个层次',
      body: [
        '合作伙伴：两列并排——「Work with Trusted Couriers」（NZPost、Aramex、DHL）和「Seamless Integration with Your Store」（Shopify、WooCommerce、TradeMe）。传达一个完整信息：你现在用的快递商和电商平台都在这里，不需要额外配置。',
        '用户评价放在「流程」和「差异点」之后：用户已经知道产品做什么，这时看到具体评价才能对号入座，而不是对着陌生产品看无法判断真假的好评。',
      ],
      quotes: [
        {
          text: 'I\'m a small store — getting bulk courier rates with no contract? That\'s huge. We\'re saving about 30% per parcel. That adds up fast.',
          author: 'Mike T., Shopify Store Owner',
        },
        {
          text: 'Used to take us 2 hours a day to sort orders and labels. Now it\'s under 30 minutes — everything syncs automatically.',
          author: 'Sarah R., TradeMe Seller',
        },
      ],
    },
    {
      id: 'cta',
      heading: '08 — 数据收尾：在用户经历 5 屏之后再说「免费」',
      stats: [
        { value: '2999+', desc: 'Happy NZ Sellers' },
        { value: '1hr', desc: 'Avg. Support Response Time' },
        { value: '40000', desc: 'Free Courier Bags Delivered' },
      ],
      body: ['「免费」在整个页面只出现这一次，放在最后——用户在经历 5 屏信息建立后，最后一道顾虑是「注册有没有成本」，这时才把「免费」端出来，不是在不了解产品时就用免费吸引。'],
    },
    {
      id: 'retro',
      heading: '10 — 复盘',
      highlight: true,
      body: [
        '这个项目最有意思的地方：官网设计和产品设计的切入点不同。产品设计先问「用户任务是什么」，官网设计先问「用户顾虑是什么」。顾虑消除掉，注册行为才会发生。',
        '「首屏放什么」是内容策略问题，不是视觉问题——先定内容逻辑，再做布局和视觉，避免视觉做完后发现内容逻辑没想清楚，还需要推翻重来。',
      ],
    },
  ],

  prevCase: { slug: 'huanxin', title: '焕芯换电' },
  nextCase: null,
}
