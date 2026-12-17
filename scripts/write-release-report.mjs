import fs from 'node:fs';
import path from 'node:path';

const reportsDir = path.resolve('reports');
const progress = JSON.parse(fs.readFileSync(path.join(reportsDir, 'content-progress.json'), 'utf8'));

const newRows = [['序号', '分组', '标题', 'URL', '文件路径', '状态', '有效汉字数']];
progress.newArticles.forEach((a, idx) => {
  newRows.push([String(idx + 1), a.group, a.title, a.url, a.file, a.status, String(a.effectiveChars)]);
});
fs.writeFileSync(
  path.join(reportsDir, 'new-articles.csv'),
  '\uFEFF' + newRows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n'),
  'utf8'
);

const completedNew = progress.newArticles.filter((a) => a.status === 'completed');
const pendingNew = progress.newArticles.filter((a) => a.status !== 'completed');
const completedUpgrades = progress.existingToUpgrade.filter((a) => a.status === 'completed');
const pendingUpgrades = progress.existingToUpgrade.filter((a) => a.status !== 'completed');
const newCharsTotal = completedNew.reduce((sum, a) => sum + a.effectiveChars, 0);

const report = `# mofatizirank.blog｜魔法梯子榜 V3.0 阶段交付与发布准备报告

- **核验时间**：2026-12-17
- **项目状态**：技术基础设施、知识学院、120问FAQ、SEO/GEO/Bing抓取/IndexNow与强制万字审计已全部上线；40篇万字新文与25篇旧文万字升级已按进度表进入分批生产（**未达标前严禁提前宣告上线**）。

## 一、量化核验结果（真实运行数据）

| 指标项 | 当前真实数值 | 目标要求 |
| :--- | :--- | :--- |
| 原有正式页面基线 | 39 页（见 \`reports/content-inventory-before.csv\`） | 建立基线 |
| 当前构建静态页面数 | 41 页（含 \`/knowledge/\` 与首篇万字科普） | 全站可索引 |
| XML Sitemap 实际数量 | 39 个可索引 URL（已排除 \`/404\` 与 \`/search/\`，含真实 \`lastmod\`） | 与可索引页一致 |
| 实际新增万字文章数量 | **${completedNew.length} 篇完成** / ${pendingNew.length} 篇待生产（见 \`reports/content-progress.json\`） | 40 篇 |
| 新增有效正文总字数 | **${newCharsTotal} 汉字** | 400,000+ 汉字 |
| 现有文章万字升级 | **${completedUpgrades.length} 篇完成** / ${pendingUpgrades.length} 篇待升级 | 25 篇 |
| 强制万字审计（\`npm run audit:wordcount\`） | 26 篇正式文章中 **1 篇达标（10,137 字）、25 篇未达标（返回退出码 1）** | 全部 >=10,000 字 |
| 专属 FAQ 数量 | **120 问**（12 大分类，见 \`reports/faq-inventory.csv\`） | >=120 问 |
| 站内孤立页面 | **0 个**（见 \`reports/internal-link-audit.md\`） | 0 个 |
| 16-gram 跨文章高重复告警 | **0 处**（见 \`reports/duplicate-content-report.md\`） | 0 处 |
| 外部商业链接规范 | **12 个注册入口均已标注 \`rel="sponsored"\`** | 100% 合规 |
| Pagefind 静态搜索索引 | **41 页 / 11,053 词** | 正常更新 |

## 二、已完成的 V3.0 工程基础设施

1. **魔法上网知识学院（\`/knowledge/\`）**：已建成八大分类专栏并接入顶部导航、首页专属展示区、右侧单边栏与 Footer；首篇万字旗舰文章 [what-is-airport-proxy](/knowledge/what-is-airport-proxy/) 已达 **10,137 汉字**并通过所有审计。
2. **120 问专属 FAQ 中心（\`/faq/\`）**：覆盖 2026/2027 推荐、榜单机制、基础概念、线路协议、稳定性、套餐倍率、品牌专属、客户端、网络安全与故障排查 12 大分类。
3. **SEO / GEO / IndexNow / 强制审计脚本**：
   - \`scripts/audit.mjs\`（\`npm run audit\`）：通过（41 页、12 品牌、12 Logo、12 注册链接、0 断链）。
   - \`scripts/audit-wordcount.mjs\`（\`npm run audit:wordcount\`）：严格统计源文与生产 HTML 有效汉字，不达标即返回非零退出码。
   - \`public/mofatizirank2026indexnowkey.txt\` 与 \`scripts/indexnow.mjs\`：IndexNow 密钥与变更提交脚本已就绪（上线授权后执行）。

## 三、未解决问题与下一阶段执行队列

- **未完成项**：\`reports/content-progress.json\` 中仍有 **39 篇万字新文** 与 **25 篇现有页面/品牌深度文万字升级**处于 \`pending\` 状态，因此 \`npm run audit:wordcount\` 当前如实返回失败退出码（\`failed=25\`）。
- **下一步**：在后续生产批次中继续按 \`content-progress.json\` 队列逐批完成剩余万字原创文章与旧文升级，直至 \`npm run audit:wordcount\` 返回退出码 0 后再提交正式生产发布。
`;

fs.writeFileSync(path.join(reportsDir, 'final-release-report.md'), report, 'utf8');
console.log('Generated new-articles.csv and final-release-report.md');
