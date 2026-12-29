/* Shared by capture, sweep and motion: a static server on the repository and a headless browser.
 * Needs a global Playwright (npm i -g playwright). Nothing here is loaded by a page. */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };

/* The coloured screens are read from the folder, so a new screen is measured without editing a list. */
export const screens = () => fs.readdirSync(path.join(ROOT, 'design'))
  .filter(f => f.endsWith('.html') && f !== 'overview.html').sort().map(f => 'design/' + f);
export const kitPages = () => fs.readdirSync(path.join(ROOT, 'design/kit'))
  .filter(f => f.endsWith('.html')).sort().map(f => 'design/kit/' + f);

export async function open() {
  const server = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(r);
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const require = createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'));
  /* The skies are WebGL. On the graphics chip a page takes no processor; drawn by software, 114 of them overload the computer and time out. */
  const { chromium } = require('playwright'), gpu = process.platform === 'darwin' ? ['--use-angle=metal', '--ignore-gpu-blocklist'] : [];
  const browser = await chromium.launch({ channel: 'chrome', args: gpu }).catch(() => chromium.launch());
  return { browser, url: p => `http://127.0.0.1:${server.address().port}/${p}`,
    close: async () => { await browser.close(); server.close(); } };
}

/* The web fonts are fetched once per run and served from memory: hundreds of page loads must neither
 * wait for the network nor fall back to another face, which would move the geometry. */
const fonts = new Map();
async function cacheFonts(page) {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, async route => {
    const u = route.request().url();
    if (!fonts.has(u)) fonts.set(u, route.fetch({ timeout: 15000 }).then(async r => {
      if (!r.ok()) throw new Error(`font ${r.status()} ${u}`);
      return { status: r.status(), headers: r.headers(), body: await r.body() };
    }));
    try { await route.fulfill(await fonts.get(u)); }
    catch (e) { fonts.delete(u); await route.abort(); throw e; }
  });
}

/* Run jobs over a few browser tabs at once. Results keep the order of the jobs, so two runs compare. */
export async function pool(b, jobs, fn, ctx = {}, size = 5) {
  const res = new Array(jobs.length); let next = 0;
  await Promise.all(Array.from({ length: Math.min(size, jobs.length) }, async () => {
    const page = await b.browser.newPage(ctx);
    await cacheFonts(page);
    while (next < jobs.length) { const i = next++; res[i] = await fn(page, jobs[i]); }
    await page.close();
  }));
  return res;
}

/* Load a page at a width that is measured, not assumed. */
export async function load(page, url, width, theme = 'light') {
  await page.setViewportSize({ width, height: 900 });
  /* the prototype carries a state from page to page (D-55); a check reads every page as a first visit */
  await page.evaluate(() => { try { sessionStorage.clear(); } catch (e) {} });
  const res = await page.goto(url, { waitUntil: 'load' });
  if (!res.ok()) throw new Error(`${res.status()} ${url}`);
  const cw = await page.evaluate(async t => {
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    await document.fonts.ready;
    // the theme swap runs the transitions and an open disclosure fades in: read the page only after they have ended
    await Promise.all(document.getAnimations().filter(x => x.effect.getComputedTiming().endTime !== Infinity).map(x => x.finished.catch(() => {})));
    return document.documentElement.clientWidth;
  }, theme);
  if (cw !== width) throw new Error(`clientWidth ${cw}, wanted ${width}: ${url}`);
}
