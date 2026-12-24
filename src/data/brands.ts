export type CategoryId =
  | 'stable'
  | 'cheap'
  | 'value'
  | 'high-speed'
  | 'beginner'
  | 'unlimited-time';

export interface BrandPlan {
  name: string;
  monthly: string;
  quarterly?: string;
  halfYearly?: string;
  yearly?: string;
  oneTime?: string;
  traffic: string;
  multiplier: string;
}

export interface BrandFAQ {
  q: string;
  a: string;
}

export interface BrandProfile {
  rank: number;
  slug: string;
  name: string;
  isFeatured: boolean;
  logo: string;
  registerUrl: string;
  registerUrls?: string[];
  summary: string;
  positioning: string;
  startingPrice: string;
  yearlyPrice: string;
  trafficQuota: string;
  trafficMultiplier: string;
  resetRule: string;
  lineType: string;
  protocols: string[];
  nodeRegions: string;
  clients: string[];
  deviceLimit: string;
  promo: string;
  scenarios: string[];
  categories: CategoryId[];
  years: ('2026' | '2027')[];
  plans: BrandPlan[];
  pros: string[];
  cons: string[];
  refundPolicy: string;
  faqs: BrandFAQ[];
  sources: string[];
  lastVerified: string;
  verificationNote: string;
}

export const BRANDS: BrandProfile[] = [
  {
    rank: 1,
    slug: 'bianyuan-jiedian',
    name: '边缘节点',
    isFeatured: true,
    logo: '/images/brands/bianyuan-jiedian.webp',
    registerUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    summary:
      '全站唯一主推品牌。采用全线 IPLC 专线架构，全节点 1x 流量倍率且不限同时在线设备数，兼顾月付、限时年付及 100G 永久不限时包，适合晚高峰稳定性、AI 工具与流媒体用户。',
    positioning: '全站唯一主推 · 全线 IPLC 专线 · 1x 倍率多场景主力梯子',
    startingPrice: '¥22/月起（优惠后约 ¥17.6）',
    yearlyPrice: '¥98/年（限时年付 45GB/月）',
    trafficQuota: '45GB–120GB/月（另含 100GB 不限时包）',
    trafficMultiplier: '1x（全节点按 1:1 计费）',
    resetRule: '月付/年付按账单周期重置，支持手动重置流量（以官网面板为准）',
    lineType: '全线 IPLC 国际私有专线',
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray/VLESS（以订阅下发为准）'],
    nodeRegions: '第三方资料标注覆盖 200+ 全球节点（AI 工具建议避开香港节点，完整地区以官网为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'FlClash', 'v2rayN', 'sing-box'],
    deviceLimit: '不限同时在线设备数',
    promo: '参考优惠码 xk808（8 折优惠，实际折扣以官网结算页为准）',
    scenarios: ['晚高峰稳定办公', 'ChatGPT/Claude 访问', '4K 流媒体', '多设备共用'],
    categories: ['stable', 'value', 'high-speed', 'unlimited-time'],
    years: ['2026', '2027'],
    plans: [
      { name: '极界·标准套餐', monthly: '¥22', traffic: '120GB / 月', multiplier: '1x' },
      { name: '限时年付套餐', monthly: '—', yearly: '¥98', traffic: '45GB / 月', multiplier: '1x' },
      { name: '永久不限时 100G', monthly: '—', oneTime: '¥100', traffic: '100GB（一次性）', multiplier: '1x' },
    ],
    pros: [
      '全站唯一主推方案，全线 IPLC 专线架构与 1x 倍率计费清晰透明',
      '不限同时在线设备数量，适合电脑、手机、平板协同使用',
      '同时提供月付 ¥22、限时年付 ¥98 与 ¥100 永久不限时包，试错成本低',
    ],
    cons: [
      '香港地区节点通常不适合直接访问部分 AI 服务，需切换美/日/新节点',
      '部分实时节点负载与售后退款细则待官方进一步公开核验',
    ],
    refundPolicy: '待核验（公开资料暂无明确无条件退款条款，建议先选月付或小额测试）',
    faqs: [
      { q: '边缘节点适合作为 2026–2027 年主力梯子吗？', a: '其全线 IPLC 专线、1x 倍率及不限设备数的设计兼顾了日常办公、AI 工具与流媒体场景，建议先以月付档位验证本地宽带晚高峰表现。' },
      { q: '边缘节点的 100G 永久不限时包有什么用？', a: '适合低频使用或作为主线之外的备用流量包，在流量未耗尽前不受月度清零限制（具体有效期以官网服务条款为准）。' },
    ],
    sources: ['https://jichangssr.vip/airports/bianyuan-jiedian/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '商业披露：边缘节点为本站唯一主推品牌；节点总数及部分面板细节源自第三方公开资料，标注为参考信息。',
  },
  {
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    isFeatured: false,
    logo: '/images/brands/jilianyun.webp',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    summary:
      '多站 BGP 中转结合全 IPLC 专线架构，覆盖 100GB 至 1TB 多档月付、¥96 限时年付体验包以及 ¥399（600GB）不限时套餐，全节点 1x 倍率且不限客户端数。',
    positioning: '多周期梯度齐全 · 1x 倍率 · 大流量与不限时兼备',
    startingPrice: '¥18/月起（100GB/月）',
    yearlyPrice: '¥96/年起（限时年付 60GB/月）',
    trafficQuota: '60GB–1.0TB/月（另含 600GB 不限时包）',
    trafficMultiplier: '1x（全节点 1:1 计费）',
    resetRule: '月付/年付按周期重置（不限时包用完为止，具体规则以官网为准）',
    lineType: '多站 BGP 中转 + 全 IPLC 专线',
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray（以订阅为准）'],
    nodeRegions: '第三方资料标注 150+ 节点，覆盖港/日/新/美/欧等主流地区',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box'],
    deviceLimit: '不限同时在线客户端数量',
    promo: '参考优惠码 JLY888（专享优惠及 1/2/3 年付阶梯折扣以官网结算为准）',
    scenarios: ['大流量需求', '多设备家庭共享', 'AI 与流媒体', '长期备用'],
    categories: ['stable', 'value', 'high-speed', 'unlimited-time'],
    years: ['2026', '2027'],
    plans: [
      { name: '基础套餐', monthly: '¥18', yearly: '¥172.8', traffic: '100GB / 月', multiplier: '1x' },
      { name: '进阶套餐', monthly: '¥32', yearly: '¥307.2', traffic: '200GB / 月', multiplier: '1x' },
      { name: '旗舰套餐', monthly: '¥61', yearly: '¥585.6', traffic: '500GB / 月', multiplier: '1x' },
      { name: '尊享套餐', monthly: '¥122', yearly: '¥1171.2', traffic: '1.0TB / 月', multiplier: '1x' },
      { name: '限时年付体验', monthly: '—', yearly: '¥96', traffic: '60GB / 月', multiplier: '1x' },
      { name: '不限时套餐', monthly: '—', oneTime: '¥399', traffic: '600GB（一次性）', multiplier: '1x' },
    ],
    pros: [
      '套餐档位从 60GB 到 1TB 完整覆盖，并有 600GB 不限时大包可选',
      '全节点 1x 倍率且不限同时使用设备数',
    ],
    cons: [
      '公开资料明确标注不接受退款服务',
      '福建、新疆等特殊网络区域下单前需谨慎评估连通性',
    ],
    refundPolicy: '明确不接受退款服务（建议先购月付基础档测试）',
    faqs: [
      { q: '极连云支持退款吗？', a: '根据公开资料，极连云明确不提供退款服务，且特殊地区用户需先自行评估网络环境再决定是否购买长周期套餐。' },
    ],
    sources: ['https://jichangssr.vip/airports/jilianyun/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '商业展示顺序不代表客观性能排名，部分地区连通性与优惠码生效规则以官网实时提示为准。',
  },
  {
    rank: 3,
    slug: 'guangnianti',
    name: '光年梯',
    isFeatured: false,
    logo: '/images/brands/guangnianti.webp',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    summary:
      '采用全程 IPLC 物理专线，公开支持 VLESS、Trojan 与 Hysteria 2 前沿协议，全节点 1x 倍率且不限设备数，另提供 ¥89 限时年付及独享私人专线方案。',
    positioning: '新协议支持丰富 · 全程 IPLC 专线 · 含独享专线选项',
    startingPrice: '¥18/月起（110GB/月）',
    yearlyPrice: '¥89/年起（限时年付 50GB/月）',
    trafficQuota: '50GB–900GB/月',
    trafficMultiplier: '1x（全节点 1:1 计费）',
    resetRule: '按月度/年度账单周期重置（以官网面板为准）',
    lineType: '全程 IPLC 物理专线（另设独享专线档）',
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    nodeRegions: '第三方资料标注 120+ 节点，覆盖主流亚太与欧美地区',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'FlClash', 'sing-box', 'v2rayN'],
    deviceLimit: '不限同时在线设备数',
    promo: '参考优惠码 GNT80（8 折优惠，可叠加长周期折扣以官网结算为准）',
    scenarios: ['追求 Hysteria 2/VLESS 协议', '年付省心', '企业独享专线'],
    categories: ['stable', 'high-speed', 'value'],
    years: ['2026', '2027'],
    plans: [
      { name: '入门版', monthly: '¥18', yearly: '¥172.8', traffic: '110GB / 月', multiplier: '1x' },
      { name: '晋级版', monthly: '¥34', yearly: '¥326.4', traffic: '220GB / 月', multiplier: '1x' },
      { name: '专业版', monthly: '¥68', yearly: '¥652.8', traffic: '450GB / 月', multiplier: '1x' },
      { name: '至尊版', monthly: '¥130', yearly: '¥1248', traffic: '900GB / 月', multiplier: '1x' },
      { name: '年付限时套餐', monthly: '—', yearly: '¥89', traffic: '50GB / 月', multiplier: '1x' },
      { name: '独享私人专线', monthly: '¥680', traffic: '500GB / 月', multiplier: '1x' },
    ],
    pros: [
      '支持 Hysteria 2 与 VLESS 等现代传输协议，兼顾新客户端生态',
      '¥18/月起给到 110GB 与 1x 倍率，并有 ¥89/年低门槛年付档',
    ],
    cons: [
      '明确标注不提供退款服务，建议先月付体验',
      '使用 Hysteria 2 需确保本地客户端内核版本较新',
    ],
    refundPolicy: '明确标注不提供退款服务（建议月付试测后再考虑年付）',
    faqs: [
      { q: '光年梯对客户端有什么要求？', a: '因包含 VLESS 与 Hysteria 2 协议节点，建议使用 Mihomo 内核（如 Clash Verge Rev、FlClash）、sing-box 或新版 Shadowrocket。' },
    ],
    sources: ['https://jichangssr.vip/airports/guangnianti/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '套餐价格与节点数参考第三方公开档案，实时折扣请以官网结账页为准。',
  },
  {
    rank: 4,
    slug: 'sujie',
    name: '速界',
    isFeatured: false,
    logo: '/images/brands/sujie.webp',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    summary:
      '采用 IEPL 企业级专线架构，针对跨服游戏低丢包与 AI 工具访问场景设计，支持 Win/Mac/PS/Xbox 多端且不限设备数，提供 150GB 至 1200GB 四档完整周期套餐。',
    positioning: 'IEPL 企业级专线 · 大流量多周期 · 游戏与 AI 场景',
    startingPrice: '¥25/月起（150GB/月，活动起步约 ¥15）',
    yearlyPrice: '¥255/年起（150GB/月）',
    trafficQuota: '150GB–1200GB/月',
    trafficMultiplier: '待核验（以官网实时节点标注为准）',
    resetRule: '按月付/季付/半年/年付对应周期重置',
    lineType: 'IEPL 企业级专线',
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray（以订阅为准）'],
    nodeRegions: '第三方资料标注 160+ 节点，覆盖亚太与欧美主流地区',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', '主机端配合路由器代理'],
    deviceLimit: '支持多端且不限设备数',
    promo: '参考优惠码 sujie888（具体折扣比例以官网结算页为准）',
    scenarios: ['大流量重度使用', '跨服游戏低延迟', 'AI 工具', '季付/半年付灵活选择'],
    categories: ['high-speed', 'stable'],
    years: ['2026', '2027'],
    plans: [
      { name: '极速版', monthly: '¥25', quarterly: '¥71', halfYearly: '¥135', yearly: '¥255', traffic: '150GB / 月', multiplier: '待核验' },
      { name: '超速版', monthly: '¥50', quarterly: '¥142', halfYearly: '¥270', yearly: '¥510', traffic: '300GB / 月', multiplier: '待核验' },
      { name: '光速版', monthly: '¥100', quarterly: '¥285', halfYearly: '¥540', yearly: '¥1020', traffic: '600GB / 月', multiplier: '待核验' },
      { name: '跃迁版', monthly: '¥200', quarterly: '¥570', yearly: '¥2040', traffic: '1200GB / 月', multiplier: '待核验' },
    ],
    pros: [
      '月付、季付、半年付、年付周期最完整，最高可达 1200GB/月',
      '起步即含 150GB/月，适合重度视频与大流量工作流',
    ],
    cons: [
      '各节点具体倍率与退款政策暂无公开官方细则（待核验）',
      '常规月付 ¥25 起步价略高于入门小包型机场',
    ],
    refundPolicy: '待核验（暂无公开退款政策，建议先选极速版月付测试）',
    faqs: [
      { q: '速界支持哪些付费周期？', a: '公开资料显示其提供月付、季付、半年付及年付四种周期，长周期有相应折算优惠。' },
    ],
    sources: ['https://jichangssr.vip/airports/sujie/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '节点倍率与活动起步价存在时效性差异，已标明待核验。',
  },
  {
    rank: 5,
    slug: 'kuaili',
    name: '快狸',
    isFeatured: false,
    logo: '/images/brands/kuaili.webp',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    summary:
      '主打新手友好与低门槛月付，采用 BGP 三网优化中转搭配专线备份，提供 ¥15/月（50GB）起步档位至 500GB/月多档选择，不限同时在线设备数。',
    positioning: '低门槛入门 · BGP 三网优化 + 专线备份 · 新手友好',
    startingPrice: '¥15/月起（50GB/月）',
    yearlyPrice: '待核验（以官网实时上架为准）',
    trafficQuota: '50GB–500GB/月',
    trafficMultiplier: '待核验（以官网节点标注为准）',
    resetRule: '按月度购买周期重置',
    lineType: 'BGP 三网优化中转 + 专线备份',
    protocols: ['V2Ray', 'Shadowsocks'],
    nodeRegions: '第三方资料标注 140+ 节点，含美/日/新等主流地区',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'FlClash'],
    deviceLimit: '不限同时在线设备数',
    promo: '参考优惠码 kl888（以官网结算页实际生效为准）',
    scenarios: ['初次使用魔法上网', '轻度月付预算', '多端便携使用'],
    categories: ['cheap', 'beginner', 'value'],
    years: ['2026', '2027'],
    plans: [
      { name: '月猩小包', monthly: '¥15', traffic: '50GB / 月', multiplier: '待核验' },
      { name: '小狸基础版', monthly: '¥22', traffic: '100GB / 月', multiplier: '待核验' },
      { name: '灵狸标准版', monthly: '¥35', traffic: '250GB / 月', multiplier: '待核验' },
      { name: '夜狸强化版', monthly: '¥95', traffic: '500GB / 月', multiplier: '待核验' },
    ],
    pros: [
      '¥15/月入门门槛低，250GB 档位仅 ¥35/月，性价比突出',
      '不限设备数量，适合手机与电脑同时配置使用',
    ],
    cons: [
      '主线以 BGP 三网中转为主、专线为辅，晚高峰极值表现需实测验证',
      '年付及不限时包上架状态以官网实时为准',
    ],
    refundPolicy: '待核验（暂无公开退款条款，建议先选 ¥15 月付档体验）',
    faqs: [
      { q: '快狸适合看 4K 视频或重度下载吗？', a: '¥15 档位仅有 50GB，适合网页与文字办公；如需高清流媒体建议选择 250GB 标准版或更高档位。' },
    ],
    sources: ['https://jichangssr.vip/airports/kuaili/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '流量倍率及不限时流量包实时库存标注为待核验。',
  },
  {
    rank: 6,
    slug: 'kexinyun',
    name: '可信云',
    isFeatured: false,
    logo: '/images/brands/kexinyun.webp',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    summary:
      '强调隐私保护与加密传输策略，采用 IEPL 专线架构并支持 VLESS 与 Trojan 现代协议，提供 ¥15/月（60GB）与 ¥96/年小流量包，最高支持 600GB/月。',
    positioning: '隐私优先 · VLESS/Trojan 协议 · IEPL 专线轻量包',
    startingPrice: '¥15/月起（60GB/月）',
    yearlyPrice: '¥96/年（60GB/月小流量包）',
    trafficQuota: '60GB–600GB/月',
    trafficMultiplier: '待核验（以官网面板为准）',
    resetRule: '按月付/年付周期重置',
    lineType: 'IEPL 国际专线',
    protocols: ['VLESS', 'Trojan'],
    nodeRegions: '第三方资料标注 110+ 节点，含美/日/新等主流地区',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box'],
    deviceLimit: '待核验（以官网套餐说明为准）',
    promo: '参考优惠码 kxy80（8 折优惠，注意核对适用档位）',
    scenarios: ['注重加密协议与隐私', '低成本年付备用', '日常办公'],
    categories: ['cheap', 'value', 'stable'],
    years: ['2026', '2027'],
    plans: [
      { name: '月付小流量包', monthly: '¥15', yearly: '¥96', traffic: '60GB / 月', multiplier: '待核验' },
      { name: '基础版', monthly: '¥25', traffic: '150GB / 月', multiplier: '待核验' },
      { name: '标准版', monthly: '¥50', traffic: '300GB / 月', multiplier: '待核验' },
      { name: '专业版', monthly: '¥100', traffic: '600GB / 月', multiplier: '待核验' },
    ],
    pros: [
      '同时提供 ¥15/月与 ¥96/年小流量档位，适合轻度主力或长期备用',
      '采用 VLESS 与 Trojan 协议配合 IEPL 专线，抗干扰能力较强',
    ],
    cons: [
      '设备同时在线限制与节点倍率未在公开资料中明确，需以官网为准',
      '优惠码 kxy80 的适用范围需在结算页核对',
    ],
    refundPolicy: '待核验（暂无公开退款说明）',
    faqs: [
      { q: '可信云的 ¥96/年套餐适合什么人？', a: '每月 60GB 流量适合查资料、收发邮件、使用 AI 对话工具的轻度用户或作为主线的备用梯子。' },
    ],
    sources: ['https://jichangssr.vip/airports/kexinyun/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '设备限制与节点倍率标注为待核验。',
  },
  {
    rank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    isFeatured: false,
    logo: '/images/brands/yunjiexian.webp',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    summary:
      '主打 IEPL 基础专线方案，月付门槛亲民（原价 ¥22/月，使用参考优惠码 yjx888 享 7 折后约 ¥15.4/月起），兼容全平台通用客户端，适合轻量日常访问或作备用专线。',
    positioning: 'IEPL 基础专线 · 7 折低门槛 · 轻量日常与备用',
    startingPrice: '¥15.4/月起（原价 ¥22，7 折参考价）',
    yearlyPrice: '待核验（以官网实时页面为准）',
    trafficQuota: '待核验（以官网实时档位为准）',
    trafficMultiplier: '待核验（以官网为准）',
    resetRule: '待核验（通常按购买周期月度重置）',
    lineType: 'IEPL 基础专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '第三方资料标注 120+ 节点，含美/日/新等主流地区',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '支持全平台通用客户端（具体并发数以官网为准）',
    promo: '参考优惠码 yjx888（7 折优惠，原价 ¥22/月折后约 ¥15.4/月起）',
    scenarios: ['低预算 IEPL 入门', '第二条备用专线', '轻办公与网页浏览'],
    categories: ['cheap', 'beginner'],
    years: ['2026', '2027'],
    plans: [
      { name: 'IEPL 基础方案（7折参考）', monthly: '¥15.4（原价 ¥22）', traffic: '以官网实时档位为准', multiplier: '待核验' },
    ],
    pros: [
      '折后 ¥15.4/月即可接入 IEPL 基础专线，入门成本低',
      '支持 Shadowsocks 与 Trojan，主流客户端导入门槛低',
    ],
    cons: [
      '详细流量梯度、年付价格与倍率公开资料较少，需登录官网核实',
    ],
    refundPolicy: '待核验（暂无公开退款政策）',
    faqs: [
      { q: '云界线具体每个月有多少流量？', a: '公开资料未固定列出各档 GB 数，已标记为待核验，注册后可在官网商店页面查看实时流量档位。' },
    ],
    sources: ['https://jichangssr.vip/airports/yunjiexian/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '具体套餐流量配额、倍率与年付方案标记为待核验。',
  },
  {
    rank: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    isFeatured: false,
    logo: '/images/brands/dalaoyun.webp',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    summary:
      '采用多线 IEPL 专线结合多地 BGP 节点，第三方资料标注 180+ 全球节点，支持家庭多终端并发使用，原价 ¥23/月，使用优惠码 dly88 享 7 折后约 ¥16.1/月起。',
    positioning: '多线 IEPL + 多地 BGP · 180+ 节点 · 多终端并发',
    startingPrice: '¥16.1/月起（原价 ¥23，7 折参考价）',
    yearlyPrice: '待核验（以官网实时页面为准）',
    trafficQuota: '待核验（以官网实时档位为准）',
    trafficMultiplier: '待核验（以官网为准）',
    resetRule: '待核验（通常按账单周期重置）',
    lineType: '多线 IEPL 专线 + 多地 BGP 节点',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '第三方资料标注 180+ 全球节点（完整地区以官网为准）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '支持多终端同时在线（具体上限以官网说明为准）',
    promo: '参考优惠码 dly88（7 折优惠，原价 ¥23/月折后约 ¥16.1/月起）',
    scenarios: ['家庭多设备共享', '日常高清流媒体', 'AI 工具访问'],
    categories: ['value', 'stable', 'high-speed'],
    years: ['2026', '2027'],
    plans: [
      { name: '多线 IEPL 起步档（7折参考）', monthly: '¥16.1（原价 ¥23）', traffic: '以官网实时档位为准', multiplier: '待核验' },
    ],
    pros: [
      '多线 IEPL 搭配多地 BGP 入口，180+ 节点选择面较广',
      '折后 ¥16.1/月起且面向多终端并发场景',
    ],
    cons: [
      '详细流量额度、倍率及退款条款需注册后在官网核验',
    ],
    refundPolicy: '待核验（暂无公开退款条款）',
    faqs: [
      { q: '大佬云适合家里多台设备一起用吗？', a: '公开资料显示其支持多终端并发场景，具体设备数上限与高流量套餐请在官网购买页确认。' },
    ],
    sources: ['https://jichangssr.vip/airports/dalaoyun/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '具体套餐流量、倍率与设备上限标注为待核验。',
  },
  {
    rank: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    isFeatured: false,
    logo: '/images/brands/huanqiuti.webp',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    summary:
      '采用 BGP 中转搭配 IEPL 专线混合架构，操作简单、入门门槛低（原价 ¥22/月，优惠码 HQ66 享 7 折约 ¥15.4/月起），适合首次接触代理订阅与轻办公人群。',
    positioning: 'BGP + IEPL 混合 · 轻办公入门 · 全平台兼容',
    startingPrice: '¥15.4/月起（原价 ¥22，7 折参考价）',
    yearlyPrice: '待核验（以官网实时页面为准）',
    trafficQuota: '待核验（以官网实时档位为准）',
    trafficMultiplier: '待核验（以官网为准）',
    resetRule: '待核验（以官网实时规则为准）',
    lineType: 'BGP 中转 + IEPL 专线混合',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '第三方资料标注 100+ 节点，覆盖主流热门地区（冷门地区较少）',
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '支持全平台主流客户端（具体限制待核验）',
    promo: '参考优惠码 HQ66（7 折优惠，原价 ¥22/月折后约 ¥15.4/月起）',
    scenarios: ['首次尝试订阅导入', '轻办公与网页检索', '预算敏感用户'],
    categories: ['cheap', 'beginner'],
    years: ['2026', '2027'],
    plans: [
      { name: 'BGP+IEPL 入门档（7折参考）', monthly: '¥15.4（原价 ¥22）', traffic: '以官网实时档位为准', multiplier: '待核验' },
    ],
    pros: [
      '7 折后约 ¥15.4/月起，配置流程贴近通用客户端标准',
      '混合线路兼顾日常浏览与轻办公成本控制',
    ],
    cons: [
      '冷门小众国家节点覆盖有限，详细流量配额待核验',
    ],
    refundPolicy: '待核验（暂无公开退款政策）',
    faqs: [
      { q: '环球梯支持哪些地区节点？', a: '第三方资料显示以美、日、港、新等主流热门地区为主，如需冷门地区请先核对官网节点列表。' },
    ],
    sources: ['https://jichangssr.vip/airports/huanqiuti/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '流量配额、倍率与设备限制标注为待核验。',
  },
  {
    rank: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    isFeatured: false,
    logo: '/images/brands/shandianshu.webp',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    summary:
      '采用 IEPL 双入口冗余架构以降低单点故障风险，面向日常办公、4K 视频与注重连线连续性的主线路用户，原价 ¥22/月，优惠码 sd88 享 7 折约 ¥15.4/月起。',
    positioning: 'IEPL 双入口冗余 · 稳定主线导向 · 7 折入门',
    startingPrice: '¥15.4/月起（原价 ¥22，7 折参考价）',
    yearlyPrice: '待核验（以官网实时页面为准）',
    trafficQuota: '待核验（以官网实时档位为准）',
    trafficMultiplier: '待核验（以官网为准）',
    resetRule: '待核验（以官网规则为准）',
    lineType: 'IEPL 双入口冗余专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '第三方资料标注 110+ 节点，覆盖主流热门地区',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '支持全平台客户端（并发上限待核验）',
    promo: '参考优惠码 sd88（7 折优惠，原价 ¥22/月折后约 ¥15.4/月起）',
    scenarios: ['注重线路冗余稳定', '4K 高清流媒体', '日常远程办公'],
    categories: ['stable', 'value', 'cheap'],
    years: ['2026', '2027'],
    plans: [
      { name: 'IEPL 双入口主线档（7折参考）', monthly: '¥15.4（原价 ¥22）', traffic: '以官网实时档位为准', multiplier: '待核验' },
    ],
    pros: [
      '双入口冗余设计有助于在单线波动时保持可用性',
      '折后 ¥15.4/月起，价格门槛较为友好',
    ],
    cons: [
      '具体套餐流量梯度、倍率与退款细则待官方核验',
    ],
    refundPolicy: '待核验（暂无公开退款信息）',
    faqs: [
      { q: '什么是 IEPL 双入口冗余？', a: '即在国内接入侧提供多条独立入口，当单一入口维护或拥塞时可切换至另一入口继续通过专线转发。' },
    ],
    sources: ['https://jichangssr.vip/airports/shandianshu/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '具体套餐 GB 数、倍率及并发限制标注为待核验。',
  },
  {
    rank: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    isFeatured: false,
    logo: '/images/brands/liulianyun.webp',
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    summary:
      '采用 IPLC 与 IEPL 组合专线，节点地区分布均衡，侧重高清流媒体播放、AI 工具与日常顺畅浏览，原价 ¥24/月，使用优惠码 ll88 享 7 折约 ¥16.8/月起。',
    positioning: 'IPLC/IEPL 组合专线 · 地区均衡 · 流媒体与 AI',
    startingPrice: '¥16.8/月起（原价 ¥24，7 折参考价）',
    yearlyPrice: '待核验（以官网实时页面为准）',
    trafficQuota: '待核验（以官网实时档位为准）',
    trafficMultiplier: '待核验（以官网为准）',
    resetRule: '待核验（以官网规则为准）',
    lineType: 'IPLC / IEPL 组合专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '第三方资料标注 120+ 节点，美/日/新等地区分布均衡',
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    deviceLimit: '支持全平台客户端（具体设备数待核验）',
    promo: '参考优惠码 ll88（7 折优惠，原价 ¥24/月折后约 ¥16.8/月起）',
    scenarios: ['高清流媒体观影', 'AI 工具日常使用', '均衡地区节点'],
    categories: ['value', 'high-speed'],
    years: ['2026', '2027'],
    plans: [
      { name: 'IPLC/IEPL 组合档（7折参考）', monthly: '¥16.8（原价 ¥24）', traffic: '以官网实时档位为准', multiplier: '待核验' },
    ],
    pros: [
      '兼顾 IPLC 与 IEPL 专线资源，区域分布较为均衡',
      '全平台客户端开箱即用，折后 ¥16.8/月起',
    ],
    cons: [
      '各档具体流量额度、倍率和退款条款标注为待核验',
    ],
    refundPolicy: '待核验（暂无公开退款政策）',
    faqs: [
      { q: '榴莲云适合用来看流媒体吗？', a: '公开资料将其定位为流媒体与日常浏览均衡型专线机场，建议先月付确认所需地区解锁状态。' },
    ],
    sources: ['https://jichangssr.vip/airports/liulianyun/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '具体套餐流量、倍率及售后细则标注为待核验。',
  },
  {
    rank: 12,
    slug: 'shenxingjiasu',
    name: '神行加速',
    isFeatured: false,
    logo: '/images/brands/shenxingjiasu.webp',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    summary:
      '采用 IEPL 智能选路优化，针对蜂窝移动网络与 Wi-Fi 频繁切换场景做了衔接优化，适合手机、平板与移动办公人群，原价 ¥23/月，优惠码 sx0077 享 7 折约 ¥16.1/月起。',
    positioning: 'IEPL 智能选路 · 移动端切换友好 · 移动办公',
    startingPrice: '¥16.1/月起（原价 ¥23，7 折参考价）',
    yearlyPrice: '待核验（以官网实时页面为准）',
    trafficQuota: '待核验（以官网实时档位为准）',
    trafficMultiplier: '待核验（以官网为准）',
    resetRule: '待核验（以官网规则为准）',
    lineType: 'IEPL 智能选路专线',
    protocols: ['Shadowsocks', 'Trojan'],
    nodeRegions: '第三方资料标注 100+ 节点，以主流热门地区为主',
    clients: ['Shadowrocket', 'Clash Verge Rev', 'Mihomo', 'FlClash', 'v2rayN'],
    deviceLimit: '手机、平板与桌面全平台支持（具体并发数待核验）',
    promo: '参考优惠码 sx0077（7 折优惠，原价 ¥23/月折后约 ¥16.1/月起）',
    scenarios: ['手机移动网络与 Wi-Fi 切换', '出差移动办公', '轻量日常访问'],
    categories: ['stable', 'beginner', 'value'],
    years: ['2026', '2027'],
    plans: [
      { name: 'IEPL 智能选路档（7折参考）', monthly: '¥16.1（原价 ¥23）', traffic: '以官网实时档位为准', multiplier: '待核验' },
    ],
    pros: [
      '针对移动网络与 Wi-Fi 切换场景优化，外出通勤体验较顺畅',
      '折后 ¥16.1/月起，支持全平台常见客户端',
    ],
    cons: [
      '冷门地区节点较少，具体月度流量档位与倍率待核验',
    ],
    refundPolicy: '待核验（暂无公开退款政策）',
    faqs: [
      { q: '神行加速适合手机端吗？', a: '是的，其特色即针对蜂窝数据与 Wi-Fi 切换衔接做了优化，配合 Shadowrocket 或 Mihomo 移动客户端使用较为方便。' },
    ],
    sources: ['https://jichangssr.vip/airports/shenxing-jiasu/', 'https://fanqiangjichang.cc/'],
    lastVerified: '2026-12-17',
    verificationNote: '具体套餐流量、倍率及退款政策标注为待核验。',
  },
];

export function getBrandBySlug(slug: string): BrandProfile | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
