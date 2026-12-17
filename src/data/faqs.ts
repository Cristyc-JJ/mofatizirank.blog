export interface FaqEntry {
  id: string;
  category: string;
  q: string;
  a: string;
  relatedHref: string;
  relatedLabel: string;
}

export const FAQ_CATEGORIES = [
  '2026梯子推荐问题',
  '2027梯子推荐问题',
  '梯子推荐榜问题',
  '魔法上网基础问题',
  '魔法梯子选择问题',
  '网络线路与协议问题',
  '稳定性问题',
  '套餐与流量问题',
  '品牌专属问题',
  '客户端问题',
  '网络安全问题',
  '故障排查问题',
] as const;

export const FAQS: FaqEntry[] = [
  // 1. 2026梯子推荐问题 (10)
  { id: 'f26-1', category: '2026梯子推荐问题', q: '2026年末选择梯子服务时最核心的核验指标是什么？', a: '优先核验三项：是否支持月付低成本试测、节点流量倍率是否为透明的 1x 计费、以及是否采用 IPLC/IEPL 专线或双入口冗余架构。', relatedHref: '/2026/', relatedLabel: '2026梯子推荐' },
  { id: 'f26-2', category: '2026梯子推荐问题', q: '2026年还有必要使用纯公网直连（非专线）的廉价机场吗？', a: '仅建议用于极低频备用或预算极其有限的场景；在晚高峰 20:00–23:00，纯公网国际出口普遍存在较高丢包与延迟波动，日常主力建议选择专线或 BGP 中转方案。', relatedHref: '/2026/', relatedLabel: '2026梯子推荐' },
  { id: 'f26-3', category: '2026梯子推荐问题', q: '2026年主流机场的月付起步价通常在什么区间？', a: '在本站收录的 12 家品牌中，入门月付参考价集中在 ¥15 至 ¥25 之间，使用对应参考优惠码后多处于 ¥15.4–¥17.6 区间。', relatedHref: '/compare/', relatedLabel: '12家套餐对比' },
  { id: 'f26-4', category: '2026梯子推荐问题', q: '2026年购买年付套餐前需要注意哪些风险？', a: '部分服务商明确标注不支持退款，且特殊网络区域（如部分省市）可能存在入口连通差异，因此首单切忌跳过月付直接购买高额年付。', relatedHref: '/guides/buying-guide/', relatedLabel: '梯子选购核心指南' },
  { id: 'f26-5', category: '2026梯子推荐问题', q: '2026梯子推荐中为什么将边缘节点列为第一展示位？', a: '边缘节点为本站全站唯一主推商业合作入口，同时具备全线 IPLC 专线、1x 倍率与不限设备数等清晰参数；本站已明确披露商业展示与客观性能的区分。', relatedHref: '/brands/bianyuan-jiedian/', relatedLabel: '边缘节点档案' },
  { id: 'f26-6', category: '2026梯子推荐问题', q: '2026年哪些客户端最适合搭配新购机场使用？', a: '桌面端推荐使用基于 Mihomo 内核的 Clash Verge Rev 或 FlClash，iOS 端推荐 Shadowrocket 或 sing-box，Android 端推荐 Clash Meta for Android 或 v2rayNG。', relatedHref: '/guides/client-setup/', relatedLabel: '客户端配置教程' },
  { id: 'f26-7', category: '2026梯子推荐问题', q: '2026年使用 AI 工具（ChatGPT/Claude）对机场节点有什么特殊要求？', a: '需避开受限地区的出口 IP（如多数香港节点），优先选择日本、新加坡、美国或台湾等支持区域节点，并保持 IP 相对纯净。', relatedHref: '/magic-ladder/', relatedLabel: '魔法梯子选购' },
  { id: 'f26-8', category: '2026梯子推荐问题', q: '2026年不限时一次性流量包适合哪类用户？', a: '适合每月实际跨境流量低于 15GB 的轻度用户，或作为主力月付机场之外的应急备用线路，避免月度未用完流量清零浪费。', relatedHref: '/ranking/value/', relatedLabel: '性价比梯子推荐' },
  { id: 'f26-9', category: '2026梯子推荐问题', q: '2026年机场官网打不开怎么办？', a: '部分官网域名需挂代理或使用官方发布的防封备用域名访问，首次注册建议通过本站核验保留的直达注册入口进入。', relatedHref: '/brands/', relatedLabel: '梯子品牌大全' },
  { id: 'f26-10', category: '2026梯子推荐问题', q: '2026年榜单中的“待核验”字段是什么意思？', a: '表示该品牌在公开渠道未明确公布对应明细（如部分品牌的精确月度 GB 档位或退款细则），本站不编造数据，统一标明待核验以提示用户在官网结算页核实。', relatedHref: '/about/', relatedLabel: '核验标准说明' },

  // 2. 2027梯子推荐问题 (10)
  { id: 'f27-1', category: '2027梯子推荐问题', q: '2027梯子推荐专栏是否包含尚未发生的实测跑分？', a: '不包含。本站严格遵守搜索引擎规范与事实底线，2027 专栏定位为基于当前已核验架构的面向 2027 年选购规划指南，绝不虚构未来测试数据。', relatedHref: '/2027/', relatedLabel: '2027梯子推荐' },
  { id: 'f27-2', category: '2027梯子推荐问题', q: '面向2027年选购梯子，传输协议应重点关注哪些方向？', a: '建议优先关注同时兼容传统 Shadowsocks/Trojan 与现代 VLESS/REALITY、Hysteria 2 的服务商，以适应客户端内核演进。', relatedHref: '/guides/protocols-explained/', relatedLabel: '代理协议百科' },
  { id: 'f27-3', category: '2027梯子推荐问题', q: '2027年跨国远程办公对梯子有哪些核心要求？', a: '重点关注上行/下行抖动控制、SSH/Git 长连接不断线、以及是否支持 TUN 模式接管终端命令行流量。', relatedHref: '/ranking/stable/', relatedLabel: '稳定梯子推荐' },
  { id: 'f27-4', category: '2027梯子推荐问题', q: '如何在2027年降低单一机场失联带来的工作中断风险？', a: '推荐采用“主力月付专线 + 备用不限时流量包”的双线冗余策略，两家服务商尽量选择不同的国内入口与落地架构。', relatedHref: '/2027/', relatedLabel: '2027选购规划' },
  { id: 'f27-5', category: '2027梯子推荐问题', q: '2027年多设备家庭共享应如何选择套餐？', a: '优先筛选明确标注“不限同时在线设备数”的品牌（如边缘节点、极连云、光年梯、速界、快狸），或搭配路由器端统一代理。', relatedHref: '/compare/', relatedLabel: '套餐设备限制对比' },
  { id: 'f27-6', category: '2027梯子推荐问题', q: '2027年限时年付包（¥89–¥98/年）适合作为主力吗？', a: '这类低门槛年付包通常每月提供 45GB–60GB 流量，适合轻中度办公与资料检索；若每天观看高清视频则建议选择 120GB 以上月付档。', relatedHref: '/ranking/cheap/', relatedLabel: '便宜梯子推荐' },
  { id: 'f27-7', category: '2027梯子推荐问题', q: '2027年订阅管理软件会淘汰旧版 Clash 吗？', a: '原版 Clash 内核早已停止维护，2027 年应全面迁移至 Clash Verge Rev（Mihomo）、FlClash 或 sing-box，以确保规则与新协议兼容。', relatedHref: '/guides/client-setup/', relatedLabel: '客户端升级指南' },
  { id: 'f27-8', category: '2027梯子推荐问题', q: '2027年选购时如何辨别“独享专线”宣传的真伪？', a: '真正的独享物理专线月成本通常在数百元以上（如部分品牌标价 ¥680/月）；¥15–¥30/月的套餐均为多人共享带宽的专线接入，属于正常行业定价。', relatedHref: '/knowledge/', relatedLabel: '魔法上网知识学院' },
  { id: 'f27-9', category: '2027梯子推荐问题', q: '2027年移动办公频繁切换 Wi-Fi 与 5G 该注意什么？', a: '可在客户端开启“切换网络时自动重置连接”或选用针对蜂窝/Wi-Fi 衔接优化的线路，减少切换瞬间的假死等待。', relatedHref: '/brands/shenxingjiasu/', relatedLabel: '神行加速档案' },
  { id: 'f27-10', category: '2027梯子推荐问题', q: '2027年如何跟踪 12 家机场的价格与优惠码变动？', a: '可订阅本站 RSS（/rss.xml）或定期查看更新记录（/changelog/），所有字段变更均会同步刷新最近核验日期。', relatedHref: '/changelog/', relatedLabel: '站点更新记录' },

  // 3. 梯子推荐榜问题 (10)
  { id: 'f3-1', category: '梯子推荐榜问题', q: '商业推荐顺序和客观性能排名有什么区别？', a: '首页将唯一主推品牌「边缘节点」置于 #01，其余 11 家按档案顺序展示；这属于商业展示编排，不代表对任意品牌做主观跑分排名。', relatedHref: '/ranking/', relatedLabel: '梯子推荐榜总览' },
  { id: 'f3-2', category: '梯子推荐榜问题', q: '为什么本站只设置边缘节点一家主推品牌，不设第二主推？', a: '为保持推荐结构清晰克制，避免多品牌互相冲突的营销话术，其余 11 家品牌均以同等客观档案形式完整呈现。', relatedHref: '/brands/bianyuan-jiedian/', relatedLabel: '边缘节点详情' },
  { id: 'f3-3', category: '梯子推荐榜问题', q: '稳定梯子榜、便宜梯子榜、性价比榜与高速榜的筛选依据是什么？', a: '分别依据线路架构（IPLC/IEPL/冗余）、起步月付门槛（¥15–¥18）、1x 倍率与并发设备比、以及大流量梯度与高带宽特性进行归类。', relatedHref: '/ranking/', relatedLabel: '分类榜单导航' },
  { id: 'f3-4', category: '梯子推荐榜问题', q: '本站为什么没有列出“10分满分”或“五星好评”？', a: '跨境网络体验因地域和宽带运营商而异，本站拒绝使用虚假 AggregateRating 评分误导用户和搜索引擎。', relatedHref: '/disclaimer/', relatedLabel: '免责声明' },
  { id: 'f3-5', category: '梯子推荐榜问题', q: '如果发现榜单中某个品牌的优惠码失效怎么办？', a: '优惠码通常具有时效性，结算前请以官网购物车实时显示为准；您也可以通过「内容纠错」页反馈，我们核实后会及时更新。', relatedHref: '/corrections/', relatedLabel: '内容纠错反馈' },
  { id: 'f3-6', category: '梯子推荐榜问题', q: '为什么榜单只收录 12 家品牌而不是上百家？', a: '精简收录有助于对每家品牌的套餐、协议、优缺点及核验状态进行持续维护，避免出现大量无人维护的失效死链。', relatedHref: '/brands/', relatedLabel: '12家品牌大全' },
  { id: 'f3-7', category: '梯子推荐榜问题', q: '榜单中的节点数量（如 100+、150+、200+）是实时动态的吗？', a: '是的，节点数量源自第三方公开资料标注，机场运营方会根据负载随时上下线节点，完整实时列表请以官网订阅下发为准。', relatedHref: '/compare/', relatedLabel: '12家参数对比' },
  { id: 'f3-8', category: '梯子推荐榜问题', q: '首页的横向卡片与纵向长榜单有什么区别？', a: '横向卡片用于快速浏览各品牌一句话定位与起步价；纵向长榜单则完整展示价格、流量、线路、设备限制及详情入口，方便深度对比。', relatedHref: '/', relatedLabel: '返回首页榜单' },
  { id: 'f3-9', category: '梯子推荐榜问题', q: '可以通过站内搜索直接查找特定协议或价格吗？', a: '可以，访问站内搜索页（/search/）输入品牌名、协议名（如 VLESS）或关键词即可在本地静态索引中即时检索。', relatedHref: '/search/', relatedLabel: '全站搜索' },
  { id: 'f3-10', category: '梯子推荐榜问题', q: '榜单中的注册链接可以直接点击吗？', a: '可以，所有注册入口均经过核验并严格保留原始推广参数，已按规范标注 rel="sponsored nofollow"。', relatedHref: '/disclaimer/', relatedLabel: '商业披露' },

  // 4. 魔法上网基础问题 (10)
  { id: 'f4-1', category: '魔法上网基础问题', q: '什么是“魔法上网”和“机场”？', a: '“魔法上网”是中文互联网对使用代理工具访问国际互联网的俗称；“机场”则指提供多节点订阅链接的协议代理服务商。', relatedHref: '/magic-internet/', relatedLabel: '魔法上网指南' },
  { id: 'f4-2', category: '魔法上网基础问题', q: '使用机场订阅需要自己购买海外服务器（VPS）吗？', a: '不需要。机场服务商已经部署好了国内入口与境外落地服务器，用户只需购买套餐并将订阅链接导入客户端即可。', relatedHref: '/magic-internet/', relatedLabel: '新手三步入门' },
  { id: 'f4-3', category: '魔法上网基础问题', q: '什么是订阅链接（Subscription URL）？', a: '订阅链接是一段包含所有节点服务器地址、端口、协议与加密参数的动态配置地址，客户端定期更新即可同步最新节点。', relatedHref: '/guides/client-setup/', relatedLabel: '订阅导入教程' },
  { id: 'f4-4', category: '魔法上网基础问题', q: '开启魔法上网后会影响国内网站（如微信、淘宝、B站）的速度吗？', a: '在客户端选择“规则模式（Rule）”时，国内流量会直接走本地宽带直连（DIRECT），不会经过海外节点，因此不影响国内访问速度。', relatedHref: '/guides/client-setup/', relatedLabel: '规则分流说明' },
  { id: 'f4-5', category: '魔法上网基础问题', q: '全局模式（Global）和规则模式（Rule）有什么区别？', a: '全局模式将所有流量强制转发至代理节点（消耗大量流量且拖慢国内网站）；规则模式按域名和 IP 归属地智能分流，日常强烈建议用规则模式。', relatedHref: '/guides/client-setup/', relatedLabel: '客户端教程' },
  { id: 'f4-6', category: '魔法上网基础问题', q: '为什么有些海外服务会提示“您所在的地区暂不支持”？', a: '这是因为当前选中的节点落地 IP 属于该服务的受限地区（如部分 AI 服务限制香港 IP），切换至日本、新加坡或美国节点即可。', relatedHref: '/guides/troubleshooting/', relatedLabel: '故障排查指南' },
  { id: 'f4-7', category: '魔法上网基础问题', q: '同一个机场账号可以在手机和电脑上同时使用吗？', a: '取决于所选品牌的设备限制策略。例如边缘节点、极连云、光年梯、速界、快狸在公开资料中均标注不限同时在线设备数。', relatedHref: '/compare/', relatedLabel: '设备限制对比' },
  { id: 'f4-8', category: '魔法上网基础问题', q: '机场和传统商业 VPN 软件有什么不同？', a: '传统 VPN 多为整机全局隧道且价格较高；协议代理机场支持精细化规则分流、多种轻量抗干扰协议，且在国内晚高峰优化上更灵活。', relatedHref: '/knowledge/', relatedLabel: '知识学院基础概念' },
  { id: 'f4-9', category: '魔法上网基础问题', q: '新手第一次接触魔法上网，最低多少预算可以开始？', a: '通常 ¥15–¥22 即可购买一个月付入门套餐（如快狸 ¥15/月、可信云 ¥15/月、边缘节点 ¥22/月），足够完成基础配置与体验。', relatedHref: '/ranking/cheap/', relatedLabel: '便宜梯子推荐' },
  { id: 'f4-10', category: '魔法上网基础问题', q: '使用魔法上网时如何保护个人隐私？', a: '切勿在公共场所或不明网站泄露订阅链接；使用官方开源或主流应用商店客户端，避免安装来源不明的第三方破解软件。', relatedHref: '/knowledge/', relatedLabel: '网络安全专栏' },

  // 5. 魔法梯子选择问题 (10)
  { id: 'f5-1', category: '魔法梯子选择问题', q: '轻量网页浏览和查资料用户适合哪种梯子？', a: '每月 50GB–60GB 流量即可满足需求，可考虑 ¥15/月起步档或 ¥89–¥98/年的限时年付小流量包。', relatedHref: '/ranking/cheap/', relatedLabel: '便宜梯子推荐' },
  { id: 'f5-2', category: '魔法梯子选择问题', q: '高频使用 ChatGPT、Claude 和 GitHub 的开发者怎么选？', a: '建议选择具备 IPLC/IEPL 专线、1x 倍率且日本/新加坡/美国节点丰富的品牌，如边缘节点或光年梯。', relatedHref: '/magic-ladder/', relatedLabel: '魔法梯子选购' },
  { id: 'f5-3', category: '魔法梯子选择问题', q: '经常看 4K YouTube 或 Netflix 需要多少月度流量？', a: '1080p 视频每小时约消耗 1.5–2.5GB，4K 视频每小时可达 5–7GB，建议至少选择 150GB–300GB/月以上档位并优先 1x 倍率。', relatedHref: '/ranking/high-speed/', relatedLabel: '高速梯子推荐' },
  { id: 'f5-4', category: '魔法梯子选择问题', q: '如何判断自己所在城市的宽带更适合哪家梯子？', a: '电信、联通、移动三大运营商在不同入口机房的路由表现不同，唯一可靠的方法是购买 ¥15–¥22 的月付档位在晚高峰实测。', relatedHref: '/guides/buying-guide/', relatedLabel: '选购核心指南' },
  { id: 'f5-5', category: '魔法梯子选择问题', q: '“不限设备数”是否意味着可以公开分享给几十个人用？', a: '不是。不限同时在线设备数通常面向个人多终端或家庭内部共用，异常高频并发 IP 仍可能触发风控机制。', relatedHref: '/compare/', relatedLabel: '设备政策对比' },
  { id: 'f5-6', category: '魔法梯子选择问题', q: '独享私人专线（如 ¥680/月）适合普通个人用户吗？', a: '不建议普通个人用户购买，性价比过低；该类方案主要面向团队固定出口或对 IP 独占性有极高要求的特定业务。', relatedHref: '/brands/guangnianti/', relatedLabel: '光年梯方案详情' },
  { id: 'f5-7', category: '魔法梯子选择问题', q: '双入口冗余（如闪电鼠）有什么实际意义？', a: '当国内某一省市入口运营商临时调整或维护时，用户可手动或自动切换至另一条备用入口，减少断网时长。', relatedHref: '/brands/shandianshu/', relatedLabel: '闪电鼠档案' },
  { id: 'f5-8', category: '魔法梯子选择问题', q: '为什么不建议同时在官网买好几年的超长套餐？', a: '机场服务属于高度动态的网络资源，长期运营存在不可控变量，控制单次付费周期在月付至一年内更为稳妥。', relatedHref: '/guides/buying-guide/', relatedLabel: '付费周期建议' },
  { id: 'f5-9', category: '魔法梯子选择问题', q: '游戏主机（PS5/Xbox/Switch）如何配合机场梯子使用？', a: '主机本身不支持安装代理客户端，需在电脑开启局域网共享或使用支持 Clash/sing-box 的路由器实现透明代理。', relatedHref: '/brands/sujie/', relatedLabel: '速界多端支持' },
  { id: 'f5-10', category: '魔法梯子选择问题', q: '选择梯子时，“节点越多越好”是真的吗？', a: '并非如此。几十个维护良好、晚高峰不丢包的专线节点，远胜过数百个超售严重的普通公网直连节点。', relatedHref: '/ranking/stable/', relatedLabel: '稳定梯子推荐' },

  // 6. 网络线路与协议问题 (10)
  { id: 'f6-1', category: '网络线路与协议问题', q: 'IPLC 和 IEPL 专线有什么区别？', a: 'IPLC 是国际私有租用物理电路，IEPL 是基于以太网二层架构的国际专线；两者都能绕开公网国际出口拥塞，提供低抖动体验。', relatedHref: '/knowledge/', relatedLabel: '网络线路专栏' },
  { id: 'f6-2', category: '网络线路与协议问题', q: '什么是 BGP 三网优化中转？', a: '入口服务器同时接入电信、联通、移动等多家骨干网，通过 BGP 协议为不同运营商用户分配最优接入路径。', relatedHref: '/knowledge/', relatedLabel: '网络线路专栏' },
  { id: 'f6-3', category: '网络线路与协议问题', q: 'Shadowsocks、Trojan、VLESS 哪一个速度更快？', a: '在专线场景下三者吞吐差距很小；在存在一定丢包的公网环境中，基于 QUIC 的 Hysteria 2 往往具备更高的单线程突发速度。', relatedHref: '/guides/protocols-explained/', relatedLabel: '代理协议百科' },
  { id: 'f6-4', category: '网络线路与协议问题', q: '为什么有时候 Hysteria 2 节点在公司或校园网连不上？', a: '因为 Hysteria 2 基于 UDP 传输，部分企业防火墙或校园网会对 UDP 流量严格限速或直接阻断，此时需切换回 Trojan 或 SS。', relatedHref: '/guides/protocols-explained/', relatedLabel: '协议环境适配' },
  { id: 'f6-5', category: '网络线路与协议问题', q: '什么是 REALITY 协议？它比普通 TLS 有什么优势？', a: 'REALITY 可以借用真实海外网站的 TLS 指纹与证书特征进行握手，免去了自建域名的复杂度并增强了抗主动探测能力。', relatedHref: '/guides/protocols-explained/', relatedLabel: 'VLESS与REALITY' },
  { id: 'f6-6', category: '网络线路与协议问题', q: '为什么节点名称里常带有“中转”“直连”“专线”字样？', a: '这是服务商标注路由架构的方式：直连延迟高且易受晚高峰影响，中转稳定性较好，专线则是通过私有内网跨越国际出口。', relatedHref: '/knowledge/', relatedLabel: '知识学院' },
  { id: 'f6-7', category: '网络线路与协议问题', q: '香港、日本、新加坡节点延迟一般是多少才算正常？', a: '华南地区接香港专线 RTT 通常在 15–40ms；日本与新加坡专线通常在 50–95ms；美西节点一般在 130–180ms 左右。', relatedHref: '/knowledge/', relatedLabel: '网络性能专栏' },
  { id: 'f6-8', category: '网络线路与协议问题', q: '原生 IP 和广播 IP 对日常使用有影响吗？', a: '对普通网页与 GitHub 无影响；但部分流媒体（如 Netflix 非自制剧）和银行/电商风控系统更偏好当地原生家宽或干净商业 IP。', relatedHref: '/magic-ladder/', relatedLabel: '节点选择指南' },
  { id: 'f6-9', category: '网络线路与协议问题', q: '什么是链式代理（Relay / 落地前置）？', a: '即先通过一条高速专线节点连接，再从该节点二次转发至自备的干净落地 IP，常用于需要固定独享 IP 的场景。', relatedHref: '/guides/client-setup/', relatedLabel: '客户端进阶' },
  { id: 'f6-10', category: '网络线路与协议问题', q: 'IPv6 对使用魔法梯子有帮助吗？', a: '若本地宽带支持 IPv6 且节点开启双栈，有时能避开 IPv4 出口拥塞，但部分分流规则需正确处理 IPv6 DNS 以防泄露。', relatedHref: '/knowledge/', relatedLabel: '网络安全专栏' },

  // 7. 稳定性问题 (10)
  { id: 'f7-1', category: '稳定性问题', q: '为什么白天速度很快，一到晚上 8 点就卡顿？', a: '晚间 20:00–23:00 是家庭宽带跨境流量高峰期，普通公网出口严重拥塞丢包；选择 IPLC/IEPL 专线可显著缓解此现象。', relatedHref: '/ranking/stable/', relatedLabel: '稳定梯子推荐' },
  { id: 'f7-2', category: '稳定性问题', q: '延迟（Ping/RTT）很低，为什么打开网页还是转圈？', a: '延迟只反映首包往返时间，如果同时存在高丢包率（Packet Loss）或 DNS 解析超时，网页依然会加载缓慢甚至超时。', relatedHref: '/guides/troubleshooting/', relatedLabel: '故障排查指南' },
  { id: 'f7-3', category: '稳定性问题', q: '什么是客户端里的“Url-test 自动测速选择”？', a: '客户端每隔数分钟向节点列表发送一次轻量 HTTP 请求，并自动切换到当前延迟最低的可用节点。', relatedHref: '/guides/client-setup/', relatedLabel: '客户端配置' },
  { id: 'f7-4', category: '稳定性问题', q: '自动测速间隔设置太短有什么坏处？', a: '过于频繁的测速（如每 10 秒一次）不仅浪费流量，还可能触发频繁切换节点导致 AI 对话或远程 SSH 断线，建议设为 300–600 秒。', relatedHref: '/guides/client-setup/', relatedLabel: '分流策略建议' },
  { id: 'f7-5', category: '稳定性问题', q: '遇到节点短暂失联时应该先做什么？', a: '先在客户端点击“更新订阅”获取最新节点与入口 IP，很多时候并非机场跑路，而是入口服务器更换了域名或端口。', relatedHref: '/guides/troubleshooting/', relatedLabel: '连接恢复步骤' },
  { id: 'f7-6', category: '稳定性问题', q: '特殊网络时期哪些架构的抗波动能力更强？', a: '通常采用多入口冗余、支持 Trojan/VLESS 等 TLS 伪装协议以及具备海外备用订阅地址的服务商恢复更快。', relatedHref: '/ranking/stable/', relatedLabel: '稳定专线榜' },
  { id: 'f7-7', category: '稳定性问题', q: '本地路由器性能会影响梯子的稳定性吗？', a: '会。老旧百兆路由器在运行加解密或高并发连接时容易 CPU 满载丢包，建议在电脑/手机本机运行客户端对比排除。', relatedHref: '/guides/troubleshooting/', relatedLabel: '硬件瓶颈排查' },
  { id: 'f7-8', category: '稳定性问题', q: '为什么看视频很流畅，但打游戏经常跳 Ping？', a: '视频有几秒缓冲区，对轻微抖动不敏感；实时游戏要求极低抖动（Jitter）与零丢包，需选用 IEPL 游戏优化专线。', relatedHref: '/brands/sujie/', relatedLabel: '速界专线详情' },
  { id: 'f7-9', category: '稳定性问题', q: '长时间挂着 SSH 或终端编译断线怎么解决？', a: '在客户端开启 TUN 模式并将 SSH 端口纳入直连或稳定专线策略组，避免使用自动测速频繁跳变的策略组。', relatedHref: '/guides/client-setup/', relatedLabel: 'TUN模式设置' },
  { id: 'f7-10', category: '稳定性问题', q: '如何判断某个节点是“限速”还是“被墙”？', a: '被墙通常表现为 TCP 握手完全超时（-1 / Timeout）；限速则是能连上但下行速率被锁死在固定低带宽。', relatedHref: '/knowledge/', relatedLabel: '网络性能专栏' },

  // 8. 套餐与流量问题 (10)
  { id: 'f8-1', category: '套餐与流量问题', q: '1.0x、2.0x、0.5x 流量倍率具体怎么扣费？', a: '使用 1GB 实际流量时：0.5x 扣除 0.5GB，1.0x 扣除 1GB，2.0x 扣除 2GB。高倍率常见于成本高昂的稀缺冷门或高防专线节点。', relatedHref: '/guides/buying-guide/', relatedLabel: '倍率核算指南' },
  { id: 'f8-2', category: '套餐与流量问题', q: '月付套餐的流量是在每月 1 号重置还是按购买日重置？', a: '不同机场面板（如 Xboard、V2Board、SSPanel）规则不同，有的按购买日满 30 天重置，有的按自然月 1 号重置，购买前请在官网面板确认。', relatedHref: '/compare/', relatedLabel: '套餐对比表' },
  { id: 'f8-3', category: '套餐与流量问题', q: '流量在月底前提前用完了怎么办？', a: '多数机场在用户面板提供“单独重置当前周期流量”的付费按钮，价格通常略低于重新购买一个月新套餐。', relatedHref: '/brands/bianyuan-jiedian/', relatedLabel: '边缘节点规则' },
  { id: 'f8-4', category: '套餐与流量问题', q: '为什么我的客户端显示的已用流量比电脑实际下载的文件大？', a: '需检查两项：是否误用了 2x/3x 高倍率节点，以及是否错误开启了“全局模式”导致国内视频/网盘流量也走了代理。', relatedHref: '/guides/client-setup/', relatedLabel: '分流防跑流' },
  { id: 'f8-5', category: '套餐与流量问题', q: '一次性不限时流量包会过期吗？', a: '只要服务商正常运营且未在条款中限定有效期，通常在流量耗尽前均可持续使用；但若机场停止运营则随之失效。', relatedHref: '/guides/buying-guide/', relatedLabel: '不限时包评估' },
  { id: 'f8-6', category: '套餐与流量问题', q: '优惠码在续费时还能继续享受折扣吗？', a: '大部分机场的 7 折/8 折优惠码仅限“首单”或特定周期生效，续费时可能恢复原价，下单结算页会给出明确提示。', relatedHref: '/compare/', relatedLabel: '优惠信息汇总' },
  { id: 'f8-7', category: '套餐与流量问题', q: '50GB/月对于普通上班族够用吗？', a: '如果不看 4K 视频、不频繁下载大型安装包，仅用于网页检索、邮件与 AI 对话，50GB/月通常绰绰有余。', relatedHref: '/ranking/cheap/', relatedLabel: '轻量套餐榜' },
  { id: 'f8-8', category: '套餐与流量问题', q: '套餐里标注的“速率限制（如 500Mbps / 2.5Gbps）”代表什么？', a: '指单用户或单节点端口的理论峰值带宽上限，实际下载速度仍受限于用户本地宽带与跨网路由质量。', relatedHref: '/brands/jilianyun/', relatedLabel: '极连云参数' },
  { id: 'f8-9', category: '套餐与流量问题', q: '购买后发现本地网络连不上，机场都会退款吗？', a: '不会。例如极连云、光年梯在公开资料中明确标注不接受退款服务，其余多家亦暂无公开退款承诺，务必先买最低月付档。', relatedHref: '/disclaimer/', relatedLabel: '消费风险提示' },
  { id: 'f8-10', category: '套餐与流量问题', q: '季付/半年付比月付大概能省多少钱？', a: '以速界为例，极速版月付 ¥25（3个月 ¥75），季付 ¥71，半年付 ¥135，年付 ¥255，长周期折算约享 8.5–9 折。', relatedHref: '/brands/sujie/', relatedLabel: '速界周期价格' },

  // 9. 品牌专属问题 (10)
  { id: 'f9-1', category: '品牌专属问题', q: '边缘节点的 100G 永久不限时包和 ¥98 限时年付怎么选？', a: '每月用量稳定在 20–45GB 建议选 ¥98 限时年付；仅作低频备用或偶尔使用建议选 ¥100 永久不限时 100G。', relatedHref: '/brands/bianyuan-jiedian/', relatedLabel: '边缘节点详情' },
  { id: 'f9-2', category: '品牌专属问题', q: '极连云为什么特别提示福建、新疆地区下单前需谨慎评估？', a: '部分地区运营商对跨境入口有更严格的路由或阻断策略，且极连云明确不支持退款，因此公开资料给出该风险提示。', relatedHref: '/brands/jilianyun/', relatedLabel: '极连云详情' },
  { id: 'f9-3', category: '品牌专属问题', q: '光年梯公开支持哪些前沿协议？', a: '公开资料显示其支持 VLESS、Trojan 与 Hysteria 2，全节点 1x 倍率且不限设备数。', relatedHref: '/brands/guangnianti/', relatedLabel: '光年梯详情' },
  { id: 'f9-4', category: '品牌专属问题', q: '速界最高提供多大流量的月度套餐？', a: '跃迁版提供最高 1200GB/月（月付 ¥200，年付 ¥2040），适合超大流量重度场景。', relatedHref: '/brands/sujie/', relatedLabel: '速界详情' },
  { id: 'f9-5', category: '品牌专属问题', q: '快狸的 ¥15 月猩小包适合什么人群？', a: '适合预算敏感的新手用户用于首次导入测试或轻度网页资料查询（50GB/月，不限设备数）。', relatedHref: '/brands/kuaili/', relatedLabel: '快狸详情' },
  { id: 'f9-6', category: '品牌专属问题', q: '可信云主打什么产品特色？', a: '强调加密传输与隐私策略，采用 IEPL 专线并支持 VLESS/Trojan，提供 ¥15/月（60GB）与 ¥96/年小流量包。', relatedHref: '/brands/kexinyun/', relatedLabel: '可信云详情' },
  { id: 'f9-7', category: '品牌专属问题', q: '云界线、大佬云、环球梯的 7 折优惠码分别是多少？', a: '公开参考优惠码分别为：云界线 yjx888、大佬云 dly88、环球梯 HQ66（具体折扣以官网实时结算为准）。', relatedHref: '/compare/', relatedLabel: '优惠码全览' },
  { id: 'f9-8', category: '品牌专属问题', q: '闪电鼠和榴莲云在架构上有什么不同？', a: '闪电鼠主打 IEPL 双入口冗余（优惠码 sd88）；榴莲云主打 IPLC/IEPL 组合专线且地区分布均衡（优惠码 ll88）。', relatedHref: '/brands/shandianshu/', relatedLabel: '闪电鼠详情' },
  { id: 'f9-9', category: '品牌专属问题', q: '神行加速适合手机用户吗？', a: '是的，其特色在于针对蜂窝移动网络与 Wi-Fi 频繁切换做了衔接优化，优惠码 sx0077 折后约 ¥16.1/月起。', relatedHref: '/brands/shenxingjiasu/', relatedLabel: '神行加速详情' },
  { id: 'f9-10', category: '品牌专属问题', q: '为什么云界线等 6 家品牌的月度 GB 数写着“待核验”？', a: '因为公开参考资料未固定列出其各档具体 GB 配额，为杜绝编造数字，本站统一标明待核验并引导至官网实时商店页查看。', relatedHref: '/brands/yunjiexian/', relatedLabel: '云界线详情' },

  // 10. 客户端问题 (10)
  { id: 'f10-1', category: '客户端问题', q: 'Clash Verge Rev 和 Clash for Windows 有什么区别？', a: 'Clash for Windows 已于 2023 年停止维护；Clash Verge Rev 基于开源 Mihomo 内核持续更新，支持 VLESS/Hysteria 2 等新协议。', relatedHref: '/guides/client-setup/', relatedLabel: '客户端教程' },
  { id: 'f10-2', category: '客户端问题', q: 'iOS 下载 Shadowrocket 为什么需要外区 Apple ID？', a: '因为代理类工具未在中国大陆区 App Store 上架，需使用美区、港区或日区 Apple ID 登录商店购买下载。', relatedHref: '/guides/client-setup/', relatedLabel: 'iOS配置教程' },
  { id: 'f10-3', category: '客户端问题', q: '什么是 TUN 模式？什么时候需要开启？', a: 'TUN 模式通过创建虚拟网卡接管系统所有三层流量，当终端命令行（Git/Docker）、桌面游戏或 UWP 应用不走系统代理时需开启。', relatedHref: '/guides/client-setup/', relatedLabel: 'TUN模式说明' },
  { id: 'f10-4', category: '客户端问题', q: '开启系统代理后，为什么浏览器能上外网但命令行 Git 依然超时？', a: '因为 Git/终端默认不读取操作系统 HTTP 代理变量，开启 TUN 模式或在终端设置 http_proxy/https_proxy 即可解决。', relatedHref: '/guides/troubleshooting/', relatedLabel: '终端代理排查' },
  { id: 'f10-5', category: '客户端问题', q: 'FlClash 和 sing-box 适合什么用户？', a: 'FlClash 界面简洁且跨桌面/移动端统一体验；sing-box 则是现代高性能通用内核，适合多协议与精细路由玩家。', relatedHref: '/guides/client-setup/', relatedLabel: '多端客户端' },
  { id: 'f10-6', category: '客户端问题', q: '如何避免非正常退出客户端导致电脑“彻底断网”？', a: '若直接强杀进程或直接关机，Windows 系统代理端口可能未自动清除；重新打开并正常退出客户端，或在系统网络设置中关闭手动代理即可恢复。', relatedHref: '/guides/troubleshooting/', relatedLabel: '断网恢复方法' },
  { id: 'f10-7', category: '客户端问题', q: '客户端需要每天手动更新订阅吗？', a: '不需要，在订阅配置中开启“自动更新（如每 24 小时）”即可，遇到节点大面积超时再手动点一次更新。', relatedHref: '/guides/client-setup/', relatedLabel: '订阅管理' },
  { id: 'f10-8', category: '客户端问题', q: '为什么导入订阅后只看到一两个“官网地址/剩余流量”提示节点？', a: '这通常是套餐已到期、流量已耗尽，或客户端版本过旧未能解析新协议节点（仅剩提示性伪节点）。', relatedHref: '/guides/troubleshooting/', relatedLabel: '订阅异常处理' },
  { id: 'f10-9', category: '客户端问题', q: '可以在同一台电脑上同时运行两个代理客户端吗？', a: '切勿同时开启。多个客户端同时接管系统代理或 TUN 网卡会产生端口与路由冲突，导致全网无法连接。', relatedHref: '/guides/troubleshooting/', relatedLabel: '多软件冲突排查' },
  { id: 'f10-10', category: '客户端问题', q: 'Android 端开启 VPN 代理后耗电变快正常吗？', a: '开启常驻加密转发会略微增加后台功耗；选用 Shadowsocks/Trojan 轻量协议并关闭不必要的后台应用可有效省电。', relatedHref: '/knowledge/', relatedLabel: '客户端使用专栏' },

  // 11. 网络安全问题 (10)
  { id: 'f11-1', category: '网络安全问题', q: '什么是 DNS 泄露？它有什么风险？', a: '指代理开启后，域名解析请求仍发送至本地运营商 DNS 服务器，从而暴露用户正在访问的海外域名记录。', relatedHref: '/knowledge/', relatedLabel: '网络安全专栏' },
  { id: 'f11-2', category: '网络安全问题', q: 'Fake-IP 模式如何帮助防止 DNS 泄露？', a: 'Fake-IP 会在本地由客户端直接返回一个保留网段虚拟 IP 给应用，真正域名解析交由远程代理服务器在境外完成，避免本地明文请求。', relatedHref: '/knowledge/', relatedLabel: 'Fake-IP原理解析' },
  { id: 'f11-3', category: '网络安全问题', q: '什么是 WebRTC IP 泄露？', a: '部分浏览器功能（如网页音视频通话）可通过 WebRTC 绕过系统代理探测本机真实局域网或公网 IP，可在浏览器扩展或设置中限制 WebRTC 策略。', relatedHref: '/knowledge/', relatedLabel: '隐私防护专栏' },
  { id: 'f11-4', category: '网络安全问题', q: '使用公共网络上的免费机场/免费节点安全吗？', a: '存在较高安全风险。部分免费节点可能记录明文请求、注入广告甚至劫持未加密流量，涉及账号密码操作务必使用 HTTPS 并选择正规服务商。', relatedHref: '/magic-internet/', relatedLabel: '安全上网规范' },
  { id: 'f11-5', category: '网络安全问题', q: '订阅链接泄露给别人会有什么后果？', a: '他人可以直接导入你的订阅消耗你的套餐流量，并可能因多地并发触发风控封号；如不慎泄露应立即在官网面板“重置订阅链接”。', relatedHref: '/guides/client-setup/', relatedLabel: '订阅安全管理' },
  { id: 'f11-6', category: '网络安全问题', q: '机场服务商能看到我在 HTTPS 网站里输入的密码吗？', a: '在标准 HTTPS（TLS）网站中，端到端加密由浏览器与目标网站完成，机场节点只能看到你访问了哪个域名，无法解密表单内容与密码。', relatedHref: '/knowledge/', relatedLabel: '加密边界说明' },
  { id: 'f11-7', category: '网络安全问题', q: '为什么不建议在浏览器里同时使用来路不明的免费 VPN 插件？', a: '浏览器插件往往拥有读取全部网页数据的权限，且会与本地代理客户端发生路由冲突，增加隐私泄露风险。', relatedHref: '/guides/troubleshooting/', relatedLabel: '冲突与安全' },
  { id: 'f11-8', category: '网络安全问题', q: '登录银行或重要金融账号时建议开启代理吗？', a: '建议通过规则模式让国内银行直连，访问海外金融服务时尽量使用固定地区稳定节点，避免频繁跨国切换 IP 触发安全冻结。', relatedHref: '/knowledge/', relatedLabel: '网络安全专栏' },
  { id: 'f11-9', category: '网络安全问题', q: '如何验证第三方开源客户端（如 Clash Verge Rev）没有被篡改？', a: '务必从官方 GitHub Releases 或可信应用商店下载，并核对安装包发布者签名与 SHA-256 校验值。', relatedHref: '/guides/client-setup/', relatedLabel: '安全下载渠道' },
  { id: 'f11-10', category: '网络安全问题', q: '机场官网宣称的“绝对无日志”可以 100% 轻信吗？', a: '任何中心化代理节点理论上都具备记录连接元数据的能力，用户应理性看待“无日志”声明，核心敏感操作仍应依赖 HTTPS 端到端加密。', relatedHref: '/about/', relatedLabel: '客观评估原则' },

  // 12. 故障排查问题 (10)
  { id: 'f12-1', category: '故障排查问题', q: '节点延迟显示绿色（如 45ms），但浏览器完全打不开任何网站？', a: '首先检查电脑或手机的系统时间是否与网络标准时间同步（误差超 60 秒会导致 TLS/Trojan/VLESS 握手失败），其次排查多代理软件冲突。', relatedHref: '/guides/troubleshooting/', relatedLabel: '故障排查指南' },
  { id: 'f12-2', category: '故障排查问题', q: '客户端更新订阅时提示“Network error / 403 / SSL error”怎么办？', a: '检查本地是否残余开启了旧代理、尝试关闭安全软件的 HTTPS 扫描，或前往机场官网复制“防封备用订阅链接”。', relatedHref: '/guides/troubleshooting/', relatedLabel: '订阅失败修复' },
  { id: 'f12-3', category: '故障排查问题', q: 'Chrome 浏览器开启“安全 DNS（DoH）”会导致分流失效吗？', a: '可能会。浏览器内置 DoH 可能绕过本地代理客户端的 DNS 接管，导致国内外分流异常，排查时可先关闭浏览器安全 DNS 测试。', relatedHref: '/guides/troubleshooting/', relatedLabel: 'DNS冲突排查' },
  { id: 'f12-4', category: '故障排查问题', q: '为什么所有节点测速都显示 Timeout（超时）？', a: '常见原因有：套餐已过期或流量归零、本机完全断网、系统时间严重偏差、或服务商更换了入口域名而本地未更新订阅。', relatedHref: '/guides/troubleshooting/', relatedLabel: '超时诊断步骤' },
  { id: 'f12-5', category: '故障排查问题', q: '手机连上梯子后微信收不到消息、图片转圈怎么回事？', a: '大概率误选了“全局模式”或直连规则未生效，将代理模式切回“规则模式（Rule）”即可恢复国内应用直连。', relatedHref: '/guides/client-setup/', relatedLabel: '规则模式切换' },
  { id: 'f12-6', category: '故障排查问题', q: 'YouTube 能打开但 4K 视频一直缓冲卡顿，怎么排查？', a: '在节点列表中手动切换延迟更低且带宽负载较轻的专线节点，并检查本地是否开启了下载软件占用上行带宽。', relatedHref: '/ranking/high-speed/', relatedLabel: '高速专线榜' },
  { id: 'f12-7', category: '故障排查问题', q: 'ChatGPT 提示“Access denied / Unusual activity”怎么办？', a: '清除浏览器 Cookie 后更换日本、新加坡或美国的其他冷门时段节点（避开香港节点与高并发共享出口）。', relatedHref: '/magic-ladder/', relatedLabel: 'AI节点避坑' },
  { id: 'f12-8', category: '故障排查问题', q: 'Windows 开启 TUN 模式提示“服务未安装 / 权限不足”？', a: '在 Clash Verge Rev 设置中点击安装 Service Mode（服务模式），或右键以管理员身份运行客户端后开启 TUN。', relatedHref: '/guides/client-setup/', relatedLabel: 'Windows TUN配置' },
  { id: 'f12-9', category: '故障排查问题', q: '校园网环境下能连上部分网页但所有 UDP 节点全挂？', a: '校园网防火墙常屏蔽 UDP 端口，请在客户端选择基于 TCP 的 Trojan、Shadowsocks 或 VLESS-TCP 节点。', relatedHref: '/guides/protocols-explained/', relatedLabel: '协议环境切换' },
  { id: 'f12-10', category: '故障排查问题', q: '排查所有本地问题后依然无法连接，下一步该怎么做？', a: '查看机场官网公告栏确认是否在做节点维护，若无公告可通过官网工单系统联系售后，附带客户端日志与本地运营商信息。', relatedHref: '/guides/troubleshooting/', relatedLabel: '完整排查树' },
];
