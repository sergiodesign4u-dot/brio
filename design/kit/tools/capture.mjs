/* Computed style of every coloured screen, at 360 and 1280, in both themes (D-26).
 * Run before and after a change to the system, then compare with diff.mjs.
 *   node design/kit/tools/capture.mjs <out.json> */
import fs from 'node:fs';
import { open, load, pool, screens } from './_lib.mjs';
const out = process.argv[2];
if (!out) { console.error('usage: capture.mjs <out.json>'); process.exit(2); }
const PROPS = ['display', 'font-size', 'font-weight', 'line-height', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'margin-top', 'margin-bottom', 'grid-template-columns', 'max-width', 'width', 'height', 'gap', 'color', 'background-color',
  'border-top-color', 'border-top-width', 'border-bottom-color', 'border-bottom-width', 'border-radius', 'box-shadow', 'opacity', 'transform'];
const b = await open(), data = { props: ['x', 'y', 'w', 'h', ...PROPS], pages: {} };
const jobs = screens().flatMap(p => [360, 1280].flatMap(w => ['light', 'dark'].map(theme => [p, w, theme])));
const res = await pool(b, jobs, async (page, [p, w, theme]) => {
  await load(page, b.url(p), w, theme);
  return page.evaluate(props => {
    const root = document.querySelector('.wf-screen');
    if (!root) return [];
    const r1 = v => Math.round(v * 10) / 10;
    return [root, ...root.querySelectorAll('*')].map(e => {
      const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
      const cls = typeof e.className === 'string' && e.className ? '.' + e.className : '';
      return [e.tagName + cls, r1(r.x), r1(r.y), r1(r.width), r1(r.height), ...props.map(k => cs.getPropertyValue(k))];
    });
  }, PROPS);
}, { reducedMotion: 'reduce' });
jobs.forEach((j, i) => { data.pages[j.join('|')] = res[i]; });
await b.close();
const empty = Object.entries(data.pages).filter(([, r]) => !r.length).map(([k]) => k);
if (empty.length) { console.error('no .wf-screen on:', empty.join(', ')); process.exit(1); }
fs.writeFileSync(out, JSON.stringify(data));
console.log(`${Object.keys(data.pages).length} captures, ${Object.values(data.pages).reduce((n, r) => n + r.length, 0)} elements`);
