/* The mechanical half of the rollout contract (stage 12): what a screen file may not hold.
 *   node design/kit/tools/contract.mjs [design/file.html ...]   no argument reads every coloured screen; exit 1 on a defect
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
  for (const id of ['ds-panel']) if (!t.includes(`id="${id}"`)) say(f, `no #${id}`);
}
if (!named.length) {
  if (/wireframes/.test(nav)) say('design/_nav.js', 'link to wireframes/');
  /* every page the panel and the scripts name in quotes, the rows among them */
  for (const h of new Set([...nav.matchAll(/["']([\w./-]+\.html)\b/g)].map(m => m[1]))) if (!there(path.join(ROOT, 'design', h))) say('design/_nav.js', `${rows.has(h) ? 'row with no file' : 'dead address'}: ${h}`);
}
console.log(`${files.length} files, ${known.size} classes known, ${bad} defects`);
process.exit(bad ? 1 : 0);
