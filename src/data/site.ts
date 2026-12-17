export const SITE = {
  domain: 'https://mofatizirank.blog',
  name: '魔法梯子榜',
  tagline: '2026梯子推荐与2027梯子推荐榜｜魔法上网与魔法梯子资料库',
  description:
    '魔法梯子榜整理2026及2027梯子推荐、魔法上网工具、12家机场品牌资料、套餐价格及稳定性、性价比选购指南，帮助用户比较适合自己的梯子服务。',
  email: 'contact@mofatizirank.blog',
  lastUpdated: '2026-12-17',
  featuredBrandName: '边缘节点',
} as const;

export const NAV_ITEMS = [
  { label: '首页', href: '/' },
  { label: '2027梯子推荐', href: '/2027/' },
  { label: '2026梯子推荐', href: '/2026/' },
  { label: '梯子推荐榜', href: '/ranking/' },
  { label: '知识学院', href: '/knowledge/' },
  { label: '魔法上网', href: '/magic-internet/' },
  { label: '品牌大全', href: '/brands/' },
  { label: '套餐对比', href: '/compare/' },
  { label: '使用教程', href: '/guides/' },
  { label: 'FAQ', href: '/faq/' },
] as const;

export const KNOWLEDGE_CATEGORIES = [
  {
    id: '基础概念',
    desc: '厘清机场订阅制代理、传统 VPN 与本地分流代理的工作边界及常见专业术语。',
  },
  {
    id: '网络线路',
    desc: '解析 IPLC、IEPL 专线、BGP 三网优化与 CN2 GIA/4837/CMI 骨干网的物理路由差异。',
  },
  {
    id: '代理协议',
    desc: '深入对比 Shadowsocks AEAD、Trojan TLS、VLESS REALITY 与 Hysteria 2 协议机制。',
  },
  {
    id: '网络性能',
    desc: '科学解读 RTT 延迟、网络抖动、丢包率及晚高峰国际出口拥塞的底层成因。',
  },
  {
    id: '网络安全',
    desc: '掌握 DNS 防泄露、Fake-IP 机制、WebRTC 真实 IP 隔离与传输加密安全边界。',
  },
  {
    id: '机场套餐与流量知识',
    desc: '学会核算 0.5x/1x/2x 流量倍率、不限时流量包与月付/年付周期的真实使用成本。',
  },
  {
    id: '客户端使用',
    desc: '对比 TUN 虚拟网卡与系统代理模式、GeoIP/Geosite 分流规则及订阅转换安全。',
  },
  {
    id: '故障诊断',
    desc: '建立从本地网卡、时间同步、DNS 解析到落地节点的系统化故障排查流程。',
  },
] as const;

export const CATEGORY_FILTERS = [
  { id: 'all', label: '全部品牌 (12)' },
  { id: 'stable', label: '稳定梯子推荐' },
  { id: 'cheap', label: '便宜梯子推荐' },
  { id: 'value', label: '性价比梯子推荐' },
  { id: 'high-speed', label: '高速梯子推荐' },
  { id: 'beginner', label: '新手友好' },
  { id: 'unlimited-time', label: '不限时流量包' },
] as const;
