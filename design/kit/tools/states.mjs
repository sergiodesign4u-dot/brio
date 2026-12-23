/* State snapshots for a component page: the live component in one state, in both themes, at 2x.
 *   node design/kit/tools/states.mjs <page> <scene selector> <target selector> <hover|focus|open|none> <name>
 * none takes a state the markup already carries, a class for example
 * writes design/kit/screens/states/<name>--light.png and --dark.png */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { open, load, pool } from './_lib.mjs';
const [pg, scene, target, state, name] = process.argv.slice(2);
if (!name || !['hover', 'focus', 'open', 'none'].includes(state)) { console.error('usage: states.mjs <page> <scene> <target> <hover|focus|open|none> <name>'); process.exit(2); }
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../screens/states'), b = await open();
await pool(b, ['light', 'dark'], async (page, theme) => {
  await load(page, b.url(`design/kit/${pg}.html`), 1280, theme); await page.setViewportSize({ width: 1280, height: 1600 });   // an open picture is taller than a laptop
  const el = page.locator(target).first();
  await el.scrollIntoViewIfNeeded();
  if (state === 'hover') await el.hover(); else if (state === 'open') await el.click(); else if (state === 'focus') { await page.keyboard.press('Tab'); await el.focus(); }
  await page.waitForTimeout(600);
  const m = 6, r = await page.locator(scene).first().evaluate(e => {   // the parts, not the empty rest of the row
    const q = [...e.children].map(c => c.getBoundingClientRect()), x = Math.min(...q.map(c => c.left)), y = Math.min(...q.map(c => c.top));
    return { x, y, width: Math.max(...q.map(c => c.right)) - x, height: Math.max(...q.map(c => c.bottom)) - y };
  });
  await page.screenshot({ path: path.join(dir, `${name}--${theme}.png`), clip: { x: r.x - m, y: r.y - m, width: r.width + 2 * m, height: r.height + 2 * m } });
}, { reducedMotion: 'reduce', deviceScaleFactor: 2 });
await b.close();
