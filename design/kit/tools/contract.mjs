/* The mechanical half of the rollout contract (stage 12): what a screen file may not hold.
 *   node design/kit/tools/contract.mjs [design/file.html ...]   no argument reads every coloured screen; exit 1 on a defect
 * It also guards what the product promises: no live count, no score from fewer than 5, the disclosure before the check-in (D-02, D-59).
 * Text only, no browser. Without an argument it also reads the registry, design/_nav.js: a row with no file, a page named
 * there that does not exist, a link to wireframes/ (D-55). With files it asks only that each of them has its row.
 * Not judged: colour, size and classes inside an inline <svg>, the skeleton (fonts, _proto.css, scripts), other sites. */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, screens } from './_lib.mjs';
const css = [], walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.css') && css.push(path.join(d, e.name)));
walk(path.join(ROOT, 'design/system'));
const known = new Set(css.flatMap(f => [...fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/g, '').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1])));
const SHEETS = ['system/index.css', '_proto.css'];
const named = process.argv.slice(2), files = named.length ? named : screens();
/* An address is looked up in the listing of its folder, letter for letter: the disk of a Mac forgives a wrong capital, a server does not. */
const dirs = {}, ls = d => dirs[d] ??= new Set(fs.existsSync(d) && fs.statSync(d).isDirectory() ? fs.readdirSync(d) : []);
const there = p => p === ROOT || p.startsWith(ROOT + path.sep) && ls(path.dirname(p)).has(path.basename(p)) && there(path.dirname(p));
const page = p => there(p) && fs.statSync(p).isDirectory() ? path.join(p, 'index.html') : p;
const bare = t => t.replace(/<!--[\s\S]*?-->/g, ''), tags = t => t.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1').match(/<[a-z](?:"[^"]*"|'[^']*'|[^"'>])*>/gi) || [];
const attrs = t => tags(t).flatMap(g => [...g.matchAll(/\s([a-z-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi)].map(m => [m[1].toLowerCase(), m[2] ?? m[3] ?? m[4]]));
const idsOf = t => attrs(t).filter(a => a[0] === 'id').map(a => a[1]), seen = {}, idsAt = p => seen[p] ??= new Set(idsOf(bare(fs.readFileSync(p, 'utf8'))));
const GREY = path.join(ROOT, 'wireframes');
/* What is wrong with an address on a page of design/. The query is for the scripts of the page, so ?who=dev is cut off before the lookup. */
const wrong = (h, from) => {
  if (/^(https?:|mailto:|tel:|data:|\/\/)/i.test(h)) return;
  const [rest, id] = h.split('#'), file = rest.split('?')[0], at = file ? path.join(ROOT, 'design', file) : from;
  if (at === GREY || at.startsWith(GREY + path.sep)) return 'link to wireframes/';
  const p = page(at); if (!h || !there(p)) return `dead address "${h}"`;
  if (h.includes('#') && p.endsWith('.html') && !idsAt(p).has(id)) return `dead anchor "${h}"`;
};
const nav = fs.readFileSync(path.join(ROOT, 'design/_nav.js'), 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, ''), rows = new Set([...nav.matchAll(/\bf:\s*['"]([^'"]+)['"]/g)].map(m => m[1]));
/* The promise of privacy and the voice, read in the words a person sees. A number of answers is legal only as the floor of 5. */
const FORBIDDEN = /\b(successfully|insights?|empower\w*|thriv\w*|all-in-one|unlock\w*|actionable|please|awesome|congrat\w*)\b|\b(can|don|won|isn|aren|doesn|didn|couldn|wouldn|shouldn|hasn|haven|wasn|weren)['\u2019]t\b|\b(you|we|they)['\u2019](re|ve|ll)\b|\p{Extended_Pictographic}/iu;
const words = t => t.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<\/?(b|strong|em|span|a|small|i)\b[^>]*>/gi, '').replace(/<[^>]+>/g, ' | ').replace(/&#39;|&rsquo;/g, "'").replace(/&\w+;/g, ' ').replace(/\s+/g, ' ');
const COUNT = /\b\d+ (?:of \d+ |out of \d+ )?(?:people |teammates |of the team )?(?:have |has )?(?:already |now )?(?:answered|responded|replied|checked in)\b|\b\d+ (?:answers?|responses?|replies)\b(?: so far| in)?|\b\d+% (?:so far|of the team (?:has|have) answered)/gi;
const DISCLOSURE = ['No one sees your answer', 'at least 5 people', 'only the team score', 'No live count while the check-in is open'];
let bad = 0; const say = (f, m) => { bad++; console.log(`${f}: ${m}`); };
for (const f of files) {
  const raw = bare(fs.readFileSync(path.join(ROOT, f), 'utf8'));
  const t = raw.replace(/<svg[\s\S]*?<\/svg>/g, ''), body = t.slice(t.indexOf('<div class="wf-screen"')).replace(/<script[\s\S]*?<\/script>/g, '');
  for (const [re, m] of [[/<style\b/i, '<style>'], [/\sstyle\s*=/i, 'style='], [/@media/, '@media'], [/@keyframes/, '@keyframes'], [/\btransition\s*:/, 'transition'], [/\banimation\s*:/, 'animation'], [/\u2014|&mdash;|&#0*8212;|&#x0*2014;/i, 'em dash']]) if (re.test(t)) say(f, m);
  const hex = body.match(/(?<!&)#[0-9a-f]{3,8}\b(?=["';\s])/gi)?.filter(h => !body.includes(`href="${h}"`)); if (hex?.length) say(f, `hex ${hex}`);
  if (/\d+px\b/.test(body)) say(f, 'px');
  if (/font-family/.test(t)) say(f, 'typeface');
  for (const [, h] of t.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) if (!SHEETS.includes(h)) say(f, `stylesheet ${h}`);
  const cls = new Set(attrs(body).filter(a => a[0] === 'class').flatMap(a => a[1].split(/\s+/)).filter(Boolean));
  for (const c of cls) if (!known.has(c)) say(f, `class outside the system: ${c}`);
  for (const m of new Set(attrs(raw).filter(a => /^(href|src|action|formaction|poster)$/.test(a[0])).map(a => wrong(a[1], path.join(ROOT, f))))) if (m) say(f, m);
  const ids = idsOf(raw); for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) say(f, `id twice: ${id}`);
  if (!tags(body).some(g => /^<main\b/i.test(g) && idsOf(g)[0] === 'content')) say(f, 'no <main id="content">');
  /* Only a bar with a link needs the way past it: the bar of the check-in, the setup and the owner's letters holds a name and a line of text, and there is nothing to skip. */
  const bar = /<(\w+)\b[^>]*\sclass=["']?[^"'>]*\bwf-appbar(?![\w-])[\s\S]*?<\/\1>/.exec(body);
  if (bar && /<a\b/i.test(bar[0]) && !tags(body.slice(0, bar.index)).some(g => /^<a\b/i.test(g) && /\bwf-skip\b/.test(g) && attrs(g).some(a => a[0] === 'href' && a[1] === '#content'))) say(f, 'links in the bar and no skip link before it');
  if (!rows.has(path.basename(f))) say(f, 'no row in design/_nav.js');
  if (!/name="viewport"/.test(t)) say(f, 'no viewport');
  if (!/<html lang="en"/.test(t)) say(f, 'lang');
  if ((body.match(/<h1\b/g) || []).length !== 1) say(f, 'h1 is not one (U1)');
  const seen5 = words(body), name5 = path.basename(f), open5 = /-open\.html$|^checkin-/.test(name5);
  for (const m of seen5.match(COUNT) || []) { const n = +m.match(/\d+/)[0]; if (/^\d+ of/.test(m) && !open5) continue; if (n < 5 && !/%/.test(m)) say(f, `an answer of fewer than 5: "${m}"`); else if (open5 && n !== 5) say(f, `a count while the check-in is open: "${m}"`); }
  if (name5 === 'checkin-privacy.html') for (const d of DISCLOSURE) if (!seen5.includes(d)) say(f, `the disclosure has lost "${d}"`);
  if (name5 !== 'checkin-privacy.html' && /href="checkin-questions\.html"/.test(body) && !/^checkin-(questions|submit)/.test(name5)) say(f, 'leads to the question past the disclosure');
  const no5 = seen5.match(FORBIDDEN); if (no5) say(f, `a word the voice forbids: "${no5[0]}"`);
  if (/[a-z]!(?=[\s|]|$)/.test(seen5)) say(f, 'an exclamation');
  const [back5, box5] = body.split(/<div class="wf-overlay"/), solid = h => new Set([...h.replace(/<nav class="wf-appbar"[\s\S]*?<\/nav>/, '').matchAll(/<(a|button)\b[^>]*\bclass="wf-btn[^"]*\bsolid\b[^"]*"[^>]*>([^<]*)/g)].map(m => m[0].match(/href="([^"?]*)/)?.[1] ?? m[2].trim()).filter(h => h[0] !== '#'));
  if (solid(back5).size > 1) say(f, `solid buttons lead to ${[...solid(back5)].join(' and ')} (U2)`);
  if (box5 && (box5.match(/\bclass="wf-btn[^"]*\bsolid\b/g) || []).length > 1) say(f, 'two solid buttons in a dialog');
  if (box5 && !/<div class="wf-screen"[^>]*\binert\b/.test(body)) say(f, 'an open dialog and no inert behind it');
  for (const g of tags(body)) { const c5 = (attrs(g).find(a => a[0] === 'class')?.[1] || '').split(/\s+/), r5 = attrs(g).find(a => a[0] === 'role')?.[1]; if (/^<div\b/i.test(g)) for (const [c, r] of [['wf-list', 'list'], ['wf-list-row', 'listitem']]) if (c5.includes(c) && r5 !== r) say(f, `div.${c} with no role="${r}"`); }
  for (const id of ['ds-panel']) if (!t.includes(`id="${id}"`)) say(f, `no #${id}`);
}
if (!named.length) {
  /* the registers of a page, and the total that is written by hand */
  const doc = p => fs.readFileSync(path.join(ROOT, p), 'utf8'), estimate = doc('design/kit/docs/rollout.md');
  for (const f of files) if (!estimate.includes('`' + path.basename(f) + '`')) say(f, 'no row in design/kit/docs/rollout.md');
  for (const p of ['README.md', 'CLAUDE.md', 'design/overview.html', 'case/docs/case-brief.md', 'case/case.html']) for (const [m, n] of doc(p).matchAll(/\b(\d{3}) pages\b/g)) if (+n !== files.length && +n !== 109 && +n !== 115 && +n !== 140) say(p, `says ${m}, there are ${files.length}`);
  const last = [...doc('docs/decisions.md').matchAll(/^## D-(\d+)/gm)].map(m => +m[1]); last.forEach((n, i) => { if (n !== i + 1) say('docs/decisions.md', `D-${n} stands ${i + 1}th`); });
  const count = doc('case/docs/case-brief.md').match(/\| (\d+) \| decisions written/)?.[1]; if (+count !== last.length) say('case/docs/case-brief.md', `says ${count} decisions, there are ${last.length}`);
  if (/wireframes/.test(nav)) say('design/_nav.js', 'link to wireframes/');
  /* every page the panel and the scripts name in quotes, the rows among them */
  for (const h of new Set([...nav.matchAll(/["']([\w./-]+\.html)\b/g)].map(m => m[1]))) if (!there(path.join(ROOT, 'design', h))) say('design/_nav.js', `${rows.has(h) ? 'row with no file' : 'dead address'}: ${h}`);
}
console.log(`${files.length} files, ${known.size} classes known, ${bad} defects`);
process.exit(bad ? 1 : 0);
