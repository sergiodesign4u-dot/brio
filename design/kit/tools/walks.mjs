/* Walks the prototype by clicking, as a person does: a tab, a way back and an answer to a button lead to
 * the coloured screen of the same state (D-55 to D-57). It catches a link that is alive and wrong.
 *   node design/kit/tools/walks.mjs [name]            name is a regular expression, "^2[0-5]" or "growth"
 *   BRIO_BASE=https://host/brio/ node design/kit/tools/walks.mjs    the published site; the local files without it
 * Exit 1 on a failure. A new way through the product gets its row here. */
import { open } from './_lib.mjs';
const tab = t => `.wf-tab:has-text("${t}")`, S = '.wf-appbar a[href="settings.html"]';
/* name, first page, steps, last page, text on it ("!" in front: text that must not be there).
 * A step is a selector to click, fill:<selector>=<value>, key:<key>, back: or reload:. */
const W = [
  ['1 alert tab','threshold-alert',[tab('Dashboard')],'dashboard-alert.html'],
  ['1 alert crumb','threshold-alert',['.wf-content a[href="dashboard-alert.html"]'],'dashboard-alert.html'],
  ['1 dip>settings>dash','dashboard-alert',[S,tab('Dashboard')],'dashboard-alert.html'],
  ['1 dip>team>owner','dashboard-alert',[tab('Team'),tab('Owner')],'share-owner-dip.html'],
  ['1 dip invite back','share-owner-dip',['.wf-btn:has-text("Invite your owner")','main a:text-is("Back")'],'share-owner-dip.html'],
  ['1 owner email','owner-digest-dip',['text=Email settings','text=Open your dashboard'],'owner-dashboard-dip.html'],
  ['1 owner steady','owner-digest',['text=Email settings','text=Open your dashboard'],'owner-dashboard.html'],
  ['2 free plan','dashboard-free',[S,'main a[href^="settings-plan"]'],'settings-plan-free.html'],
  ['2 paid plan','dashboard',[S,'main a[href^="settings-plan"]'],'settings-plan.html','Starter'],
  ['3 free growth','settings-plan-free',['main a[aria-label="Upgrade to Growth"]'],'upgrade.html?plan=growth','18 seats × $9'],
  ['3 growth paid','settings-plan-free',['main a[aria-label="Upgrade to Growth"]','text=Upgrade now'],'settings-plan-growth.html','Growth'],
  ['4 upgrade 4.0','dashboard-free',['text=Upgrade to Starter','text=Upgrade now'],'dashboard.html'],
  ['4 upgrade 4.1','team-pulse-free',['text=Upgrade to Starter','text=Upgrade now'],'team-pulse.html'],
  ['4 upgrade 8.1','settings-plan-free',['main a.wf-btn[href="upgrade.html"]','text=Upgrade now'],'settings-plan.html','Starter'],
  ['4 stay','team-pulse-free',['text=Upgrade to Starter','text=Stay on Free'],'team-pulse-free.html'],
  ['4 from 7.1','dashboard-free',['text=Share with your owner','.wf-btn:has-text("Invite your owner")','text=Upgrade and invite','text=Upgrade now'],'invite-owner-sent.html','Starter is on, $90 / month for 18'],
  ['4 stay 7.1','invite-owner',['text=Upgrade and invite','text=Stay on Free'],'share-owner.html'],
  ['6 preview','invite-owner-sent',['text=Preview the owner dashboard','text=Back to dashboard'],'dashboard-shared.html'],
  ['6 shared pulse','dashboard-shared',['text=View full pulse'],'team-pulse.html','!Share with your owner'],
  ['6 shared settings owner','dashboard-shared',[S,tab('Owner')],'share-owner-access.html'],
  ['7 paid share','dashboard',['text=Share with your owner'],'share-owner.html','Your plan includes the owner dashboard'],
  ['7 paid invite','dashboard',['text=Share with your owner','.wf-btn:has-text("Invite your owner")','main a:has-text("Send invite")'],'invite-owner-sent.html','!Starter is on'],
  ['7 revoke','share-owner-access',['a[href="share-owner-revoke.html"]','.wf-dialog .wf-btn:has-text("Revoke access")'],'share-owner.html','Your plan includes'],
  ['8 ended','program-detail-ended',[tab('Programs')],'program-library-empty.html'],
  ['8 ended results','program-detail-ended',['text=View results',tab('Programs')],'program-library-empty.html'],
  ['8 noprogram team','dashboard-noprogram',[S,tab('Dashboard')],'dashboard-noprogram.html'],
  ['9 preview money','check-in-setup.html?draft=money',['.ci-q:nth-of-type(1) label >> nth=0','.ci-q:nth-of-type(3) label >> nth=0','text=Preview the employee check-in','text=Back to check-in setup'],'check-in-setup.html?draft=money','2 of 3 selected'],
  ['9 plain setup','check-in-setup',['text=Preview the employee check-in','text=Back to check-in setup'],'check-in-setup.html','1 of 3 selected'],
  ['10 first team','dashboard-first',[tab('Team')],'team-roster-pending.html'],
  ['10 first dash','dashboard-first',[tab('Team'),tab('Dashboard')],'dashboard-first.html'],
  ['10 noinvite','dashboard-first-noinvite',[tab('Team'),tab('Dashboard')],'dashboard-first-noinvite.html'],
  ['10 open team','dashboard-open',[S,tab('Team')],'team-roster-open.html'],
  ['11 choose starter','dashboard-free',['footer a[href="help.html"]','.wf-appbar a[href="pricing.html"]','main >> text=Choose Starter'],'upgrade.html'],
  ['11 guest starter','pricing',['main >> text=Choose Starter'],'signup.html?plan=starter'],
  ['11 owner magic','login-owner',['text=Email me a link','.wf-appbar >> text=Back to log in'],'login-owner.html'],
  ['11 home','dashboard',['footer a[href="help.html"]','main >> text=Contact support','.wf-appbar a >> nth=0'],'home-operator.html'],
  ['11 segment','index',['text=Start with Money Calm','.wf-appbar a >> nth=0'],'index.html'],
  ['12 keep growth','settings-plan-scheduled',['main a[href="settings-plan-downgrade.html"]','text=Keep the change to Growth'],'settings-plan-scheduled.html'],
  ['12 cancel','settings-plan-scheduled',['text=Cancel the change to Growth'],'settings-plan.html','Starter'],
  ['12 plain stay','settings-plan',['main a[href="settings-plan-downgrade.html"]','text=Stay on Starter'],'settings-plan.html'],
  ['13 no grey','dashboard',[],'dashboard.html','!Grey original'],
  ['15 create','signup-error',['text=Create account'],'onboarding-company.html'],
  ['login resets','dashboard-alert',['footer a[href="help.html"]'],'help.html'],
  ['20 g starter','settings-plan-growth',['a[aria-label="Change to Starter"]','text="Change to Starter"'],'settings-plan-growth-scheduled-starter.html','Starter starts on Sep 12'],
  ['20 g free','settings-plan-growth',['a[aria-label="Change to Free"]','.wf-dialog .solid'],'settings-plan-growth-scheduled-free.html','stays on Growth'],
  ['20 g stay','settings-plan-growth',['a[aria-label="Change to Starter"]','text=Stay on Growth'],'settings-plan-growth.html'],
  ['20 g cancel','settings-plan-growth-scheduled-starter',['text=Cancel the change to Starter'],'settings-plan-growth.html'],
  ['20 g keep','settings-plan-growth-scheduled-starter',['a[aria-label="Change to Free"]','text=Keep the change to Starter'],'settings-plan-growth-scheduled-starter.html'],
  ['20 g remembers','settings-plan-growth-scheduled-free',[tab('Dashboard'),S,'main a[href^="settings-plan"]'],'settings-plan-growth-scheduled-free.html'],
  ['20 g dash','settings-plan-growth',[tab('Dashboard'),S,'main a[href^="settings-plan"]'],'settings-plan-growth.html'],
  ['20 s back','settings-plan',[tab('Dashboard'),S,'main a[href^="settings-plan"]'],'settings-plan.html','Starter'],
  ['21 mail','settings-account',['a[aria-label="Change email"]','fill:#new-email=priya@new.co','text=Send confirmation link'],'settings-account-email-sent.html','priya@new.co'],
  ['21 mail empty','settings-account-email',['text=Send confirmation link'],'settings-account-email.html','Check the email for a typo'],
  ['21 mail same','settings-account-email',['fill:#new-email=Priya@acme.co','text=Send confirmation link'],'settings-account-email.html','This is already your email'],
  ['21 mail enter','settings-account-email',['fill:#new-email=priya@new.co','key:Enter'],'settings-account-email-sent.html','priya@new.co'],
  ['21 mail kept','settings-account-email-sent',[S,'main a[href^="settings-account"]'],'settings-account-email-sent.html'],
  ['21 mail cancel','settings-account-email-sent',['text=Cancel the change',S,'main a[href^="settings-account"]'],'settings-account.html'],
  ['21 mail changed','settings-account-email',['fill:#new-email=priya@new.co','text=Send confirmation link','text=confirm your new email',S],'settings.html','Logged in as priya@new.co'],
  ['21 resend','settings-account-email-sent',['text="Resend"'],'settings-account-email-sent.html','The link went to priya.nair@acme.co again.'],
  ['22 pass','settings-account',['a[aria-label="Change password"]','text=Send reset link','text="Resend"'],'settings-account-password-sent.html','The link went to priya@acme.co again.'],
  ['22 pass open','settings-account-password-sent',['text=set a new password'],'reset-password.html'],
  ['22 pass cancel','settings-account-password',['text="Cancel"'],'settings-account.html'],
  ['23 name','settings-account',['fill:#acct-name=Priya N.','button[aria-label="Save name"]'],'settings-account.html','Saved.'],
  ['23 name enter','settings-account',['fill:#acct-name=Priya N.','key:Enter'],'settings-account.html','Saved.'],
  ['24 code','team-roster',['text=Regenerate code','.wf-dialog .solid'],'team-roster.html','CALM-HERON'],
  ['24 code open','team-roster-open',['text=Regenerate code','.wf-dialog .solid',S,tab('Team')],'team-roster-open.html','CALM-HERON'],
  ['24 code keep','team-roster-pending',['text=Regenerate code','text=Keep this code'],'team-roster-pending.html','STEADY-OTTER'],
  ['25 magic','magic-link-sent',['text=Did not get it'],'magic-link-sent.html','The link went to priya@acme.co again.'],
  ['25 reset','reset-password-request-sent',['text=Did not get it'],'reset-password-request-sent.html','The link went to priya@acme.co again.'],
  /* the seats of 7.2 go with the plan, and Starter is paid for 50 at most */
  ['30 seats floor', 'invite-owner', ['text=Upgrade and invite', 'fill:#seats=5', 'key:Tab', 'text=Upgrade now'], 'invite-owner-sent.html', '$90 / month for 18'],
  ['30 seats 25', 'invite-owner', ['text=Upgrade and invite', 'fill:#seats=25', 'key:Tab', 'text=Upgrade now'], 'invite-owner-sent.html', '$125 / month for 25'],
  ['30 growth 30', 'settings-plan-free', ['a[aria-label="Upgrade to Growth"]', 'fill:#seats=30', 'key:Tab', 'text=Upgrade now', 'a[aria-label="Change to Starter"]', '.wf-dialog .solid'], 'settings-plan-growth-scheduled-starter.html', '$150 / month for 30 seats'],
  ['30 growth 80', 'settings-plan-free', ['a[aria-label="Upgrade to Growth"]', 'fill:#seats=80', 'key:Tab', 'text=Upgrade now', 'a[aria-label="Change to Starter"]', '.wf-dialog .solid'], 'settings-plan-growth-scheduled-starter.html', '$250 / month for 50 seats'],
  ['30 growth 80 says', 'settings-plan-free', ['a[aria-label="Upgrade to Growth"]', 'fill:#seats=80', 'key:Tab', 'text=Upgrade now', 'a[aria-label="Change to Starter"]'], 'settings-plan-growth-starter.html', 'Your team has 80 people and Starter covers up to 50'],
  /* Enter in a field presses the main button of its form */
  ['31 enter checkin-entry', 'checkin-entry', ['fill:main input=a@b.co', 'key:Enter'], 'checkin-privacy.html'],
  ['31 enter login', 'login', ['fill:main input=a@b.co', 'key:Enter'], 'dashboard.html'],
  ['31 enter reset-password-request', 'reset-password-request', ['fill:main input=a@b.co', 'key:Enter'], 'reset-password-request-sent.html'],
  ['31 enter signup', 'signup', ['fill:main input=a@b.co', 'key:Enter'], 'onboarding-company.html'],
  ['31 enter reset-password', 'reset-password', ['fill:#new-password=a@b.co', 'key:Enter'], 'reset-password-success.html'],
  ['31 enter invite-owner', 'invite-owner', ['fill:#owner-email=a@b.co', 'key:Enter'], 'upgrade.html'],
  ['31 enter checkin-expired', 'checkin-expired', ['fill:main input=a@b.co', 'key:Enter'], 'checkin-privacy.html'],
  ['31 enter contact', 'contact', ['fill:#ct-name=a@b.co', 'key:Enter'], 'contact.html'],
  /* the audit of 31 December 2026 (D-59): an address, seats, a removed person and an act survive the way there and back.
   * back: is the button Back of the browser, reload: loads the page again */
  ['40 owner mail','invite-owner',['fill:#owner-email=boss@real.co','text=Upgrade and invite','text=Upgrade now'],'invite-owner-sent.html','The invite went to boss@real.co'],
  ['40 owner mail access','dashboard',['text=Share with your owner','.wf-btn:has-text("Invite your owner")','fill:#owner-email=boss@real.co','main a:has-text("Send invite")','text=Back to dashboard',tab('Owner')],'share-owner-access.html','!marcus@acme.co'],
  ['40 sent reload','dashboard',['text=Share with your owner','.wf-btn:has-text("Invite your owner")','main a:has-text("Send invite")','reload:'],'invite-owner-sent.html','!Starter is on'],
  ['40 paid reload','invite-owner',['text=Upgrade and invite','text=Upgrade now','reload:'],'invite-owner-sent.html','Starter is on, $90'],
  ['41 seats plan','settings-plan-free',['main a.wf-btn[href="upgrade.html"]','fill:#seats=25','text=Upgrade now'],'settings-plan.html','25 of 50'],
  ['41 seats invoice','settings-plan-free',['main a.wf-btn[href="upgrade.html"]','fill:#seats=25','text=Upgrade now'],'settings-plan.html','!Jun 12, 2026'],
  ['41 seats dialog','settings-plan-free',['main a.wf-btn[href="upgrade.html"]','fill:#seats=25','text=Upgrade now','text=Change plan'],'settings-plan-confirm.html','$225 / month'],
  ['41 seats 1,000','settings-plan-free',['a[aria-label="Upgrade to Growth"]','fill:#seats=1000','text=Upgrade now'],'settings-plan-growth.html','1,000 seats'],
  ['41 stop said','settings-plan-free',['a[aria-label="Upgrade to Growth"]','fill:#seats=51','text=Upgrade now','a[aria-label="Change to Starter"]','.wf-dialog .solid'],'settings-plan-growth-scheduled-starter.html','until your team roster has 50 people or fewer'],
  ['42 few team','dashboard-empty',[tab('Team')],'team-roster.html','!72%'],
  ['42 few owner','dashboard-empty',[tab('Owner')],'share-owner.html','!holding steady'],
  ['43 mail after log in','settings-account-email',['fill:#new-email=priya@new.co','text=Send confirmation link','text=confirm your new email','text="Log out"','main >> text="Log in"',S],'settings.html','Logged in as priya@new.co'],
  ['43 growth after log in','settings-plan-growth',[S,'main a[href^="settings-account"]','text="Log out"','main >> text="Log in"',S,'main a[href^="settings-plan"]'],'settings-plan-growth.html'],
  ['43 mail reload','settings-account-email',['fill:#new-email=priya@new.co','text=Send confirmation link','text=confirm your new email','reload:'],'settings-account-email-changed.html','log in with priya@new.co'],
  ['44 back plan','settings-plan',['text=Change plan','.wf-dialog .solid','text=when Growth starts','text=Cancel the change to Growth','back:'],'settings-plan.html'],
  ['44 back planned','settings-plan-growth',['a[aria-label="Change to Starter"]','.wf-dialog .solid','back:','back:'],'settings-plan-growth-scheduled-starter.html'],
  ['44 back mail','settings-account-email-sent',['text=Cancel the change','back:'],'settings-account.html'],
  ['44 back mail done','settings-account-email',['fill:#new-email=priya@new.co','text=Send confirmation link','text=confirm your new email','back:',S],'settings.html','Logged in as priya@new.co'],
  ['44 back paid','dashboard-free',['text=Upgrade to Starter','text=Upgrade now','back:','back:'],'dashboard.html'],
  ['45 removed','team-roster',['a[aria-label="Manage, Yemi O."]','text=Remove from team','.wf-dialog .solid',tab('Dashboard'),tab('Team')],'team-roster.html','17 people'],
  ['45 removed two','team-roster',['a[aria-label="Manage, Yemi O."]','text=Remove from team','.wf-dialog .solid','a[aria-label="Manage, Sam K."]','text=Remove from team','.wf-dialog .solid','reload:'],'team-roster.html?removed=sam','16 people'],
  ['46 pending','team-roster-pending',[tab('Dashboard')],'dashboard-first.html'],
  ['46 empty','team-roster-empty',[tab('Dashboard')],'dashboard-first-noinvite.html'],
  ['46 draft','program-detail-draft',[tab('Dashboard')],'dashboard-noprogram.html'],
  ['46 alert error','threshold-alert-error',[tab('Owner')],'share-owner-dip.html'],
];
const only = process.argv[2] && new RegExp(process.argv[2]), jobs = W.filter(w => !only || only.test(w[0]));
if (!jobs.length) { console.error('no walk has this name'); process.exit(2); }
const b = await open(), base = process.env.BRIO_BASE ? process.env.BRIO_BASE.replace(/\/?$/, '/') : b.url('');
let next = 0, bad = 0;
await Promise.all([0, 1, 2].map(async () => { while (next < jobs.length) {
  const [name, start, steps, end, text] = jobs[next++], ctx = await b.browser.newContext({ viewport: { width: 1280, height: 900 } }), p = await ctx.newPage(), fail = [];
  p.setDefaultTimeout(process.env.BRIO_BASE ? 15000 : 5000);
  p.on('pageerror', e => fail.push('script: ' + e.message));
  try {
    const first = await p.goto(`${base}design/${start.includes('.html') ? start : start + '.html'}`, { waitUntil: 'load' });
    if (!first.ok()) throw new Error(`${first.status()} ${start}`);
    for (const k of steps) {
      if (k.startsWith('fill:')) { const at = k.indexOf('='); await p.locator(k.slice(5, at)).first().fill(k.slice(at + 1)); continue; }
      if (k === 'back:') await p.goBack(); else if (k === 'reload:') await p.reload(); else if (k.startsWith('key:')) await p.keyboard.press(k.slice(4)); else await p.locator(k).first().click();
      await p.waitForLoadState('load'); await p.waitForTimeout(150);
    }
    const got = p.url().split('/').pop(), body = (await p.innerText('body')).replace(/\s+/g, ' ');
    if (got !== end) fail.push(`stands on ${got}, not on ${end}`);
    if (text && (text[0] === '!' ? body.includes(text.slice(1)) : !body.includes(text))) fail.push(`text ${text}`);
  } catch (e) { fail.push(`${e.message.split('\n')[0]} at ${p.url().split('/').pop()}`); }
  if (fail.length) { bad++; console.log(`${name}: ${fail.join('; ')}`); }
  await ctx.close();
} }));
await b.close();
console.log(`${jobs.length} walks, ${bad} failed`);
process.exit(bad ? 1 : 0);
