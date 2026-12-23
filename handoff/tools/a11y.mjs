/* Accessibility, measured in the browser on every coloured screen. It backs the rows of handoff/docs/a11y.md.
 *   node handoff/tools/a11y.mjs contrast|focus|zoom|structure [design/file.html ...] [out.json]      no file reads every screen; exit 1 on a finding
 * contrast  ink against its ground (4.5, large ink 3), icons and field borders (3), both themes, WCAG formula
 * focus     Tab through the page: every control is reached, shows a ring of 3 to 1, is not hidden by the tab bar
 * zoom      200% browser zoom of a 1280 window, 320 wide, 200% text at 360, text spacing of WCAG 1.4.12
 * structure language, title, h1, headings, landmarks, names, alt, ids, target size (24, and the 44 of the project)
 * The strip and the rail of the prototype are taken out first: they are not the product. */
import fs from 'node:fs';
import { open, screens, load, pool } from '../../design/kit/tools/_lib.mjs';
const [mode, ...rest] = process.argv.slice(2), only = rest.filter(x => x.endsWith('.html')), out = rest.find(x => x.endsWith('.json')), b = await open();
if (!['contrast', 'focus', 'zoom', 'structure'].includes(mode)) { console.error('usage: a11y.mjs contrast|focus|zoom|structure [out.json]'); process.exit(2); }
const lib = () => {
  document.querySelector('#ds-panel')?.remove();
  document.documentElement.style.scrollBehavior = 'auto'; // the smooth scroll would be read half way
  const n = s => { const v = (s.match(/-?[\d.]+(e-?\d+)?/g) || []).map(Number); if (/^color\(/.test(s)) return [v[0] * 255, v[1] * 255, v[2] * 255, v[3] ?? 1]; return [v[0] || 0, v[1] || 0, v[2] || 0, v[3] ?? 1]; };
  const over = (a, c) => { const k = a[3] + c[3] * (1 - a[3]); return k ? [0, 1, 2].map(i => (a[i] * a[3] + c[i] * c[3] * (1 - a[3])) / k).concat(k) : [0, 0, 0, 0]; };
  const lum = c => { const f = c.slice(0, 3).map(x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  /* A sky is a picture, so its ground is read from its colours: the upper half against the top and the
   * horizon, the lower half against the near ridge. Text over the picture itself is measured from pixels. */
  const hex = v => { v = v.trim().slice(1); return [0, 2, 4].map(i => parseInt(v.substr(i, 2), 16)).concat(1); };
  const ground = (e, ink) => { let c = [0, 0, 0, 0]; const r = e.getBoundingClientRect(), fog = e.closest('.wf-ridge .open'); for (; e; e = e.parentElement) { const s = getComputedStyle(e);
    const st = e.matches('.wf-stage') ? e : e.matches('.wf-appbar') && e.parentElement.querySelector(':scope > main > .wf-stage');
    if (st) { const b = st.getBoundingClientRect(), q = getComputedStyle(st), low = (r.top + r.height / 2 - b.top) / b.height > .6; return over(c, hex(q.getPropertyValue(fog ? '--sky-haze' : low ? '--sky-near' : '--sky-hor'))); } if (s.backgroundImage !== 'none' && !/url\(/.test(s.backgroundImage)) c.grad = true; c = over(c, n(s.backgroundColor)); if (c[3] > .999) break; } return over(c, [255, 255, 255, 1]); };
  const ratio = (f, g) => { const x = lum(over(f, g)), y = lum(g); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const dim = e => { let o = 1; for (; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
  const name = e => e.tagName.toLowerCase() + (e.classList[0] ? '.' + [...e.classList].join('.') : '');
  const seen = e => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.getClientRects().length > 0;
  /* a character kept in the markup under a drawn mark: the element is masked, so it is judged as an icon */
  const mask = c => (c.maskImage || c.webkitMaskImage || 'none') !== 'none', under = e => mask(getComputedStyle(e));
  Object.assign(window, { A: { mask, under, n, over, ground, ratio, dim, name, seen } });
};
const found = [], stat = {}, add = (k, v = 1) => (stat[k] = (stat[k] || 0) + v), low = (k, v) => (stat[k] = Math.min(stat[k] ?? 99, v));
const S = only.length ? only : screens(), prep = async (p, s, w, t = 'light') => { await load(p, b.url(s), w, t); await p.evaluate(lib); };

if (mode === 'contrast') {
  const r = await pool(b, S.flatMap((s, i) => [[s, i % 2 ? 360 : 1280, 'light'], [s, i % 2 ? 1280 : 360, 'dark']]), async (p, [s, w, t]) => { await prep(p, s, w, t); return [s, w, t, await p.evaluate(() => {
    const { n, ground, ratio, dim, name, seen } = A, o = [], walk = document.createTreeWalker(document.body, 4);
    const off = e => e.closest(':disabled, [aria-disabled=true], .wf-sr, .wf-skip, script, option') || e.closest('label')?.querySelector(':disabled');
    for (let t; (t = walk.nextNode());) { const e = t.parentElement; if (!t.data.trim() || off(e) || !seen(e)) continue; const c = getComputedStyle(e), f = n(c.color); if (!f[3] || A.under(e)) continue; f[3] *= dim(e);
      const px = parseFloat(c.fontSize), big = px >= 24 || px >= 18.66 && +c.fontWeight >= 700; o.push(['ink', name(e), ratio(f, ground(e)), big ? 3 : 4.5, t.data.trim().slice(0, 30)]); }
    for (const e of document.querySelectorAll('input, textarea, select')) { if (e.disabled || !seen(e) || /radio|checkbox|hidden/.test(e.type)) continue; const c = getComputedStyle(e), g = ground(e);
      o.push(['ink', name(e) + ' value', ratio(n(c.color), g), 4.5, '']); if (e.placeholder) o.push(['ink', name(e) + '::placeholder', ratio(n(getComputedStyle(e, '::placeholder').color), g), 4.5, e.placeholder]);
      o.push(['line', name(e) + ' border', ratio(n(c.borderTopColor), ground(e.parentElement)), 3, '']); }
    for (const e of document.querySelectorAll('body *')) for (const q of ['', '::before', '::after']) { const c = getComputedStyle(e, q || null); if (q && c.content === 'none' || !A.mask(c) || !seen(e) || off(e)) continue; const f = n(c.backgroundColor); f[3] *= dim(e); o.push(['icon', name(e) + q, ratio(f, ground(q ? e : e.parentElement)), 3, '']); }
    return o; })]; });
  for (const [s, w, t, o] of r) for (const [k, e, v, min, x] of o) { add(k + ' pairs'); low(`lowest ${k} of ${min}, ${t}`, +v.toFixed(2)); if (v < min) found.push(`${k} ${e} ${v.toFixed(2)} < ${min} ${t} | ${s.slice(7)} ${w} ${x}`); }
}
if (mode === 'focus') {
  const r = await pool(b, S.flatMap((s, i) => [[s, i % 2 ? 360 : 1280, 'light'], [s, i % 2 ? 1280 : 360, 'dark']]), async (p, [s, w, t]) => { await prep(p, s, w, t);
    const all = await p.evaluate(() => { const g = {}; let k = 0; for (const e of document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]')) { if (e.disabled || e.tabIndex < 0 || e.closest('[inert]') || !e.checkVisibility({ visibilityProperty: true })) continue; if (e.type === 'radio') { const h = 'r' + e.name; if (g[h]) continue; g[h] = 1; } k++; } document.body.tabIndex = -1; document.body.focus(); document.body.removeAttribute('tabindex'); return k; });
    const o = []; for (let i = 0; i < all + 3; i++) { await p.keyboard.press('Tab'); const x = await p.evaluate(() => { const e = document.activeElement; if (!e || e === document.body) return null; if (e.dataset.seen) return 'again'; e.dataset.seen = 1;
      const { n, ground, ratio, name } = A; let ring = null, h = e; for (let i = 0; i < 3 && h; i++, h = h.parentElement) { const c = getComputedStyle(h); if (c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > (ring?.[0] || 0)) ring = [parseFloat(c.outlineWidth), ratio(n(c.outlineColor), ground(parseFloat(c.outlineOffset) >= 0 ? h.parentElement : h))]; }
      const q = e.getBoundingClientRect(), at = document.elementFromPoint(q.left + q.width / 2, Math.min(innerHeight - 1, q.top + q.height / 2)), hid = q.width > 1 && !(at && (at === e || e.contains(at) || at.contains(e) || [...(e.labels || [])].some(l => l.contains(at)))) ? at && name(at) : null;
      return { e: name(e) + (e.type && e.tagName === 'INPUT' ? '[' + e.type + ']' : ''), ring, hid, dlg: !!e.closest('.wf-overlay'), over: !!document.querySelector('.wf-overlay:not([inert])'), y: Math.round(q.top + scrollY) }; }); if (!x || x === 'again') break; o.push(x); }
    return [s, w, t, all, o]; });
  const kinds = {}; for (const [s, w, t, all, o] of r) { add('stops', o.length); if (o.length !== all) found.push(`reached ${o.length} of ${all} | ${s.slice(7)} ${w} ${t}`);
    for (const x of o) { (kinds[x.e] ??= { light: 99, dark: 99 }); if (!x.ring) found.push(`no ring ${x.e} | ${s.slice(7)} ${w} ${t}`); else { kinds[x.e][t] = Math.min(kinds[x.e][t], +x.ring[1].toFixed(2)); if (x.ring[0] < 2 || x.ring[1] < 3) found.push(`weak ring ${x.e} ${x.ring.map(v => v.toFixed(2))} ${t} | ${s.slice(7)} ${w}`); }
      if (x.hid) found.push(`hidden by ${x.hid}: ${x.e} | ${s.slice(7)} ${w} ${t}`); if (x.over && !x.dlg) found.push(`focus behind an open dialog ${x.e} | ${s.slice(7)} ${w} ${t}`); } }
  stat.kinds = kinds;
}
if (mode === 'zoom') {
  const V = [['browser zoom 200%', 640, 0, 0], ['320 wide', 320, 0, 0], ['text 200% at 360', 360, 1, 0], ['text 200% at 1280', 1280, 1, 0], ['text spacing', 360, 0, 1], ['text spacing', 1280, 0, 1]];
  const r = await pool(b, S.flatMap(s => V.map(v => [s, v])), async (p, [s, [k, w, big, gap]]) => { await prep(p, s, w); return [s, k, w, await p.evaluate(async ([big, gap]) => {
    if (big) document.documentElement.style.fontSize = '200%'; if (gap) { const c = document.createElement('style'); c.textContent = '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'; document.head.append(c); }
    await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))); const D = document.documentElement, o = []; if (D.scrollWidth > D.clientWidth + 1) o.push('page scrolls sideways by ' + (D.scrollWidth - D.clientWidth));
    for (const e of document.querySelectorAll('.wf-screen *')) { const c = getComputedStyle(e); if (!e.clientWidth || !A.seen(e) || !e.textContent.trim() || e.matches('.wf-sr, .wf-skip') || A.under(e)) continue; if (/hidden|clip/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 2 || /hidden|clip/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 2) o.push('cut ' + A.name(e)); } return o; }, [big, gap])]; }, { reducedMotion: 'reduce' });   // at rest: the letters of 0.0 wait below their line until the scroll brings them (D-54)
  for (const [s, k, w, o] of r) { add(`${k} (${w})`); o.forEach(x => found.push(`${k}: ${x} | ${s.slice(7)} ${w}`)); }
}
if (mode === 'structure') {
  const r = await pool(b, S.flatMap(s => [360, 1280].map(w => [s, w])), async (p, [s, w]) => { await prep(p, s, w); return [s, w, await p.evaluate(() => {
    const o = [], $ = q => [...document.querySelectorAll(q)], { name, seen } = A; if (document.documentElement.lang !== 'en') o.push('no language'); if (!document.title.trim()) o.push('no title');
    if ($('h1').filter(seen).length !== 1) o.push('h1: ' + $('h1').filter(seen).length); if ($('main').length !== 1) o.push('main: ' + $('main').length); let l = 0; for (const h of $('h1,h2,h3,h4').filter(seen)) { const k = +h.tagName[1]; if (l && k > l + 1) o.push(`heading jumps h${l} to h${k}`); l = k; }
    $('img').forEach(i => i.hasAttribute('alt') || o.push('no alt ' + i.src.split('/').pop())); const id = {}; $('[id]').forEach(e => { if (id[e.id]) o.push('id twice ' + e.id); id[e.id] = 1; });
    $('input, select, textarea').filter(e => seen(e) && !e.closest('[inert]')).forEach(e => { if (!(e.labels?.length || e.getAttribute('aria-label') || e.getAttribute('aria-labelledby'))) o.push('no label ' + name(e)); }); $('a[href], button').filter(seen).forEach(e => { if (!(e.textContent.trim() || e.getAttribute('aria-label'))) o.push('no name ' + name(e)); });
    $('[aria-invalid=true]').forEach(e => { if (!e.closest('label, .wf-field')?.querySelector('.wf-err') && !document.querySelector('.wf-err, [role=alert]')) o.push('invalid without words ' + name(e)); }); $('[role=dialog]:not([aria-modal=false])').filter(seen).forEach(d => { if (d.getAttribute('aria-modal') !== 'true' || !(d.getAttribute('aria-label') || document.getElementById(d.getAttribute('aria-labelledby')))) o.push('dialog without a name or aria-modal'); });
    document.querySelector('.wf-tabbar') && (document.querySelector('.wf-tabbar').style.position = 'static');
    const size = []; for (const e of $('a[href], button, summary, select, input:not([type=hidden]), textarea').filter(seen)) { if (e.disabled || e.closest('[inert]') || e.matches('.wf-skip')) continue; const t = /radio|checkbox/.test(e.type) && e.labels[0] || e; t.scrollIntoView({ block: 'center' }); const q = [...t.getClientRects()][0], x = q.left + Math.min(q.width / 2, 200), y = q.top + q.height / 2, hit = (X, Y) => { const n = document.elementFromPoint(X, Y); return n && (n === t || t.contains(n)); }; if (!hit(x, y)) continue; let h = 1; for (let i = 1; i < 40 && hit(x, y - i); i++) h++; for (let i = 1; i < 40 && hit(x, y + i); i++) h++;
      const line = t.tagName === 'A' && t.parentElement && getComputedStyle(t).display === 'inline' && [...t.parentElement.childNodes].some(n => n.nodeType === 3 && n.data.trim()); size.push([name(t) + (line ? ' in a sentence' : '') + ' in ' + name(t.parentElement), h, line]); }
    return { o, size }; })]; });
  const small = {}; for (const [s, w, { o, size }] of r) { add('pages'); o.forEach(x => found.push(`${x} | ${s.slice(7)} ${w}`)); for (const [e, h, line] of size) { add('targets'); if (line) { add('targets in a sentence, exempt'); continue; } if (h < 24) found.push(`target under 24: ${e} ${h} | ${s.slice(7)} ${w}`); else if (h < 43) { const k = small[e] ??= { h, n: 0, on: new Set() }; k.n++; k.h = Math.min(k.h, h); k.on.add(s.slice(7, -5)); } } }
  stat['24 to 43 high'] = Object.fromEntries(Object.entries(small).map(([k, v]) => [k, `${v.h} high, ${v.n} times: ${[...v.on].slice(0, 5).join(' ')}${v.on.size > 5 ? ' +' + (v.on.size - 5) : ''}`]));
}
await b.close(); const g = {}; for (const f of found) { const [k, at] = f.split(' | '); (g[k] ??= []).push(at); }
console.log(mode, JSON.stringify(stat, null, 1)); for (const [k, v] of Object.entries(g)) console.log(`  ${v.length}x ${k}: ${v.slice(0, 4).join('; ')}`);
console.log(`${mode}: ${S.length} screens, ${found.length} findings, ${Object.keys(g).length} kinds`); if (out) fs.writeFileSync(out, JSON.stringify({ stat, found }, null, 1)); process.exit(found.length ? 1 : 0);
