/* Width sweep: every coloured screen from 320 to 1600. Fails on a horizontal overflow, and on a
 * screen that shows both navigation carriers, or neither while it has them (stage 10).
 *   node design/kit/tools/sweep.mjs */
import { open, load, pool, screens } from './_lib.mjs';
const W = new Set([719, 721]);
for (let w = 320; w <= 1600; w += 40) W.add(w);
for (let w = 440; w <= 600; w += 10) W.add(w);
for (let w = 640; w <= 800; w += 10) W.add(w);
const widths = [...W].sort((x, y) => x - y), b = await open();
let frames = 0, bad = 0;
await pool(b, screens(), async (page, p) => {
  await load(page, b.url(p), 320);
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 900 });
    const r = await page.evaluate(() => {
      const d = document.documentElement, vis = s => [...document.querySelectorAll(s)].filter(e => e.children.length && getComputedStyle(e).display !== 'none').length;
      return { cw: d.clientWidth, sw: d.scrollWidth, has: !!document.querySelector('.wf-tabbar'), nav: vis('.wf-tabs') + vis('.wf-tabbar') };
    });
    frames++;
    if (r.cw !== w) { bad++; console.log(`${p} ${w}: clientWidth ${r.cw}`); }
    if (r.sw > r.cw) { bad++; console.log(`${p} ${w}: overflow ${r.sw - r.cw}px`); }
    if (r.has && r.nav !== 1) { bad++; console.log(`${p} ${w}: ${r.nav} navigation carriers`); }
  }
}, {}, 9);
await b.close();
console.log(`${frames} frames, ${widths.length} widths, ${bad} defects`);
process.exit(bad ? 1 : 0);
