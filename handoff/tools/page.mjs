/* Builds handoff/handoff.html from the files in handoff/docs/. Never edit the page by hand.
 *   node handoff/tools/page.mjs            write the page
 *   node handoff/tools/page.mjs --check    fail if the page is out of date, or a link in it leads nowhere
 * A path in backticks that exists becomes a link: a page opens here, a source file opens on GitHub. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), OUT = path.join(ROOT, 'handoff/handoff.html'), REPO = 'https://github.com/sergiodesign4u-dot/brio';
const read = f => fs.readFileSync(path.join(ROOT, 'handoff/docs', f), 'utf8'), has = p => fs.existsSync(path.join(ROOT, p));
const OWN = { 'behaviour.md': 'behaviour', 'map.md': 'map', 'a11y.md': 'a11y', 'onboarding-gaps.md': 'gaps', 'one-shot.md': 'feature', 'intro.md': 'product' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'), used = {}, slug = s => { const k = s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); used[k] = (used[k] || 0) + 1; return 'h-' + k + (used[k] > 1 ? '-' + used[k] : ''); };
const target = c => { const p = c.replace(/^\//, ''); if (/[\s*<>|{}]/.test(p) || !/[./]/.test(p)) return null; const own = OWN[p.replace('handoff/docs/', '')]; if (own) return '#' + own; if (p === 'handoff/handoff.html') return null;
  for (const at of [p, /\.html$/.test(p) && 'design/' + p, /\.html$/.test(p) && 'design/kit/' + p, /\.md$/.test(p) && 'ia/docs/pages/' + p, /\.md$/.test(p) && 'ia/docs/' + p, /\.md$/.test(p) && 'design/kit/docs/' + p, /\.md$/.test(p) && 'voice/docs/' + p, /\.css$/.test(p) && 'design/system/' + p]) if (at && has(at)) { const dir = fs.statSync(path.join(ROOT, at)).isDirectory(); return /\.html$/.test(at) ? '../' + at : `${REPO}/${dir ? 'tree' : 'blob'}/main/${at.replace(/\/$/, '')}`; } return null; };
const inline = s => { const keep = []; const put = h => `\u0001${keep.push(h) - 1}\u0001`;
  s = s.replace(/`([^`]+)`/g, (_, c) => { const t = target(c); return put(t ? `<a href="${t}"><code>${esc(c)}</code></a>` : `<code>${esc(c)}</code>`); }).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => put(`<a href="${esc(u)}">${esc(t)}</a>`));
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>').replace(/\u0001(\d+)\u0001/g, (_, i) => keep[i]); };
let tables = 0;
const cells = l => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim());
function md(src, h = 0) { const L = src.split('\n'), o = []; for (let i = 0; i < L.length; i++) { const l = L[i]; if (!l.trim()) continue; let m;
  if ((m = /^(#{2,5}) (.+?)(?: \{#([\w-]+)\})?$/.exec(l))) { const k = Math.min(6, m[1].length + h); o.push(`<h${k} id="${m[3] || slug(m[2])}">${inline(m[2])}</h${k}>`); }
  else if (/^\|/.test(l)) { const head = cells(l), r = []; i += 2; while (/^\|/.test(L[i] || '')) r.push(cells(L[i++])); i--; o.push(`<div class="tbl" tabindex="0" role="region" aria-label="Table ${++tables}: ${esc(head.filter(Boolean).slice(0, 3).join(', ').replace(/`/g, ''))}"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${r.map(c => `<tr>${c.map(x => `<td>${inline(x)}</td>`).join('')}</tr>`).join('\n')}</tbody></table></div>`); }
  else if (/^(-|\d+\.) /.test(l)) { const n = /^\d/.test(l), r = []; while (/^(-|\d+\.) /.test(L[i] || '')) r.push(L[i++].replace(/^(-|\d+\.) /, '')); i--; o.push(`<${n ? 'ol' : 'ul'}>${r.map(x => `<li>${inline(x)}</li>`).join('')}</${n ? 'ol' : 'ul'}>`); }
  else o.push(`<p>${inline(l)}</p>`); } return o.join('\n'); }
const body = f => read(f).replace(/^# .*\n+(\*.*\*\n+)?/, ''), part = (t, a, b) => { const i = t.indexOf(a), j = b ? t.indexOf(b) : t.length; if (i < 0 || j < 0) throw new Error('no heading ' + (i < 0 ? a : b)); return t.slice(i, j); };
const intro = body('intro.md').split(/^(?=## )/m).map(s => { const m = /^## (.+?) \{#([\w-]+)\}\n/.exec(s); return { id: m[2], label: m[1], src: s.slice(m[0].length) }; });
const map = body('map.md'), fold = s => { const [, t, b] = /^## (.+)\n([\s\S]*)$/.exec(s.trim()); return `<details><summary>${inline(t.replace(/^\d+\. /, ''))}</summary>${md(b, 1)}</details>`; };
const filter = (id, words) => `<label class="find">${words} <input type="search" data-find="${id}" autocomplete="off"></label><p class="hits" role="status"></p>`;
const S = [...intro.slice(2).map(s => ({ ...s, html: md(s.src, 1) })),
  { id: 'behaviour', label: 'Behaviour', html: md(body('behaviour.md'), 1) },
  { id: 'map', label: 'Map: screen to token', html: filter('map', 'Find a screen, a component or a zone of text') + md(part(map, '## How to read it', '## 1. '), 1) + fold(part(map, '## 1. ', '## 2. ')) + fold(part(map, '## 2. ', '## 3. ')) + fold(part(map, '## 4. ')) },
  { id: 'moves', label: 'What moves if a token changes', html: filter('moves', 'Find a token or a screen') + `<details><summary>Every token, and the screens it reaches</summary>${md(part(map, '## 3. ', '## 4. ').replace(/^## .*\n/, ''), 0)}</details>` },
  { id: 'a11y', label: 'Accessibility', html: md(body('a11y.md'), 1) },
  { id: 'feature', label: 'How to add a feature', html: '<p>A prompt to copy whole. Fill the first line and give it to Claude, or read it as a checklist. Source: ' + inline('`handoff/docs/one-shot.md`') + '.</p><button class="copy" type="button" data-copy="one-shot">Copy the prompt</button> <span class="hits" role="status"></span><pre id="one-shot" tabindex="0" role="region" aria-label="The prompt">' + esc(/```text\n([\s\S]*?)```/.exec(read('one-shot.md'))[1]) + '</pre>' },
  { id: 'gaps', label: 'What was unclear', html: `<p>What three readers with a clean context could not understand, and what closed each question.</p>
<p>Every question ended in one of three ways: the answer was written, the contradiction was settled, or a decision that lived in nobody's file was recorded.</p>
<div class="tbl" tabindex="0" role="region" aria-label="Table: questions by reader"><table><thead><tr><th>Reader</th><th>Could not understand</th><th>What it was</th></tr></thead><tbody>
<tr><td>Agent of step 1, the whole repository</td><td>25</td><td>16 answers were nowhere, 6 contradictions, 3 on purpose and never written</td></tr>
<tr><td>First exam, changing the plan</td><td>17, and 18 own decisions</td><td>mostly rules of the product: money, dates, what a button opens</td></tr>
<tr><td>Second exam, asking for a reset link</td><td>14, and 17 own decisions</td><td>mostly names, the shell and new wording</td></tr></tbody></table></div>
<h3 id="gaps-pairs">Was unclear, is now</h3>
<div class="tbl" tabindex="0" role="region" aria-label="Table: question and where the answer stands"><table><thead><tr><th>Was unclear</th><th>Is now</th></tr></thead><tbody>
<tr><td>When does a check-in close?</td><td>Decided. <a href="#behaviour">Behaviour</a>, and D-39 in <a href="https://github.com/sergiodesign4u-dot/brio/blob/main/docs/decisions.md">decisions</a></td></tr>
<tr><td>Can a team of 18 cancel by moving to Free?</td><td>Yes, always. D-41 in <a href="https://github.com/sergiodesign4u-dot/brio/blob/main/docs/decisions.md">decisions</a>, <a href="../design/settings-plan-downgrade.html">the screen</a></td></tr>
<tr><td>Where is a new screen registered?</td><td><a href="#feature">How to add a feature</a>, the list REGISTER</td></tr>
<tr><td>What do we say to an email that has no account?</td><td>The same as to any other. D-42 in <a href="https://github.com/sergiodesign4u-dot/brio/blob/main/docs/decisions.md">decisions</a>, <a href="../design/reset-password-request-sent.html">the screen</a></td></tr></tbody></table></div>
<h3 id="gaps-critique">The last critique</h3>
<div class="tbl" tabindex="0" role="region" aria-label="Table: findings of the last critique"><table><thead><tr><th>Class</th><th>Found</th><th>Who found it</th><th>Status</th></tr></thead><tbody>
<tr><td>Change of plan: what is lost, what comes next, words of a button</td><td>10</td><td>Claude, separate reviewer</td><td>fixed</td></tr>
<tr><td>Reset request: next step, promise, label of a field, stale link</td><td>11</td><td>Claude, separate reviewer</td><td>fixed; two are written rules, since the prototype has no state for them</td></tr>
<tr><td>This page: contrast of the rail, a heading level, names of tables</td><td>3</td><td>axe</td><td>fixed</td></tr>
<tr><td>Text cut at 200% on the change of plan</td><td>1</td><td>a11y.mjs</td><td>fixed</td></tr>
<tr><td>Slider, script in a screen, Help changed, an email address</td><td>4</td><td>Codex</td><td>withdrawn at verification: the system has no slider; the script is the navigation; Help follows D-41; the address is invented</td></tr></tbody></table></div>` + '<details><summary>The full list of questions</summary>' + md(body('onboarding-gaps.md'), 1) + '</details>' }];
const links = [...intro[1].src.matchAll(/^- \[([^\],]+),? ?([^\]]*)\]\(([^)]+)\)/gm)].map(m => `<a class="big" href="${m[3]}"><b>${esc(m[1])}</b><span>${esc(m[2] || m[3].replace('https://', ''))}</span></a>`).join('\n');
if (links.split('class="big"').length !== 4) throw new Error('the page needs three links');
const nav = [{ id: 'product', label: 'The product' }, { id: 'links', label: 'Three links' }, ...S.map(({ id, label }) => ({ id, label }))];
const page = `<!DOCTYPE html>
<html lang="en">
<!-- Built by handoff/tools/page.mjs from handoff/docs/. Do not edit by hand. -->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brio - Hand-off</title>
  <meta name="description" content="Everything a new developer needs to take Brio over: the route through the repository, behaviour, the map of screens and tokens, accessibility.">
  <style>
    :root { --bg: #0d0f12; --surface: #13161b; --border: #252a33; --text: #e8eaf0; --muted: #a3a8b4; --accent: #6caefc; --edge: #6b7280; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-padding-top: 68px; }
    body { background: var(--bg); color: var(--text); font: 15px/1.6 -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
    main { padding: 52px 16px 80px; max-width: 1240px; }
    section { padding: 40px 0; border-top: 1px solid var(--border); }
    .hero { padding: 40px 0 32px; }
    h1 { font-size: 32px; line-height: 1.2; letter-spacing: -.02em; margin-bottom: 12px; }
    h2 { font-size: 24px; line-height: 1.25; letter-spacing: -.015em; margin-bottom: 14px; }
    h3 { font-size: 18px; margin: 32px 0 10px; }
    h4 { font-size: 15px; margin: 22px 0 8px; }
    p, li { max-width: 74ch; color: var(--muted); }
    p { margin-bottom: 12px; }
    ul, ol { padding-left: 20px; margin-bottom: 14px; }
    li { margin-bottom: 6px; }
    .hero p { font-size: 17px; color: var(--text); }
    strong { color: var(--text); font-weight: 600; }
    a { color: var(--accent); text-underline-offset: 3px; }
    a:focus-visible, summary:focus-visible, input:focus-visible, .tbl:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    code { font: .88em ui-monospace, SFMono-Regular, Menlo, monospace; overflow-wrap: anywhere; }
    .links { display: grid; gap: 12px; margin-top: 24px; }
    .big { display: block; padding: 14px 16px; border: 1px solid var(--edge); border-radius: 8px; background: var(--surface); text-decoration: none; }
    .big:hover { border-color: var(--accent); }
    .big b { display: block; }
    .big span { color: var(--muted); font-size: 13px; overflow-wrap: anywhere; }
    .tbl { overflow-x: auto; border: 1px solid var(--border); border-radius: 8px; margin: 12px 0 18px; }
    table { width: 100%; min-width: 680px; border-collapse: collapse; font-size: 13px; line-height: 1.5; }
    th, td { text-align: left; vertical-align: top; padding: 9px 12px; border-bottom: 1px solid var(--border); }
    th { background: var(--surface); }
    td { color: var(--muted); max-width: 52ch; }
    td:first-child { color: var(--text); }
    tr:last-child td { border-bottom: 0; }
    details { border: 1px solid var(--border); border-radius: 8px; padding: 0 14px; margin-bottom: 12px; }
    summary { cursor: pointer; padding: 12px 0; font-weight: 600; }
    .find { display: block; margin-bottom: 6px; font-weight: 600; }
    .find input { display: block; width: 100%; max-width: 420px; margin-top: 6px; padding: 10px 12px; font: inherit; color: var(--text); background: var(--surface); border: 1px solid var(--edge); border-radius: 8px; }
    .hits { min-height: 1.6em; font-size: 13px; }
    pre { white-space: pre-wrap; overflow-wrap: anywhere; font: 13px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; background: var(--surface); border: 1px solid var(--border); border-radius: 8px; padding: 16px; margin-top: 12px; }
    .copy { font: inherit; font-weight: 600; min-height: 44px; padding: 0 18px; color: var(--bg); background: var(--accent); border: 0; border-radius: 8px; cursor: pointer; }
    .copy:focus-visible, pre:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    @media (min-width: 700px) { .links { grid-template-columns: repeat(3, 1fr); } }
    @media (min-width: 900px) { html { scroll-padding-top: 16px; } main { padding: 0 40px 80px; margin-left: 220px; } }
  </style>
  <link rel="stylesheet" href="../_nav.css">
</head>
<body>

<aside id="sidebar"></aside>

<main>
<header class="hero" id="product">
<h1>Taking Brio over</h1>
${md(intro[0].src)}
<div class="links" id="links">
${links}
</div>
</header>
${S.map(s => `<section id="${s.id}">\n<h2>${esc(s.label)}</h2>\n${s.html}\n</section>`).join('\n')}
</main>

<script>
  window.NAV_BASE = '../';
  window.NAV_SECTIONS = ${JSON.stringify(nav)};
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var src = document.getElementById(b.dataset.copy), say = b.nextElementSibling;
    b.addEventListener('click', function () {
      var pick = function () { getSelection().selectAllChildren(src); say.textContent = 'Selected. Copy it with the keyboard.'; };
      if (!navigator.clipboard) return pick();
      navigator.clipboard.writeText(src.textContent).then(function () { say.textContent = 'Copied'; }, pick);
    });
  });
  document.querySelectorAll('[data-find]').forEach(function (box) {
    var sec = document.getElementById(box.dataset.find), hits = sec.querySelector('.hits');
    box.addEventListener('input', function () {
      var q = box.value.trim().toLowerCase(), n = 0;
      sec.querySelectorAll('details').forEach(function (d) {
        var here = 0;
        d.querySelectorAll('tbody tr').forEach(function (r) { var ok = !q || r.textContent.toLowerCase().indexOf(q) > -1; r.hidden = !ok; if (ok) here++; });
        d.open = !!q && here > 0; n += here;
      });
      hits.textContent = q ? n + (n === 1 ? ' row' : ' rows') : '';
    });
  });
</script>
<script src="../_nav.js"></script>

</body>
</html>
`;
/* the exit: every link and every id, asked of the page that was built */
const ids = [...page.matchAll(/ id="([^"]+)"/g)].map(m => m[1]), bad = [], twice = ids.filter((x, i) => ids.indexOf(x) !== i);
for (const [, u] of page.matchAll(/href="([^"]+)"/g)) { if (u[0] === '#') ids.includes(u.slice(1)) || bad.push(u); else if (u.startsWith('../')) has(u.slice(3).split(/[?#]/)[0]) || bad.push(u); else if (u.startsWith(REPO + '/')) { const p = u.slice(REPO.length).replace(/^\/(blob|tree)\/main\//, ''); p === '/issues' || has(p) || bad.push(u); } }
if (/\]\(/.test(page)) bad.push('markdown left in the page: ](');
if (/\u2014/.test(page)) bad.push('em dash'); if (twice.length) bad.push('id twice: ' + [...new Set(twice)]);
if (bad.length) { console.error('defects:\n' + [...new Set(bad)].join('\n')); process.exit(1); }
if (process.argv.includes('--check')) { const ok = fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8') === page; console.log(ok ? 'page is up to date' : 'page is OUT OF DATE'); process.exit(ok ? 0 : 1); }
fs.writeFileSync(OUT, page); console.log(`handoff.html ${Math.round(page.length / 1024)} KB, ${S.length + 2} sections, ${(page.match(/href="/g) || []).length} links, 0 dead`);
