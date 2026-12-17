import fs from 'node:fs';
import path from 'node:path';

const reportsDir = path.resolve('reports');
fs.mkdirSync(reportsDir, { recursive: true });

const newKnowledgeArticles = [
  { slug: 'what-is-airport-proxy', cat: '基础概念', title: '什么是机场代理与订阅制科学上网服务？核心原理与常见术语全解', kw: '机场代理原理', intent: '解释机场订阅制代理概念与工作流程' },
  { slug: 'vpn-vs-proxy-airport', cat: '基础概念', title: '传统 VPN 与协议代理机场有什么本质区别？架构、分流与适用场景对比', kw: 'VPN与机场区别', intent: '对比传统全局VPN与规则分流代理机场' },
  { slug: 'iplc-vs-iepl-lines', cat: '网络线路', title: 'IPLC 与 IEPL 国际专线有什么区别？二层内网转发、延迟与稳定性原理', kw: 'IPLC与IEPL专线区别', intent: '解析IPLC物理专线与IEPL以太网专线技术差异' },
  { slug: 'bgp-anycast-transit', cat: '网络线路', title: 'BGP 三网优化中转与 Anycast 任播入口解析：电信、联通、移动如何选路', kw: 'BGP三网中转', intent: '解释国内BGP入口调度与三网优化机制' },
  { slug: 'cn2-gia-vs-4837-cmi', cat: '网络线路', title: 'CN2 GIA、联通 4837 与移动 CMI 骨干网差异及晚高峰丢包成因', kw: 'CN2 GIA 4837 CMI', intent: '对比三大运营商国际精品公网线路特征' },
  { slug: 'shadowsocks-aead-protocol', cat: '代理协议', title: 'Shadowsocks 与 AEAD 加密套件原理详解：为何轻量协议仍在专线机场普及', kw: 'Shadowsocks AEAD原理', intent: '解释SS协议轻量转发与AEAD认证加密' },
  { slug: 'trojan-tls-camouflage', cat: '代理协议', title: 'Trojan 协议如何基于 TLS 1.3 伪装 HTTPS 流量？握手过程与安全特征', kw: 'Trojan协议原理', intent: '解析Trojan TLS伪装机制与适用场景' },
  { slug: 'vless-reality-architecture', cat: '代理协议', title: 'VLESS 与 REALITY 协议架构深析：去冗余加密与抗主动探测机制', kw: 'VLESS REALITY原理', intent: '深度解析VLESS无状态头与REALITY偷渡证书原理' },
  { slug: 'hysteria2-quic-congestion', cat: '代理协议', title: 'Hysteria 2 与 QUIC 拥塞控制解析：高丢包弱网环境下的加速与 UDP 限速应对', kw: 'Hysteria 2协议原理', intent: '解释Hysteria 2基于QUIC的弱网加速与QoS应对' },
  { slug: 'latency-jitter-packet-loss', cat: '网络性能', title: '跨国网络延迟（RTT）、抖动与丢包率如何影响真实体验？测速指标科学解读', kw: '网络延迟抖动丢包', intent: '科学解读RTT/Jitter/Loss与实际体感关系' },
  { slug: 'peak-hour-congestion-mechanics', cat: '网络性能', title: '晚高峰 20:00–23:00 网络卡顿的底层成因：国际出口带宽与转发瓶颈', kw: '晚高峰梯子卡顿原因', intent: '分析晚高峰跨网拥塞与专线抗拥塞原理' },
  { slug: 'dns-leak-and-fake-ip', cat: '网络安全', title: 'DNS 泄露、DNS 污染与 Fake-IP 分流机制原理：如何防止本地解析暴露', kw: 'DNS泄露与Fake-IP', intent: '解析DNS污染防护与Fake-IP本地防泄露原理' },
  { slug: 'webrtc-and-browser-privacy', cat: '网络安全', title: 'WebRTC 真实 IP 泄露排查与浏览器跨境访问隐私防护指南', kw: 'WebRTC IP泄露防护', intent: '指导排查浏览器WebRTC泄露与指纹隔离' },
  { slug: 'zero-log-and-tls-security', cat: '网络安全', title: '代理传输加密与服务端日志风险：用户如何评估服务商隐私边界', kw: '魔法上网隐私安全', intent: '客观分析代理链路加密边界与无日志核验方法' },
  { slug: 'traffic-multiplier-billing', cat: '机场套餐与流量知识', title: '机场流量倍率（0.5x/1x/2x/5x）计费规则全解与真实单价核算方法', kw: '机场流量倍率计算', intent: '教用户核算倍率后的真实可用流量与单价' },
  { slug: 'unlimited-time-vs-monthly-plans', cat: '机场套餐与流量知识', title: '不限时一次性流量包 vs 月付/年付套餐：不同使用频率的成本模型', kw: '不限时流量包划算吗', intent: '建立低频/中频/高频用户的套餐成本模型' },
  { slug: 'tun-mode-vs-system-proxy', cat: '客户端使用', title: '系统代理（System Proxy）与 TUN 虚拟网卡模式原理对比与应用场景', kw: 'TUN模式与系统代理区别', intent: '对比系统代理与TUN模式的工作层级与优劣' },
  { slug: 'rule-routing-geoip-geosite', cat: '客户端使用', title: '分流规则（GeoIP / Geosite / Rule-Provider）编写与直连/代理策略优化', kw: 'Clash分流规则教程', intent: '讲解GeoIP/Geosite分流规则结构与策略组设计' },
  { slug: 'sub-conversion-and-security', cat: '客户端使用', title: '订阅链接结构、订阅转换原理与第三方托管安全注意事项', kw: '机场订阅转换安全', intent: '解析订阅Base64/YAML结构与转换托管风险' },
  { slug: 'cross-border-diagnostics-tree', cat: '故障诊断', title: '跨境网络故障系统排查树：从本地网卡、DNS、时间同步到节点落地定位', kw: '梯子故障排查方法', intent: '建立系统化、分层级的跨境代理故障排查流程' },
];

const newGuideArticles = [
  { slug: 'ai-tools-chatgpt-claude-ladder-guide', group: '梯子推荐及排行榜专题', title: 'AI 工具（ChatGPT / Claude / Cursor）专用梯子选购与节点地区避坑指南', kw: 'ChatGPT Claude梯子推荐', intent: '指导AI工具用户选择合规干净落地地区与稳定专线' },
  { slug: 'streaming-4k-netflix-youtube-guide', group: '梯子推荐及排行榜专题', title: '4K 流媒体（Netflix / Disney+ / YouTube）梯子选购与原生/解锁 IP 辨析', kw: '流媒体4K梯子推荐', intent: '解析流媒体高带宽与IP解锁识别方法' },
  { slug: 'remote-work-developer-ladder-guide', group: '梯子推荐及排行榜专题', title: '跨境远程办公与程序员 GitHub/Docker/SSH 稳定梯子配置指南', kw: '程序员远程办公梯子', intent: '解决开发者终端SSH/Git/Docker稳定代理需求' },
  { slug: 'student-budget-ladder-guide', group: '梯子推荐及排行榜专题', title: '学生党与轻度用户 ¥15–¥20 预算梯子选购方案与省流技巧', kw: '学生党便宜梯子推荐', intent: '匹配低预算轻度用户选出¥15-¥20可行方案' },
  { slug: 'multi-device-family-sharing-guide', group: '梯子推荐及排行榜专题', title: '家庭多设备共享与路由器透明代理梯子选购要点（并发数与带宽分配）', kw: '多设备共享梯子推荐', intent: '讲解不限设备数机场与软路由透明代理搭配' },
  { slug: 'backup-ladder-redundancy-strategy', group: '梯子推荐及排行榜专题', title: '主力梯子 + 备用不限时梯子双线冗余配置策略与防失联方案', kw: '备用梯子双线冗余', intent: '设计主线+不限时备用包的高可用跨境方案' },
  { slug: 'gaming-low-latency-iepl-guide', group: '梯子推荐及排行榜专题', title: '跨服游戏与低抖动语音场景下的 IEPL 专线选择与主机加速原理', kw: '低延迟游戏专线梯子', intent: '分析跨服游戏对RTT抖动与UDP转发的要求' },
  { slug: 'mobile-commute-cellular-wifi-guide', group: '梯子推荐及排行榜专题', title: '手机端移动办公与 4G/5G/Wi-Fi 频繁切换场景梯子选购指南', kw: '手机端稳定梯子推荐', intent: '分析蜂窝与Wi-Fi切换时的断流重连与节点选择' },
  { slug: 'monthly-vs-quarterly-vs-yearly-risk', group: '机场套餐及消费研究', title: '月付、季付、半年付与年付的风险收益比分析：为什么首单不建议直接年付', kw: '机场月付还是年付好', intent: '量化对比各付费周期的跑路/波动风险与折扣收益' },
  { slug: '12-brands-entry-price-research', group: '机场套餐及消费研究', title: '12 家收录机场起步套餐价格结构与优惠码折后成本横向研究', kw: '12家机场价格对比研究', intent: '基于核验数据横向拆解12家入门档位真实成本' },
  { slug: 'high-traffic-500gb-1tb-research', group: '机场套餐及消费研究', title: '大流量用户（500GB–1.2TB/月）套餐梯度对比与单 GB 成本测算', kw: '大流量机场套餐对比', intent: '分析500GB至1.2TB档位单GB价格与专线承载' },
  { slug: 'no-refund-policy-consumer-guide', group: '机场套餐及消费研究', title: '机场行业“不支持退款”条款现状与消费前低成本试错指南', kw: '机场退款政策注意事项', intent: '解读机场不退款惯例与下单前验证步骤' },
  { slug: 'dedicated-iplc-vs-shared-plans', group: '机场套餐及消费研究', title: '共享专线套餐 vs ¥600+ 独享私人专线的适用边界与成本评估', kw: '独享IPLC专线值得买吗', intent: '对比普通共享专线与独享私人专线的投入产出比' },
  { slug: 'promo-code-and-renewal-traps', group: '机场套餐及消费研究', title: '机场首购优惠码、续费原价与限时年付包的常见消费注意事项', kw: '机场优惠码与续费规则', intent: '提醒核实首购折扣与续费价格差异' },
  { slug: 'clash-verge-rev-deep-guide', group: '客户端与故障排查', title: 'Clash Verge Rev（Mihomo 内核）全功能深度教程：订阅、TUN、覆写与分流', kw: 'Clash Verge Rev教程', intent: '提供Clash Verge Rev桌面端完整实战配置' },
  { slug: 'shadowrocket-ios-deep-guide', group: '客户端与故障排查', title: 'iOS Shadowrocket（小火箭）深度配置教程：规则分流、链式代理与省电优化', kw: 'Shadowrocket小火箭教程', intent: '提供iOS端Shadowrocket从导入到规则优化教程' },
  { slug: 'flclash-and-singbox-cross-platform', group: '客户端与故障排查', title: 'FlClash 与 sing-box 跨平台客户端实战指南：多端同步与新协议支持', kw: 'FlClash sing-box教程', intent: '讲解支持VLESS/Hysteria 2的新一代客户端使用' },
  { slug: 'v2rayn-windows-deep-guide', group: '客户端与故障排查', title: 'Windows 端 v2rayN 深度使用教程：Xray/sing-box 内核切换与路由规则', kw: 'v2rayN使用教程', intent: '讲解Windows端v2rayN多内核管理与路由设置' },
  { slug: 'subscription-update-failure-fix', group: '客户端与故障排查', title: '订阅拉取失败、节点全部超时与 TLS 握手报错的系统化修复方案', kw: '机场订阅更新失败解决', intent: '提供订阅拉取与TLS时间误差等高频故障修复步骤' },
  { slug: 'campus-and-enterprise-network-fix', group: '客户端与故障排查', title: '校园网、公司内网限速与 UDP 阻断环境下梯子连接异常排查指南', kw: '校园网连不上梯子解决', intent: '解决内网防火墙拦截UDP/端口导致的连接问题' },
];

const existingUpgrades = [
  { url: '/', file: 'src/pages/index.astro', type: '首页榜单', kw: '梯子推荐, 梯子推荐榜', cluster: '梯子推荐榜' },
  { url: '/2026/', file: 'src/pages/2026/index.astro', type: '年度专题', kw: '2026梯子推荐', cluster: '2026梯子推荐' },
  { url: '/2027/', file: 'src/pages/2027/index.astro', type: '年度专题', kw: '2027梯子推荐', cluster: '2027梯子推荐' },
  { url: '/ranking/', file: 'src/pages/ranking/index.astro', type: '分类榜单', kw: '梯子推荐榜', cluster: '梯子推荐榜' },
  { url: '/ranking/stable/', file: 'src/pages/ranking/stable.astro', type: '分类榜单', kw: '稳定梯子推荐', cluster: '梯子推荐榜' },
  { url: '/ranking/cheap/', file: 'src/pages/ranking/cheap.astro', type: '分类榜单', kw: '便宜梯子推荐', cluster: '梯子推荐榜' },
  { url: '/ranking/value/', file: 'src/pages/ranking/value.astro', type: '分类榜单', kw: '性价比梯子推荐', cluster: '梯子推荐榜' },
  { url: '/ranking/high-speed/', file: 'src/pages/ranking/high-speed.astro', type: '分类榜单', kw: '高速梯子推荐', cluster: '梯子推荐榜' },
  { url: '/magic-internet/', file: 'src/pages/magic-internet/index.astro', type: '核心专题', kw: '魔法上网', cluster: '魔法上网' },
  { url: '/magic-ladder/', file: 'src/pages/magic-ladder/index.astro', type: '核心专题', kw: '魔法梯子', cluster: '魔法梯子' },
  { url: '/guides/buying-guide/', file: 'src/content/guides/buying-guide.md', type: '现有文章', kw: '梯子选购指南', cluster: '魔法梯子' },
  { url: '/guides/client-setup/', file: 'src/content/guides/client-setup.md', type: '现有文章', kw: '魔法上网客户端配置', cluster: '魔法上网' },
  { url: '/guides/protocols-explained/', file: 'src/content/guides/protocols-explained.md', type: '现有文章', kw: '代理协议对比', cluster: '魔法上网' },
  { url: '/guides/troubleshooting/', file: 'src/content/guides/troubleshooting.md', type: '现有文章', kw: '魔法上网故障排查', cluster: '魔法上网' },
];

const brandSlugs = [
  ['bianyuan-jiedian', '边缘节点'],
  ['jilianyun', '极连云'],
  ['guangnianti', '光年梯'],
  ['sujie', '速界'],
  ['kuaili', '快狸'],
  ['kexinyun', '可信云'],
  ['yunjiexian', '云界线'],
  ['dalaoyun', '大佬云'],
  ['huanqiuti', '环球梯'],
  ['shandianshu', '闪电鼠'],
  ['liulianyun', '榴莲云'],
  ['shenxingjiasu', '神行加速'],
];

// 1. Write keyword-intent-map.csv
const mapRows = [['主题集群', '核心关键词', '独立搜索意图', '承接URL', '页面类型']];
for (const e of existingUpgrades) {
  mapRows.push([e.cluster, e.kw, `${e.kw}核心承接页`, e.url, e.type]);
}
for (const [slug, name] of brandSlugs) {
  mapRows.push(['魔法梯子', `${name}机场评测与套餐`, `了解${name}真实套餐价格、线路、优缺点与官网入口`, `/brands/${slug}/`, '品牌深度档案']);
}
for (const k of newKnowledgeArticles) {
  mapRows.push(['魔法上网', k.kw, k.intent, `/knowledge/${k.slug}/`, `知识学院-${k.cat}`]);
}
for (const g of newGuideArticles) {
  const cluster = g.group === '梯子推荐及排行榜专题' ? '梯子推荐榜' : g.group === '机场套餐及消费研究' ? '魔法梯子' : '魔法上网';
  mapRows.push([cluster, g.kw, g.intent, `/guides/${g.slug}/`, g.group]);
}

const mapCsv = mapRows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
fs.writeFileSync(path.join(reportsDir, 'keyword-intent-map.csv'), '\uFEFF' + mapCsv, 'utf8');

// 2. Write content-progress.json
const progress = {
  targetPerArticleChars: 10000,
  newArticlesTarget: 40,
  newArticlesTotalCharsTarget: 400000,
  lastUpdated: '2026-12-17',
  existingToUpgrade: [
    ...existingUpgrades.filter((e) => e.url !== '/').map((e) => ({
      url: e.url,
      file: e.file,
      type: e.type,
      status: 'pending',
      effectiveChars: 0,
    })),
    ...brandSlugs.map(([slug, name]) => ({
      url: `/brands/${slug}/`,
      file: `src/data/brand-essays/${slug}.md`,
      type: `品牌深度文章-${name}`,
      status: 'pending',
      effectiveChars: 0,
    })),
  ],
  newArticles: [
    ...newKnowledgeArticles.map((k) => ({
      slug: k.slug,
      url: `/knowledge/${k.slug}/`,
      file: `src/content/knowledge/${k.slug}.md`,
      group: `魔法上网科普-${k.cat}`,
      title: k.title,
      intent: k.intent,
      status: 'pending',
      effectiveChars: 0,
    })),
    ...newGuideArticles.map((g) => ({
      slug: g.slug,
      url: `/guides/${g.slug}/`,
      file: `src/content/guides/${g.slug}.md`,
      group: g.group,
      title: g.title,
      intent: g.intent,
      status: 'pending',
      effectiveChars: 0,
    })),
  ],
};

fs.writeFileSync(path.join(reportsDir, 'content-progress.json'), JSON.stringify(progress, null, 2), 'utf8');
console.log(`Generated keyword-intent-map.csv (${mapRows.length - 1} rows) and content-progress.json (${progress.existingToUpgrade.length} upgrades + ${progress.newArticles.length} new articles).`);
