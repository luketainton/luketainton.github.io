import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';

const root = resolve(process.argv[2] ?? '_site');
const index = resolve(root, 'index.html');
assert.ok(existsSync(index), 'Built site is missing index.html');

const html = readFileSync(index, 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(ids.length, new Set(ids).size, 'Duplicate section IDs');

for (const [, url] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
  if (/^(?:https?:|mailto:|data:)/i.test(url)) continue;

  const [path, fragment] = url.split('#', 2);
  if (fragment && !path) {
    assert.ok(ids.includes(fragment), `Missing section target: #${fragment}`);
    continue;
  }

  const file = resolve(root, decodeURIComponent(path.replace(/^\//, '').split('?')[0]));
  assert.ok(file.startsWith(root + sep), `Link escapes site root: ${url}`);
  assert.ok(existsSync(file), `Missing published file: ${url}`);
}

for (const file of ['CNAME', '.well-known/webfinger', 'css/portfolio.css', 'js/portfolio.js']) {
  assert.ok(existsSync(resolve(root, file)), `Missing required file: ${file}`);
}

for (const unused of ['css/style.css', 'js/main.js', 'fonts']) {
  assert.ok(!existsSync(resolve(root, unused)), `Unused template asset published: ${unused}`);
}

console.log('Published site files and local links are valid');
