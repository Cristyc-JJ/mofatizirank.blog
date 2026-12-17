import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const reportsDir = path.resolve('reports');
fs.mkdirSync(reportsDir, { recursive: true });

function countCjk(text) {
  const cleaned = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  const matches = cleaned.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

const rows = [
  ['URL', '页面类型', '标题', '文件路径', '有效正文汉字数', '索引状态'],
];

function walk(dir) {
  let res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) res = res.concat(walk(full));
    else if (e.name.endsWith('.html')) res.push(full);
  }
  return res;
}

for (const file of walk(distDir)) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel.startsWith('pagefind/')) continue;
  const html = fs.readFileSync(file, 'utf8');
  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const title = (titleMatch ? titleMatch[1] : '').replace(/,/g, '，');
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  const chars = countCjk(mainMatch ? mainMatch[0] : html);
  const noindex = html.includes('name="robots" content="noindex');
  const url = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');
  let type = '功能/规范页';
  if (url === '/') type = '首页榜单';
  else if (url === '/2026/' || url === '/2027/') type = '年度专题';
  else if (url.startsWith('/ranking/')) type = '分类榜单';
  else if (url.startsWith('/brands/') && url !== '/brands/') type = '品牌深度档案';
  else if (url.startsWith('/guides/') && url !== '/guides/') type = '教程/科普文章';
  else if (url === '/magic-internet/' || url === '/magic-ladder/') type = '核心专题';
  else if (url === '/faq/') type = 'FAQ中心';

  rows.push([url, type, title, `dist/${rel}`, String(chars), noindex ? 'noindex' : 'index']);
}

const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
fs.writeFileSync(path.join(reportsDir, 'content-inventory-before.csv'), '\uFEFF' + csv, 'utf8');
console.log(`Baseline scanned: ${rows.length - 1} pages saved to reports/content-inventory-before.csv`);
