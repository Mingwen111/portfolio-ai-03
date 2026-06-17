export const huanxin = {
  slug: 'huanxin',
  title: '焕芯换电',
  titleEn: 'Huanxin',
  tagline: '电动车换电小程序改版升级 / 内测版体验优化',
  hook: '电动车换电小程序改版升级 · 内测版体验优化',
  role: 'UX / UI Designer',
  timeline: 'Service Redesign · Brand',
  type: '微信小程序改版',
  tags: ['Service Redesign', 'Mini Program', 'Battery Swap', 'Brand Upgrade'],
  thumb: '/material/huanxin/thumb.jpg',
  cover: '/material/huanxin/cover.jpg',
  thumbAspect: '3/2',

  tldr: '面向电动两轮车用户的换电小程序，在内测阶段对品牌识别、信息层级和电柜查找流程做系统优化，为正式推广前提升可用性和品牌完成度。',

  overview: [
    { label: 'Role', value: 'UX / UI Designer' },
    { label: 'Type', value: '换电小程序改版' },
    { label: 'Platform', value: '微信小程序' },
    { label: 'Stage', value: '内测版体验优化' },
    { label: 'Discipline', value: 'Service Redesign · Brand' },
  ],

  sections: [
    {
      id: 'overview',
      eyebrow: 'Overview',
      heading: '02 — 正式推广前的体验打磨',
      body: [
        '焕芯换电是面向电动两轮车用户的换电小程序，本次优化发生在内测阶段。',
        '已有版本在视觉一致性、品牌识别和核心路径效率上暴露问题——优化不只是换皮，而是围绕高频换电路径打磨：更快找到信息、更快判断、更快换电。',
      ],
    },
    {
      id: 'context',
      eyebrow: 'Context',
      heading: '03 — 换电场景要求快速、明确、低干扰',
      body: [
        '内测版功能齐了，但信息层级分散、品牌感弱、关键入口不够突出，高频任务里仍要花时间识别。',
        '换电用户在移动中操作、时间有限，整个体验里要快速完成的核心任务其实就这几件：',
      ],
      infoGroups: [
        { label: '核心任务', items: ['查看电池状态', '查找附近电站', '确认可用电柜', '执行开柜换电', '管理个人权益与服务'] },
      ],
    },
    {
      id: 'problems',
      eyebrow: 'Existing Problems',
      heading: '04 — 问题集中在识别、信息和流程',
      body: ['内测版的问题不只是完成度，而是直接拖慢了换电任务的效率，集中在四个方面：'],
      problems: [
        { label: '品牌识别弱', desc: '旧 Logo 和配色缺少科技感与记忆点，难以形成稳定的品牌印象。' },
        { label: '信息层级混乱', desc: '页面信息冗余，电量、续航、温度、电柜可用情况等核心信息不够突出。' },
        { label: '操作路径偏长', desc: '查询格口和开柜需要多步识别，部分页面没有明确的操作入口。' },
        { label: '页面一致性不足', desc: '不同页面的按钮、图标和模块组织不统一，影响使用感和品牌感。' },
      ],
    },
    {
      id: 'feedback',
      eyebrow: 'User Feedback',
      heading: '05 — 内测反馈印证了优化方向',
      body: ['反馈集中在两层：换电流程的效率问题，以及推广前的识别和信任问题。顺着这些反馈，优化机会变得清晰：'],
      stats: [
        { value: '85%', desc: '用户认为现有换电流程麻烦' },
        { value: '50%', desc: '用户认为界面信息杂乱' },
        { value: '45%', desc: '用户能回忆起品牌名称和 Logo' },
      ],
      infoGroups: [
        { label: '设计机会', items: ['让核心信息更突出', '让开柜路径更短', '让品牌视觉更容易被记住', '让不同页面形成统一体验'] },
      ],
    },
    {
      id: 'strategy',
      eyebrow: 'Design Strategy',
      heading: '06 — 信息聚焦、流程优化、品牌强化',
      body: ['基于问题和反馈，优化策略收敛成三个方向，分别回应识别、效率和品牌：'],
      infoGroups: [
        { label: '信息聚焦', items: ['筛选换电场景中最关心的信息', '减少次要字段干扰', '提升页面扫读效率'] },
        { label: '流程优化', items: ['优化附近电站、电柜查找、开柜路径', '减少页面之间反复判断'] },
        { label: '品牌强化', items: ['品牌色、Logo、IP 形象统一', '在能源出行场景中更具记忆点'] },
      ],
    },
    {
      id: 'brand',
      eyebrow: 'Brand Upgrade',
      heading: '07 — 用更清晰的识别强化产品记忆',
      body: [
        '旧品牌色偏暖，亲和却缺科技感，也容易和生活服务类产品混淆。新版转向更具科技感和信任感的蓝色系统。',
        'Logo 把"换电、电池、焕新"与品牌名绑得更紧；IP 形象让品牌不止停留在图标，而能在界面中持续被记住。',
      ],
      media: { type: 'placeholder', aspect: '16/9', label: '品牌升级（色彩 · Logo · IP）' },
      infoGroups: [
        { label: '品牌升级内容', items: ['品牌色从暖橙调整为科技蓝', 'Logo 强化电能与换电场景关联', 'IP 形象提升识别度与情感连接', '页面图标统一到新品牌体系'] },
      ],
    },
    {
      id: 'home',
      eyebrow: 'Home & Battery',
      heading: '08 — 首页优先回答"现在能不能继续骑"',
      body: ['首页和电池卡片是进入小程序的第一判断点。新版只留电量、续航、温度等高频信息，次要信息收进详情页，并用更强的 CTA 引导进入附近电站和开柜。'],
      media: { type: 'placeholder', aspect: '16/9', label: '首页与电池监控卡片' },
      infoGroups: [
        { label: '设计调整', items: ['电池卡片只展示高频状态', '次要信息收纳到详情页', '核心操作入口前置', 'CTA 尺寸和层级增强', 'IP 元素辅助品牌识别'] },
      ],
    },
    {
      id: 'stations',
      eyebrow: 'Nearby Stations',
      heading: '09 — 从"找到最近电站"到"找到合适电站"',
      body: ['内测版只显示少量站点，用户得点进去才知道合不合适。新版展示多个电站，把距离、电池型号、可用/可还电池直接放到列表层——从"哪里最近"变成"哪里最适合现在去"。'],
      media: { type: 'placeholder', aspect: '16/9', label: '附近电站页面' },
      infoGroups: [
        { label: '设计调整', items: ['展示多个附近电站', '增加筛选和信息区分', '突出电池型号、可用/可还电池', '减少进详情页才发现不合适'] },
      ],
    },
    {
      id: 'cabinet',
      eyebrow: 'Cabinet Search Flow',
      heading: '10 — 以电柜为单位缩短识别路径',
      body: ['旧流程以电站为起点，要逐层识别电站、电柜、格口。新版改以电柜为单位直接展示核心信息——重点不是减少页面数，而是减少每一步要判断的信息量：'],
      dual: {
        arrow: true,
        left: { label: '优化前', tone: 'neg', items: ['以充电站为单位查找', '每一步都要仔细识别', 'CTA 较弱，部分页面无法直接开柜'] },
        right: { label: '优化后', tone: 'pos', items: ['以电柜为单位展示核心信息', '突出可用 / 可还电池', '每个关键页面都能开柜', '增强 CTA，降低操作犹豫'] },
      },
    },
    {
      id: 'my-page',
      eyebrow: 'My Page',
      heading: '11 — 承接身份、权益和转化',
      body: ['"我的"不只是个人信息页，还承接会员权益、常用服务和服务入口。新版把身份、月卡权益和关键服务模块化前置，为正式推广后的转化打底。'],
      media: { type: 'placeholder', aspect: '16/9', label: '我的页面' },
      infoGroups: [
        { label: '设计调整', items: ['用户身份和权益状态前置', '月卡权益模块重点展示', '常用服务与更多服务分区', '关键操作入口视觉强化'] },
      ],
    },
    {
      id: 'outcome',
      eyebrow: 'Outcome',
      heading: '12 — 更清晰、更高效、更有品牌感',
      highlight: true,
      body: ['焕芯换电把分散的视觉、信息和流程问题收敛成三件事：品牌统一、信息降噪、核心路径提效——换电服务从"逐步查找"转向"快速判断与操作"。这次优化沉淀下来的价值：'],
      infoGroups: [
        { label: 'Project Value', items: ['识别内测版体验问题', '强化品牌识别', '降低信息识别成本', '优化换电核心路径', '提升关键操作可达性', '形成更统一的小程序体验'] },
      ],
    },
  ],

  prevCase: { slug: 'nexelio', title: 'Nexelio' },
  nextCase: { slug: 'ishipping', title: 'iShipping' },
}
