/* The mechanical half of the rollout contract (stage 12): what a screen file may not hold.
 *   node design/kit/tools/contract.mjs [design/file.html ...]   no argument reads every coloured screen; exit 1 on a defect
 * Not judged: attributes inside an inline <svg>, and the skeleton (fonts, _proto.css, _nav.css, scripts). */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, screens } from './_lib.mjs';
const css = [], walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.css') && css.push(path.join(d, e.name)));
walk(path.join(ROOT, 'design/system'));
const known = new Set(css.flatMap(f => [...fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/g, '').matchAll(/\.([a-zA-Z][\w-]*)/g)].map(m => m[1])));
const SHEETS = ['system/index.css', '_proto.css', '../_nav.css'];
const files = process.argv.slice(2).length ? process.argv.slice(2) : screens();
let bad = 0; const say = (f, m) => { bad++; console.log(`${f}: ${m}`); };
for (const f of files) {
  const raw = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  const t = raw.replace(/<svg[\s\S]*?<\/svg>/g, ''), body = t.slice(t.indexOf('<div class="wf-screen"')).replace(/<script[\s\S]*?<\/script>/g, '');
  for (const [re, m] of [[/<style\b/i, '<style>'], [/\sstyle\s*=/i, 'style='], [/@media/, '@media'], [/@keyframes/, '@keyframes'], [/\btransition\s*:/, 'transition'], [/\banimation\s*:/, 'animation'], [/\u2014/, 'em dash']]) if (re.test(t)) say(f, m);
  const hex = body.match(/(?<!&)#[0-9a-f]{3,8}\b(?=["';\s])/gi)?.filter(h => !body.includes(`href="${h}"`)); if (hex?.length) say(f, `hex ${hex}`);
  if (/\d+px\b/.test(body)) say(f, 'px');
  if (/font-family/.test(t)) say(f, 'typeface');
  for (const [, h] of t.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) if (!SHEETS.includes(h)) say(f, `stylesheet ${h}`);
  const cls = new Set([...body.matchAll(/\sclass="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)).filter(Boolean));
  for (const c of cls) if (!known.has(c)) say(f, `class outside the system: ${c}`);
  if (/href="[^"]*wireframes\//.test(body)) say(f, 'link to wireframes/');
  if (!/name="viewport"/.test(t)) say(f, 'no viewport');
  if (!/<html lang="en"/.test(t)) say(f, 'lang');
  if ((body.match(/<h1\b/g) || []).length !== 1) say(f, 'h1 is not one (U1)');
  for (const id of ['sidebar', 'dz-strip']) if (!t.includes(`id="${id}"`)) say(f, `no #${id}`);
}
console.log(`${files.length} files, ${known.size} classes known, ${bad} defects`);
process.exit(bad ? 1 : 0);
