/* A script that throws leaves a screen that looks right and does nothing (audit round 3, R67).
 *   node design/kit/tools/errors.mjs [design/file.html ...]   no argument opens every coloured screen
 * Opens each page on a phone and on a desktop, presses every control that stays on the page, and lists
 * what the page threw. A page that behaves by its address is opened by every address a screen links to
 * (check-in-setup.html?draft=money): the fault of R67 was only there. Links are not followed. Exit 1 on an error. */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, open, pool, load, screens } from './_lib.mjs';
const asked = process.argv.slice(2), addr = new Set(['design/check-in-setup.html?ended', 'design/help.html?q=owner', 'design/team-roster.html?resent=dev']);
for (const f of screens()) for (const [, h] of fs.readFileSync(path.join(ROOT, f), 'utf8').matchAll(/href="([\w-]+\.html\?[^"#]+)/g)) addr.add('design/' + h.replace(/&amp;/g, '&'));
const files = [...(asked.length ? asked : screens()), ...[...addr].filter(a => !asked.length || asked.includes(a.split('?')[0]))];
const b = await open(), jobs = files.flatMap(f => [360, 1280].map(w => ({ f, w })));
let pressed = 0;
const res = await pool(b, jobs, async (page, { f, w }) => {
  const seen = [], on = e => seen.push(e.message);
  page.on('pageerror', on);
  await load(page, b.url(f), w);
  const mine = await page.evaluate(() => {
    document.addEventListener('click', e => { if (e.target.closest('a[href]')) e.preventDefault(); }, true);
    document.addEventListener('submit', e => e.preventDefault(), true);
    const list = [...document.querySelectorAll('.wf-screen :is(button, summary, input[type=checkbox], input[type=radio])')]
      .filter(x => !x.disabled && x.type !== 'submit' && x.getClientRects().length);
    list.forEach(x => x.click());
    document.querySelectorAll('.wf-screen :is(input, select, textarea)').forEach(x => {
      for (const t of ['input', 'change']) x.dispatchEvent(new Event(t, { bubbles: true }));
    });
    return list.length;
  }).catch(e => { seen.push(`left the page: ${e.message.split('\n')[0]}`); return 0; });
  pressed += mine;   /* after the await: three tabs count at once */
  await page.waitForTimeout(50);
  page.off('pageerror', on);
  return seen.map(m => `${f} ${w}: ${m}`);
}, { reducedMotion: 'reduce' }, 3);
const bad = res.flat();
bad.forEach(m => console.log(m));
console.log(`${files.length} addresses, ${jobs.length} loads, ${pressed} controls pressed, ${bad.length} errors`);
await b.close();
process.exit(bad.length ? 1 : 0);
