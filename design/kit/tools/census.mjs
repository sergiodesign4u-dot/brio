/* The control census (stages 08 and 12): every form a control has, and every class and rule nobody uses.
 *   node design/kit/tools/census.mjs [out.json]
 * Every coloured screen at 360 and 1280, light. A class counts as used if a coloured screen carries it. */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, open, screens, load, pool } from './_lib.mjs';
const b = await open(), jobs = screens().flatMap(s => [360, 1280].map(w => [s, w]));
const rows = await pool(b, jobs, async (page, [s, w]) => {
  await load(page, b.url(s), w);
  return page.evaluate(([s, w]) => {
    const own = e => !e.closest('#sidebar, #dz-strip');
    const all = [...document.querySelectorAll('body *:not(script)')].filter(own), used = new Set(all.flatMap(e => [...e.classList]));
    const known = new Set(), dead = [], walk = (rules, from) => { for (const r of rules) {
      if (r.styleSheet) walk(r.styleSheet.cssRules, r.href);
      else if (r.selectorText) { for (const m of r.selectorText.matchAll(/\.([a-zA-Z][\w-]*)/g)) known.add(m[1] + '|' + from);
        for (const one of r.selectorText.split(/,(?![^(]*\))/)) { const q = one.replace(/::?(before|after|placeholder|hover|active|focus-visible|focus-within|focus|disabled|checked|marker|-webkit-[\w-]+)(?![\w-])/g, '').trim() || '*';
          let hit = true; try { hit = !!document.querySelector(q); } catch { /* a selector the query cannot read counts as used */ } if (!hit) dead.push(from + '|' + one.trim()); } }
      else if (r.cssRules) walk(r.cssRules, from); } };
    for (const sh of document.styleSheets) if ((sh.href || '').includes('/system/')) walk(sh.cssRules, sh.href);
    const forms = all.filter(e => e.matches('a, button, summary, select, textarea, input, [role=switch]') && e.getClientRects().length).map(e => { const c = getComputedStyle(e);
      const base = [...e.classList].find(k => k.startsWith('wf-') || k.startsWith('fb-')), place = base ? '' : ' in .' + (e.closest('[class]:not(a):not(button)')?.classList[0] || 'none');
      return { family: e.tagName.toLowerCase() + (base ? '.' + base : (e.type && e.tagName === 'INPUT' ? '[' + e.type + ']' : '') + place), mods: [...e.classList].filter(k => k !== base).sort().join('.') + (e.matches(':disabled') ? ' disabled' : '') + (e.getAttribute('aria-current') ? ' current' : ''),
        form: [c.fontSize, c.fontWeight, c.paddingTop + '/' + c.paddingRight + '/' + c.paddingBottom + '/' + c.paddingLeft, c.borderTopLeftRadius, c.borderTopWidth + ' ' + (c.borderTopWidth === '0px' ? '' : c.borderTopColor), c.backgroundColor, c.color, c.textDecorationLine].join(' | '),
        text: (e.textContent || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 40) }; });
    return { s, w, used: [...used], known: [...known], dead, forms, wide: document.documentElement.clientWidth };
  }, [s, w]);
});
await b.close();
const short = x => x.replace(/https?:\/\/[^/]+\/design\/system\//, ''), used = new Set(rows.flatMap(r => r.used));
const known = new Map(); rows[0].known.forEach(k => { const [c, f] = k.split('|'); known.set(c, (known.get(c) || new Set()).add(short(f))); });
const deadIn = new Map(); rows.forEach(r => new Set(r.dead).forEach(d => deadIn.set(d, (deadIn.get(d) || 0) + 1)));
const out = { screens: screens().length, controls: rows.map(r => r.forms.length).reduce((a, c) => a + c, 0), wrongWidth: rows.filter(r => r.wide !== r.w).map(r => r.s),
  deadClasses: [...known].filter(([c]) => !used.has(c)).map(([c, f]) => [c, [...f].join(' ')]), deadRules: [...deadIn].filter(([, n]) => n === rows.length).map(([d]) => short(d)), families: {}, on: {} };
for (const r of rows) for (const f of r.forms) { const F = out.families[f.family] ??= { n: 0, screens: new Set(), forms: {} }; F.n++; F.screens.add(r.s);
  const k = f.mods + ' :: ' + r.w + ' :: ' + f.form; (F.forms[k] ??= { n: 0, at: r.s, text: f.text }).n++; }
for (const F of Object.values(out.families)) F.screens = F.screens.size;
for (const r of rows) for (const c of r.used) (out.on[c] ??= new Set()).add(path.basename(r.s, '.html'));
for (const c in out.on) out.on[c] = [...out.on[c]].sort();
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(`${out.screens} screens x2 widths, ${out.controls} controls, ${Object.keys(out.families).length} families, ${out.deadClasses.length} classes and ${out.deadRules.length} rules nobody uses, wrong width ${out.wrongWidth.length}`);
