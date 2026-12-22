/* Compare two captures. Anything that moved and is not named in the change is a defect (D-26).
 *   node design/kit/tools/diff.mjs <before.json> <after.json> [rows]   exit 1 when anything moved */
import fs from 'node:fs';
const [, , fa, fb, top = 40] = process.argv;
const a = JSON.parse(fs.readFileSync(fa)), b = JSON.parse(fs.readFileSync(fb));
if (a.props.join() !== b.props.join()) { console.error('the two captures read different properties'); process.exit(2); }
let total = 0; const groups = new Map();
for (const k of new Set([...Object.keys(a.pages), ...Object.keys(b.pages)])) {
  const ra = a.pages[k], rb = b.pages[k];
  if (!ra || !rb) { total++; console.log(`${ra ? 'gone' : 'new'}: ${k}`); continue; }
  if (ra.length !== rb.length) { total++; console.log(`element count ${ra.length} -> ${rb.length}: ${k}`); continue; }
  const [file, w] = k.split('|');
  ra.forEach((x, i) => a.props.forEach((p, j) => {
    if (x[j + 1] === rb[i][j + 1]) return;
    total++;
    const g = `${w}  ${x[0].slice(0, 44)}  ${p}: ${x[j + 1]} -> ${rb[i][j + 1]}`;
    if (!groups.has(g)) groups.set(g, { n: 0, files: new Set() });
    groups.get(g).n++; groups.get(g).files.add(file);
  }));
}
console.log(`${total} differences`);
[...groups].sort((x, y) => y[1].n - x[1].n).slice(0, +top).forEach(([g, v]) => console.log(`${v.n}x on ${v.files.size} screens  ${g}`));
if (groups.size > +top) console.log(`... ${groups.size - top} more groups`);
process.exit(total ? 1 : 0);
