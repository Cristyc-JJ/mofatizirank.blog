import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const errors = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

function readDist(relPath) {
  const full = path.join(distDir, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Missing file: ${relPath}`);
    return '';
  }
  return fs.readFileSync(full, 'utf8');
}

const indexHtml = readDist('index.html');
assert(
  indexHtml.includes('2026梯子推荐 · 2027梯子推荐') && indexHtml.includes('魔法上网与魔法梯子推荐榜'),
  'Homepage V2.0 H1 mismatch'
);
assert(indexHtml.includes('class="v2-sidebar"'), 'Homepage right sidebar missing');
assert(indexHtml.includes('class="featured-showcase"'), 'Homepage featured EdgeNova showcase missing');
assert(indexHtml.includes('id="brand-carousel-track"'), 'Homepage horizontal brand carousel missing');
const longRowMatches = indexHtml.match(/class="long-rank-row/g) || [];
assert(longRowMatches.length === 12, `Expected 12 long-rank rows on homepage, found ${longRowMatches.length}`);
assert(indexHtml.includes('<link rel="canonical" href="https://mofatizirank.blog/">'), 'Homepage canonical missing');
assert(indexHtml.includes('"@type":"ItemList"') || indexHtml.includes('"@type": "ItemList"'), 'Homepage ItemList JSON-LD missing');

const expectedBrands = [
  {
    name: '边缘节点',
    slug: 'bianyuan-jiedian',
    url: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    urls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
  },
  { name: '极连云', slug: 'jilianyun', url: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5' },
  { name: '光年梯', slug: 'guangnianti', url: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz' },
  { name: '速界', slug: 'sujie', url: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY' },
  { name: '快狸', slug: 'kuaili', url: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU' },
  { name: '可信云', slug: 'kexinyun', url: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx' },
  { name: '云界线', slug: 'yunjiexian', url: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT' },
  { name: '大佬云', slug: 'dalaoyun', url: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf' },
  { name: '环球梯', slug: 'huanqiuti', url: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF' },
  { name: '闪电鼠', slug: 'shandianshu', url: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9' },
  { name: '榴莲云', slug: 'liulianyun', url: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v' },
  { name: '神行加速', slug: 'shenxingjiasu', url: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO' },
];

for (const b of expectedBrands) {
  assert(indexHtml.includes(b.name), `Homepage missing brand: ${b.name}`);
  assert(indexHtml.includes(b.url), `Homepage missing exact URL for ${b.name}: ${b.url}`);
  if (b.urls) {
    for (const u of b.urls) {
      assert(indexHtml.includes(u), `Homepage missing random URL for ${b.name}: ${u}`);
    }
  }
  assert(fs.existsSync(path.join(distDir, 'images/brands', `${b.slug}.webp`)), `Missing local logo: ${b.slug}.webp`);
  assert(fs.existsSync(path.join(distDir, 'brands', b.slug, 'index.html')), `Missing brand page: /brands/${b.slug}/`);
}

const featuredMatches = indexHtml.match(/class="featured-pill"/g) || [];
assert(featuredMatches.length >= 1 && featuredMatches.length <= 4, `Expected featured-pill only for EdgeNova across V2.0 zones, found ${featuredMatches.length}`);

const requiredFiles = [
  'robots.txt',
  'sitemap.xml',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'rss.xml',
  '404.html',
  'pagefind/pagefind.js',
  '2027/index.html',
  '2026/index.html',
  'ranking/index.html',
  'ranking/stable/index.html',
  'ranking/cheap/index.html',
  'ranking/value/index.html',
  'ranking/high-speed/index.html',
  'magic-internet/index.html',
  'magic-ladder/index.html',
  'brands/index.html',
  'compare/index.html',
  'guides/index.html',
  'faq/index.html',
  'search/index.html',
  'sitemap/index.html',
  'about/index.html',
  'privacy/index.html',
  'terms/index.html',
  'disclaimer/index.html',
  'corrections/index.html',
  'changelog/index.html',
];

for (const f of requiredFiles) {
  assert(fs.existsSync(path.join(distDir, f)), `Missing required output: ${f}`);
}

// Walk HTML files to check for forbidden AggregateRating and broken internal links
function walkHtml(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walkHtml(full));
    else if (entry.name.endsWith('.html')) results.push(full);
  }
  return results;
}

const htmlFiles = walkHtml(distDir);
for (const file of htmlFiles) {
  const content = fs.readFileSync(file, 'utf8');
  assert(
    !content.includes('"@type":"AggregateRating"') && !content.includes('"@type": "AggregateRating"'),
    `Forbidden AggregateRating schema found in ${path.relative(distDir, file)}`
  );

  const hrefMatches = [...content.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const href of hrefMatches) {
    if (href.startsWith('/_astro/') || href.startsWith('/pagefind/') || href === '/favicon.svg' || href === '/rss.xml' || href === '/sitemap-index.xml') continue;
    const clean = href.replace(/^\//, '');
    const candidate1 = path.join(distDir, clean);
    const candidate2 = path.join(distDir, clean, 'index.html');
    if (!fs.existsSync(candidate1) && !fs.existsSync(candidate2)) {
      errors.push(`Broken internal link ${href} in ${path.relative(distDir, file)}`);
    }
  }
}

if (errors.length > 0) {
  console.error('AUDIT FAILED with', errors.length, 'errors:');
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`AUDIT PASSED: ${htmlFiles.length} HTML pages, 12 brands, 12 logos, 12 affiliate URLs, SEO & internal links verified.`);
