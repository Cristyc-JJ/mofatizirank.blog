import fs from 'node:fs';
import path from 'node:path';

const key = 'cfe19edf77e34b0e93930093a3d4ad49';
const host = 'mofatizirank.blog';
const keyLocation = `https://${host}/${key}.txt`;

const changedUrlsFile = path.resolve('reports/indexnow-changed-urls.json');
if (!fs.existsSync(changedUrlsFile)) {
  console.log('No reports/indexnow-changed-urls.json found. Create a JSON array of changed URLs after production launch authorization.');
  process.exit(0);
}

const urlList = JSON.parse(fs.readFileSync(changedUrlsFile, 'utf8'));
if (!Array.isArray(urlList) || urlList.length === 0) {
  console.log('No changed URLs to submit to IndexNow.');
  process.exit(0);
}

if (process.argv.includes('--submit')) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });
  const text = await res.text();
  const log = { timestamp: new Date().toISOString(), status: res.status, count: urlList.length, response: text };
  fs.writeFileSync(path.resolve('reports/indexnow-last-submit.json'), JSON.stringify(log, null, 2));
  console.log('IndexNow submitted:', log);
} else {
  console.log(`IndexNow dry-run ready: ${urlList.length} changed URLs prepared. Pass --submit only after production deployment & authorization.`);
}
