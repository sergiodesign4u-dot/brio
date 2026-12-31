/* Writes handoff/docs/map.md from the code. Never edit the map by hand: run this.
 *   node handoff/tools/map.mjs            write the map
 *   node handoff/tools/map.mjs --check    fail if the map on disk is out of date
 * Every coloured screen is opened in a browser; a rule of design/system/ counts for a screen when its
 * selector finds an element there (states such as :hover count with their element). The list "token to
 * screens" is the same data turned over, not a second pass. A screen with no node or state stops it before anything is written. Needs a global Playwright, like design/kit/tools. */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, open, screens, load, pool } from '../../design/kit/tools/_lib.mjs';
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8'), OUT = 'handoff/docs/map.md';
const by = (a, f) => a.reduce((m, x) => ((m[f(x)] ??= []).push(x), m), {});

/* names and root selectors: the registry of the kit and the inventory */
const items = [...read('design/kit/_nav.js').matchAll(/\{ f: '([\w-]+)\.html',\s*s: '([^']+)' \}/g)].map(m => [m[1], m[2]]), title = Object.fromEntries(items);
const inv = Object.fromEntries([...read('design/kit/docs/inventory.md').matchAll(/^\| \d+ \| \*\*([^*]+)\*\* `([^`]+)`/gm)].map(m => [m[1], m[2]]));
const files = d => fs.readdirSync(path.join(ROOT, 'design/system', d)).filter(f => f.endsWith('.css')).map(f => f.slice(0, -4)).sort();
const comps = files('components'), pats = files('patterns');
const roots = Object.fromEntries(comps.map(c => [c, inv[title[c]]]));
roots.disclosure = 'details.wf-see';
const lost = comps.filter(c => !roots[c]); if (lost.length) throw new Error('no root selector in inventory.md: ' + lost);
/* node and state: the table of rollout.md, and for a screen it does not have, the registry, read the way the panel reads it:
 * a label that ends with a number opens a node, and the rows after it are its states */
const node = {}, reg = [...read('design/_nav.js').matchAll(/\{ f: '([\w-]+)\.html',\s*s: '([^']+)'/g)].map(m => [m[1], m[2]]), shown = screens().map(s => path.basename(s, '.html'));
for (const m of read('design/kit/docs/rollout.md').matchAll(/^\| ([\d.]+ [^|]+?) \| `([\w-]+)\.html` \| ([^|]+?) \|/gm)) node[m[2]] ??= [m[1], m[3]];
const noNode = shown.filter(f => !node[f]), full = Object.fromEntries(Object.values(node).map(([n]) => [n.split(' ')[0], n])); let at = null;
for (const [f, s] of reg) { const m = /^(.*) (\d+\.\d+)$/.exec(s), t = s.replace(/^[^,]*, /, ''); if (m) at = full[m[2]] || `${m[2]} ${m[1]}`; if (at) node[f] ??= [at, m ? 'Default' : t[0].toUpperCase() + t.slice(1)]; }
const nameless = shown.filter(f => !node[f]); if (nameless.length) throw new Error('no node or state in rollout.md or design/_nav.js: ' + nameless);
/* "team-roster.html, -open" names two files; "program-detail-draft-move.html, -money" names a neighbour, so the last word is changed */
const filesIn = t => { let base = ''; return [...t.matchAll(/([\w-]+)\.html|(?<=[\s,])(-[a-z][\w-]*)/g)].map(m => m[1] ? base = m[1] : [base + m[2], base.replace(/-[^-]+$/, m[2])].find(f => shown.includes(f))).filter(Boolean); };
/* the text: Section B by zone; from stage 12 on, the tables are lists of lines, and the zone is the heading they stand under */
const zones = {}; { let on = true, head = null, late = null; for (const l of read('voice/docs/microcopy.md').split('\n')) {
  if (/^## Section C/.test(l)) on = false; if (/^### Stage 12, /.test(l)) on = 'late';
  if (/^#{2,4} /.test(l)) { late = /screen reader/.test(l) ? 'said to a screen reader' : l.replace(/^#+ /, ''); head = /\(([\w-]+)\.html/.exec(l)?.[1] || null; }
  if (!on || !/^\|/.test(l) || /^\|\s*(-|Zone|File|Screen|State|Finding)\b|^\|-/.test(l)) continue; const c = l.split('|').map(x => x.trim());
  if (on === 'late') { if (!/^removed\b/.test(c.at(-2))) for (const f of filesIn(/^R\d+$/.test(c[1]) ? c[2] : c[1])) (zones[f] ??= new Set()).add(late); continue; }
  const named = [...c[1].matchAll(/([\w-]+)\.html/g)].map(m => m[1]); for (const f of named.length ? named : head ? [head] : []) (zones[f] ??= new Set()).add(named.length ? c[2] : c[1]); } }

const b = await open(), rows = await pool(b, screens(), async (page, s) => {
  await load(page, b.url(s), 1280);
  return page.evaluate(([s, roots]) => {
    const own = e => !e.closest('#ds-panel'), find = q => [...document.querySelectorAll(q)].filter(own);
    const region = e => e.closest('.wf-overlay') ? 'dialog' : e.closest('main') ? 'content' : e.closest('.wf-appbar') ? 'bar' : e.closest('.wf-tabbar') ? 'tab bar' : e.closest('footer, .wf-appfoot, .wf-pubfoot') ? 'footer' : 'content';
    const at = {}; for (const [c, q] of Object.entries(roots)) for (const e of find(q)) (at[region(e)] ??= new Set()).add(c);
    const hits = {}, walk = (rules, f) => { for (const r of rules) {
      if (r.styleSheet) walk(r.styleSheet.cssRules, r.href);
      else if (r.selectorText) { const v = [...r.cssText.matchAll(/var\(\s*(--[\w-]+)/g)].map(m => m[1]); let hit = false;
        for (const one of r.selectorText.split(/,(?![^(]*\))/)) { const q = one.replace(/(::?(before|after|placeholder|hover|active|focus-visible|focus-within|focus|disabled|checked|marker|-webkit-[\w-]+)(?![\w-])|\[inert\]|\[open\])/g, '').trim() || '*';
          try { if (find(q).length || /^(:root|html|body|\*)/.test(q)) hit = true; } catch { hit = true; } }
        if (hit) (hits[f] ??= []).push(...v); if (r.cssRules?.length) walk(r.cssRules, f); }
      else if (r.type === CSSRule.KEYFRAMES_RULE) { if (hits[f]) hits[f].push(...[...r.cssText.matchAll(/var\(\s*(--[\w-]+)/g)].map(m => m[1])); }
      else if (r.cssRules) walk(r.cssRules, f); } };
    for (const h of document.styleSheets) if ((h.href || '').includes('/system/')) walk(h.cssRules, '');
    return { f: s.split('/').pop().replace('.html', ''), at: Object.fromEntries(Object.entries(at).map(([k, v]) => [k, [...v]])), hits: Object.fromEntries(Object.entries(hits).map(([k, v]) => [k.replace(/['"]/g, ''), [...new Set(v)]])) };
  }, [s, roots]);
});
await b.close(); rows.sort((x, y) => x.f.localeCompare(y.f));

/* tokens: definition, both themes, and the way from a token down to the tokens it is made of */
const strip = t => t.replace(/\/\*[\s\S]*?\*\//g, ''), made = {}, level = {}; const [prim, ...sem] = read('design/system/tokens.css').split(/^\s+SEMANTIC/m);
for (const [part, src] of [['primitive', prim + '*/'], ['semantic', '/*' + sem.join('')]]) {
  for (const m of strip(src).matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)) { level[m[1]] ??= part; (made[m[1]] ??= new Set()); for (const v of m[2].matchAll(/var\(\s*(--[\w-]+)/g)) made[m[1]].add(v[1]); } }
const tokens = Object.keys(level), down = t => [t, ...[...(made[t] || [])].flatMap(down)];
const css = Object.fromEntries([...comps.map(c => ['components/' + c, title[c]]), ...pats.map(c => ['patterns/' + c, title[c]]), ['base', 'page frame'], ['layout', 'layout'], ['oneoff', 'one-off']].map(([k, n]) => [k, [n, [...new Set([...strip(read(`design/system/${k}.css`)).matchAll(/var\(\s*(--[\w-]+)/g)].map(m => m[1]))].sort()]]));
const on = {}, who = {};
for (const r of rows) for (const [f, v] of Object.entries(r.hits)) for (const t of v) for (const d of new Set(down(t))) { (on[d] ??= new Set()).add(r.f); }
for (const [k, [n, v]] of Object.entries(css)) for (const t of v) for (const d of down(t)) (who[d] ??= new Set()).add(n);
/* a script of the system reads tokens too: sky.js takes its colours by name. It counts where the page loads the script. */
for (const j of fs.readdirSync(path.join(ROOT, 'design/system')).filter(f => f.endsWith('.js'))) { const src = read('design/system/' + j), at = rows.filter(r => read(`design/${r.f}.html`).includes('system/' + j));
  for (const t of tokens) if (new RegExp(`['"]${t}['"]`).test(src)) for (const d of down(t)) { (who[d] ??= new Set()).add(j); for (const r of at) (on[d] ??= new Set()).add(r.f); } }
const all = rows.map(r => r.f), list = s => { const a = all.filter(x => s.has(x)), no = all.filter(x => !s.has(x)); return a.length === all.length ? `all ${all.length}` : no.length < 25 && no.length < a.length ? `all but ${no.length}: ${no.join(', ')}` : `${a.length}: ${a.join(', ')}`; };
const seen = {}; for (const r of rows) for (const c of new Set(Object.values(r.at).flat())) (seen[c] ??= new Set()).add(r.f);
const pat = {}; for (const r of rows) for (const f of Object.keys(r.hits)) { const m = /patterns\/([\w-]+)/.exec(f); if (m) (pat[m[1]] ??= new Set()).add(r.f); }
const dead = tokens.filter(t => !who[t]), unseen = tokens.filter(t => who[t] && !on[t]), idle = comps.filter(c => !seen[c]);
const cov = read('design/overview.html'), noText = all.filter(f => !zones[f]);

/* read by something other than the system, each with its reader */
const known = { '--bp-shell-wide': 'a media query cannot read a variable: the registry the literal is checked against, see responsive.md', '--size-rail-bar': 'read by design/_proto.css, for the hub of the screens' };
const order = ['bar', 'content', 'dialog', 'tab bar', 'footer'], o = [];
o.push('# The map: what every screen is made of, and what moves when a token changes', '', '*Stage 13, step 3. Written by `node handoff/tools/map.mjs` from the code; do not edit by hand. Shown on `handoff/handoff.html`, sections Map and "What moves", from step 5. Readers: a new developer, and whoever changes the system a year from now.*', '',
'## How to read it', '', '- **Screen to components** is the first table. **Component to tokens** is the second. **Token to screens** is the third, and it is the first two turned over.', '- A token of colour is read through a role. Follow the row of the role to see one theme-aware colour; follow the row of the primitive to see everything that value reaches.', '- **Text.** The column Text names the zones of `voice/docs/microcopy.md`: the key is the file name plus the zone. A line written from stage 12 on stands in a later table of that file, and the column gives the heading of that table. Words of the bar, the tab bar and the footer are global and stand in Section A of that file, for all screens.', '- **How to write a new line** for a screen that is not here: `voice/docs/voice.md`, then add the line to `microcopy.md`.', '- The panel beside a screen and the theme switch in it are rendered by `design/_nav.js`. They belong to the prototype, read their own `design/_proto.css`, and are not in this map.', '- What a component looks like, with its states: `design/kit/<file>.html`.', '',
'## 1. Screen to components', '', '| Node | Screen in `design/` | State | Components by region | Patterns | Text |', '|---|---|---|---|---|---|');
for (const r of [...rows].sort((x, y) => parseFloat(node[x.f][0]) - parseFloat(node[y.f][0]))) o.push(`| ${node[r.f][0]} | \`${r.f}.html\` | ${node[r.f][1]} | ${order.filter(k => r.at[k]).map(k => `**${k}:** ${r.at[k].map(c => title[c]).sort().join(', ')}`).join('; ')} | ${pats.filter(p => pat[p]?.has(r.f)).map(p => title[p]).join(', ')} | ${[...(zones[r.f] || [])].join('; ') || 'none'} |`);
o.push('', '## 2. Component to tokens', '', '| Unit | File in `design/system/` | On screens | Tokens it reads |', '|---|---|---|---|');
for (const [k, [n, v]] of Object.entries(css)) { const c = k.split('/').pop(); o.push(`| ${n} | \`${k}.css\` | ${k.startsWith('comp') ? (seen[c]?.size || 0) : k.startsWith('pat') ? (pat[c]?.size || 0) : k === 'base' ? all.length : rows.filter(r => Object.keys(r.hits).some(f => f.includes(k + '.css'))).length} | ${v.map(t => `\`${t}\``).join(', ') || 'none'} |`); }
o.push('', '## 3. Token to screens: what moves', '', '*A primitive moves everything its roles move, in the theme where the role takes it.*');
for (const p of ['semantic', 'primitive']) { o.push('', `### ${p === 'semantic' ? 'Roles' : 'Primitives'}`, '', '| Token | Made of | Read by | Screens |', '|---|---|---|---|');
  for (const t of tokens.filter(t => level[t] === p)) o.push(`| \`${t}\` | ${[...made[t]].map(x => `\`${x}\``).join(', ')} | ${[...(who[t] || [])].join(', ') || 'nothing'} | ${on[t] ? list(on[t]) : 'none'} |`); }
o.push('', '## 4. Checks', '', '| Check | Result |', '|---|---|', `| Screens in \`design/_nav.js\` | ${reg.length} |`, `| Screens in this map | ${rows.length} |`, `| In the registry and not here | ${reg.map(r => r[0]).filter(f => !all.includes(f)).join(', ') || 0} |`, `| State pages counted by the coverage map \`design/overview.html\` (it groups states under their node) | ${[...cov.matchAll(/class="o-count">(\d+) of \d+ state pages/g)].reduce((a, m) => a + +m[1], 0)} |`, `| Screens with no row in \`rollout.md\`: node and state are taken from \`design/_nav.js\` | ${noNode.join(', ') || 0} |`, `| Screens with no row in \`microcopy.md\` | ${noText.join(', ') || 0} |`, `| Tokens nothing in the system reads, stylesheet or script | ${dead.map(t => `\`${t}\`${known[t] ? ` (${known[t]})` : ' (**dead**)'}`).join(', ') || 0} |`, `| Tokens read only by a rule that no screen meets | ${unseen.map(t => `\`${t}\``).join(', ') || 0} |`, `| Components on no screen | ${idle.map(c => title[c]).join(', ') || 0} |`, '');
const text = o.join('\n');
if (process.argv.includes('--check')) { const ok = fs.existsSync(path.join(ROOT, OUT)) && read(OUT) === text; console.log(ok ? 'map is up to date' : 'map is OUT OF DATE'); process.exit(ok ? 0 : 1); }
fs.writeFileSync(path.join(ROOT, OUT), text);
console.log(o.slice(-14).join('\n'), `\n${tokens.length} tokens, ${text.length} chars`); process.exit(0);
