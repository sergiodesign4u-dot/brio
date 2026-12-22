/* Motion census from the output, not from the source: every element and pseudo-element whose computed
 * transition or animation lasts longer than 1ms, on the screens and the stand, at 360 and 1280,
 * with and without prefers-reduced-motion (stage 11).
 * Exits 1 on a defect: anything over 1ms or a smooth scroll under reduce, `transition: all`, a property
 * that moves layout, a permanent will-change. The roadmap rail is not the product and is not judged.
 *   node design/kit/tools/motion.mjs [out.json] */
import fs from 'node:fs';
import { open, load, pool, screens, kitPages } from './_lib.mjs';
const b = await open(), rows = []; let seen = 0, interactive = 0; const scroll = {};
for (const reducedMotion of ['no-preference', 'reduce']) {
  const jobs = [...screens(), ...kitPages()].flatMap(p => [360, 1280].map(w => [p, w]));
  await pool(b, jobs, async (page, [p, w]) => {
    await load(page, b.url(p), w);
    const r = await page.evaluate(() => {
      const ms = s => Math.max(...s.split(',').map(x => parseFloat(x) * (x.trim().endsWith('ms') ? 1 : 1000)));
      const all = [...document.querySelectorAll('body, body *')], out = [];
      for (const e of all) for (const ps of ['', '::before', '::after']) {
        const c = getComputedStyle(e, ps || null);
        if (ps && c.content === 'none') continue;
        const t = ms(c.transitionDuration), a = c.animationName === 'none' ? 0 : ms(c.animationDuration);
        if (t > 1 || a > 1 || c.willChange !== 'auto') out.push({ el: e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().replace(/\s+/g, '.') : '') + ps,
          prop: c.transitionProperty, will: c.willChange, dur: c.transitionDuration, ease: c.transitionTimingFunction, anim: c.animationName, adur: c.animationDuration, loops: c.animationIterationCount });
      }
      return { out, n: all.length, i: document.querySelectorAll('a[href], button, input, select, textarea, summary').length, sb: getComputedStyle(document.documentElement).scrollBehavior };
    });
    seen += r.n; interactive += r.i;
    const s = `${reducedMotion} ${r.sb}`; scroll[s] = (scroll[s] || 0) + 1;
    r.out.forEach(o => rows.push({ mode: reducedMotion, page: p, w, ...o }));
  }, { reducedMotion });
}
await b.close();
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(rows, null, 1));
const g = {};
for (const r of rows) { const corpus = /\.nav-/.test(r.el) ? 'roadmap rail' : r.page.startsWith('design/kit/') ? 'stand' : 'screens';
  const k = `${r.mode} | ${corpus} | ${r.w} | ${corpus === 'roadmap rail' ? 'all rows' : r.el} | ${r.anim === 'none' ? `${r.prop} ${r.dur} ${r.ease}` : `${r.anim} ${r.adur} x${r.loops}`}`; (g[k] ||= []).push(r.page); }
console.log(`${seen} elements read, ${interactive} interactive, ${rows.length} moving`);
Object.entries(g).sort().forEach(([k, v]) => console.log(`${v.length}x  ${k}  on ${new Set(v).size} pages: ${[...new Set(v)].slice(0, 6).map(x => x.replace('design/', '')).join(', ')}`));
console.log('scroll-behavior on html:', scroll);
const bad = rows.filter(r => !/\.nav-/.test(r.el)).flatMap(r => {
  const over = s => s.split(',').some(x => parseFloat(x) * (x.trim().endsWith('ms') ? 1 : 1000) > 1), why = [];
  if (r.mode === 'reduce' && (over(r.dur) || (r.anim !== 'none' && over(r.adur)))) why.push('moves under reduce');
  if (over(r.dur) && /(^|, )(all|width|height|top|left|right|bottom|margin|padding|inset|font|gap|flex|grid)/.test(r.prop)) why.push(`expensive: ${r.prop}`);
  if (r.will !== 'auto') why.push('permanent will-change');
  return why.map(y => `${y}  ${r.page} ${r.w} ${r.el}`);
});
if (scroll['reduce smooth']) bad.push(`smooth scroll under reduce on ${scroll['reduce smooth']} pages`);
console.log(bad.length ? 'DEFECTS\n' + [...new Set(bad)].join('\n') : '0 defects');
process.exitCode = bad.length ? 1 : 0;
