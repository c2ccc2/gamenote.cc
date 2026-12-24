const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');

const root = path.resolve(__dirname, '..');
// Store the key in one source file, then publish it as <key>.txt at the site root
// because Bing fetches the key from the domain root.
const keySource = path.join(root, 'indexnow.key');
const key = fs.existsSync(keySource) ? fs.readFileSync(keySource, 'utf8').trim() : '';
const host = 'gamenote.cc';

if (!key) {
  console.log('IndexNow: no key file at indexnow.key, skipping.');
  process.exit(0);
}
if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
  console.error('IndexNow: the key must be 8-128 letters, digits or dashes.');
  process.exit(1);
}

// Keep the published copy in sync with the source key.
const publishedKey = path.join(root, `${key}.txt`);
if (!fs.existsSync(publishedKey) || fs.readFileSync(publishedKey, 'utf8').trim() !== key) {
  fs.writeFileSync(publishedKey, key + '\n');
  console.log(`IndexNow: wrote ${path.basename(publishedKey)}`);
}

const urls = process.argv.slice(2);
if (!urls.length) {
  console.log('IndexNow: pass the URLs that changed, e.g. node scripts/indexnow.cjs https://gamenote.cc/games/...');
  process.exit(0);
}

const body = JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls });
const request = https.request(
  {
    hostname: 'api.indexnow.org',
    path: '/indexnow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body)
    }
  },
  response => {
    let text = '';
    response.on('data', chunk => { text += chunk; });
    response.on('end', () => {
      console.log(`IndexNow ${response.statusCode}: ${text || '(no body)'}`);
      // 200/202 mean the notice was received, not that the URL is indexed.
      if (response.statusCode !== 200 && response.statusCode !== 202) process.exitCode = 1;
    });
  }
);
request.on('error', error => {
  console.error('IndexNow request failed:', error.message);
  process.exitCode = 1;
});
request.write(body);
request.end();
