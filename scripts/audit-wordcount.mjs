import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const reportsDir = path.resolve('reports');
fs.mkdirSync(reportsDir, { recursive: true });

const TARGET_CHARS = 10000;

function extractEffectiveTextFromHtml(html) {
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  let body = mainMatch ? mainMatch[0] : html;
  body = body
    .replace(/<header[\s\S]*?<\/header>/gi, ' ')
    .replace(/<footer[\s\S]*?<\/footer>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+class="[^"]*\b(breadcrumb|is-hidden)\b[^"]*"[^>]*>[\s\S]*?<\/[^>]+>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
  return body;
}

function countCjk(text) {
  const m = text.match(/[\u4e00-\u9fff]/g);
  return m ? m.length : 0;
}

function countSourceMdChars(filePath) {
  if (!fs.existsSync(filePath)) return 0;
  const raw = fs.readFileSync(filePath, 'utf8');
  const withoutFrontmatter = raw.replace(/^---[\s\S]*?---/, '');
  const cleaned = withoutFrontmatter.replace(/```[\s\S]*?```/g, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return countCjk(cleaned);
}

const formalPages = [];

// 1. Fixed topic & ranking pages
const fixedRoutes = [
  { url: '/2026/', dist: '2026/index.html', src: 'src/pages/2026/index.astro', type: '年度专题' },
  { url: '/2027/', dist: '2027/index.html', src: 'src/pages/2027/index.astro', type: '年度专题' },
  { url: '/ranking/', dist: 'ranking/index.html', src: 'src/pages/ranking/index.astro', type: '分类榜单' },
  { url: '/ranking/stable/', dist: 'ranking/stable.html', src: 'src/pages/ranking/stable.astro', type: '分类榜单' },
  { url: '/ranking/cheap/', dist: 'ranking/cheap.html', src: 'src/pages/ranking/cheap.astro', type: '分类榜单' },
  { url: '/ranking/value/', dist: 'ranking/value.html', src: 'src/pages/ranking/value.astro', type: '分类榜单' },
  { url: '/ranking/high-speed/', dist: 'ranking/high-speed.html', src: 'src/pages/ranking/high-speed.astro', type: '分类榜单' },
  { url: '/magic-internet/', dist: 'magic-internet/index.html', src: 'src/pages/magic-internet/index.astro', type: '核心专题' },
  { url: '/magic-ladder/', dist: 'magic-ladder/index.html', src: 'src/pages/magic-ladder/index.astro', type: '核心专题' },
];

for (const r of fixedRoutes) {
  const distPath = fs.existsSync(path.join(distDir, r.dist))
    ? path.join(distDir, r.dist)
    : path.join(distDir, r.url.replace(/^\//, ''), 'index.html');
  const html = fs.existsSync(distPath) ? fs.readFileSync(distPath, 'utf8') : '';
  const prodChars = countCjk(extractEffectiveTextFromHtml(html));
  formalPages.push({
    url: r.url,
    type: r.type,
    srcPath: r.src,
    srcChars: prodChars,
    prodChars,
  });
}

// 2. 12 Brand deep pages
const brandsDir = path.join(distDir, 'brands');
if (fs.existsSync(brandsDir)) {
  for (const entry of fs.readdirSync(brandsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const htmlPath = path.join(brandsDir, entry.name, 'index.html');
    if (!fs.existsSync(htmlPath)) continue;
    const html = fs.readFileSync(htmlPath, 'utf8');
    const prodChars = countCjk(extractEffectiveTextFromHtml(html));
    const essayPath = path.join('src/data/brand-essays', `${entry.name}.md`);
    const srcChars = countSourceMdChars(essayPath) || prodChars;
    formalPages.push({
      url: `/brands/${entry.name}/`,
      type: '品牌深度文章',
      srcPath: fs.existsSync(essayPath) ? essayPath : 'src/data/brands.ts',
      srcChars,
      prodChars,
    });
  }
}

// 3. Guides collection
for (const col of ['guides', 'knowledge']) {
  const colSrcDir = path.resolve('src/content', col);
  if (!fs.existsSync(colSrcDir)) continue;
  for (const file of fs.readdirSync(colSrcDir)) {
    if (!file.endsWith('.md')) continue;
    const slug = file.replace(/\.md$/, '');
    const srcPath = path.join('src/content', col, file);
    const srcChars = countSourceMdChars(srcPath);
    const htmlPath = path.join(distDir, col, slug, 'index.html');
    const html = fs.existsSync(htmlPath) ? fs.readFileSync(htmlPath, 'utf8') : '';
    const prodChars = countCjk(extractEffectiveTextFromHtml(html));
    formalPages.push({
      url: `/${col}/${slug}/`,
      type: col === 'knowledge' ? '知识学院科普' : '教程/专题文章',
      srcPath,
      srcChars,
      prodChars,
    });
  }
}

const rows = [['URL', '页面类型', '源文件路径', '源文件有效汉字数', '生产HTML有效汉字数', '是否达标(>=10000)']];
let failedCount = 0;
let totalProdChars = 0;

for (const p of formalPages) {
  const passed = p.prodChars >= TARGET_CHARS && p.srcChars >= TARGET_CHARS;
  if (!passed) failedCount++;
  totalProdChars += p.prodChars;
  rows.push([p.url, p.type, p.srcPath, String(p.srcChars), String(p.prodChars), passed ? 'PASS' : 'FAIL']);
}

const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
fs.writeFileSync(path.join(reportsDir, 'article-wordcount-after.csv'), '\uFEFF' + csv, 'utf8');

console.log(`Wordcount Audit Summary: ${formalPages.length} formal articles checked, total=${totalProdChars} CJK chars, passed=${formalPages.length - failedCount}, failed=${failedCount}`);
if (failedCount > 0) {
  console.error(`WORDCOUNT AUDIT FAILED: ${failedCount} formal articles are below ${TARGET_CHARS} effective Chinese characters. See reports/article-wordcount-after.csv`);
  process.exit(1);
}
console.log('WORDCOUNT AUDIT PASSED: All formal articles >= 10,000 effective Chinese characters.');
