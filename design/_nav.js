/* Brio - the design-only navigator for the coloured screens (stage 07).
 *
 * Two navigations meet on a coloured screen and they answer different questions.
 * The roadmap sidebar from the root /_nav.js answers "where am I in the project";
 * this file answers "which screen am I on and what else is in colour". It has its
 * own namespace, window.DESIGN_NAV, and never touches window.NAV.
 *
 * A screen carries one empty <nav id="dz-strip"></nav> and loads this file. The
 * strip is prototype chrome: it sits outside .wf-screen, so the markup of the
 * screen itself stays comparable to its grey original, class for class.
 *
 * The only manual edit is a row below. Adding a coloured screen means one row; with no
 * grey file behind it, the row says grey: false and the link to the original is not built.
 *
 * Stage 08 added one thing: the theme switch. It sits in this strip, which means it
 * sits on every coloured screen, and it is here rather than in the root navigator
 * because the roadmap renders the grey stages too and a theme means nothing there.
 */

/* the theme is applied before the first paint, so a screen never flashes light */
(function () {
  try {
    var t = localStorage.getItem('brio-theme');
    if (t) document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();

window.DESIGN_NAV = {
  /* every screen that exists in colour, grouped the way the product is grouped */
  groups: [
    { label: 'Public', screens: [
      { f: 'index.html',                 s: 'Home 0.0' },
      { f: 'home-operator.html',         s: 'Home, operator back' },
      { f: 'home-owner.html',            s: 'Home, owner back' },
      { f: 'pricing.html',               s: 'Pricing 1.0' },
      { f: 'security-privacy.html',      s: 'Security, privacy 1.1' },
      { f: 'signup.html',                s: 'Sign up 2.0' },
      { f: 'signup-error.html',          s: 'Sign up, error' },
      { f: 'signup-loading.html',        s: 'Sign up, submitting' },
      { f: 'login.html',                 s: 'Log in 2.1' },
      { f: 'login-error.html',           s: 'Log in, error' },
      { f: 'login-loading.html',         s: 'Log in, submitting' },
      { f: 'magic-link-sent.html',       s: 'Link sent 2.2' },
      { f: 'link-expired.html',          s: 'Link expired 2.3' },
      { f: 'reset-password-request.html', s: 'Reset request 2.4', grey: false },
      { f: 'reset-password-request-error.html', s: 'Reset request, email not valid', grey: false },
      { f: 'reset-password-request-loading.html', s: 'Reset request, sending', grey: false },
      { f: 'reset-password-request-sent.html', s: 'Reset request, link sent', grey: false },
      { f: 'reset-password.html',        s: 'Reset password 2.4' },
      { f: 'reset-password-error.html',  s: 'Reset, link expired' },
      { f: 'reset-password-loading.html', s: 'Reset, saving' },
      { f: 'reset-password-success.html', s: 'Reset, done' },
      { f: 'contact.html',               s: 'Contact 1.3' },
      { f: 'contact-sent.html',          s: 'Contact, sent' },
      { f: 'contact-error.html',         s: 'Contact, not sent' },
      { f: 'about.html',                 s: 'About 1.2' },
      { f: 'help.html',                  s: 'Help 1.4' },
      { f: 'segment-landing.html',       s: 'Landing 1.5' },
      { f: 'legal.html',                 s: 'Legal 1.6' },
    ] },
    { label: 'Setup', screens: [
      { f: 'onboarding-company.html',         s: 'Company 3.0' },
      { f: 'onboarding-company-error.html',   s: 'Company, save failed' },
      { f: 'onboarding-company-loading.html', s: 'Company, saving' },
      { f: 'onboarding-program.html',         s: 'Program 3.1' },
      { f: 'onboarding-program-loading.html', s: 'Program, pre-select' },
      { f: 'onboarding-program-error.html',   s: 'Program, pre-select failed' },
      { f: 'onboarding-invite.html',          s: 'Invite 3.2' },
      { f: 'onboarding-invite-loading.html',  s: 'Invite, sending' },
      { f: 'invite-send-error.html',          s: 'Invites not sent 3.3' },
    ] },
    { label: 'Operator', screens: [
      { f: 'dashboard.html',             s: 'Dashboard 4.0' },
      { f: 'dashboard-open.html',        s: 'Cycle open' },
      { f: 'dashboard-empty.html',       s: 'Pre-minimum-N' },
      { f: 'dashboard-noprogram.html',   s: 'No program' },
      { f: 'dashboard-alert.html',       s: 'Threshold alert' },
      { f: 'dashboard-loading.html',     s: 'Loading' },
      { f: 'dashboard-error.html',       s: 'Error' },
      { f: 'team-pulse.html',            s: 'Team pulse 4.1' },
      { f: 'team-pulse-empty.html',      s: 'Pulse, minimum-N' },
      { f: 'team-pulse-open.html',       s: 'Pulse, cycle open' },
      { f: 'team-pulse-loading.html',    s: 'Pulse, loading' },
      { f: 'team-pulse-error.html',      s: 'Pulse, error' },
      { f: 'team-pulse-nodata.html',     s: 'Pulse, first run' },
      { f: 'threshold-alert.html',       s: 'Alert 4.2' },
      { f: 'threshold-alert-error.html', s: 'Alert, error' },
      { f: 'threshold-alert-loading.html', s: 'Alert, loading' },
      { f: 'threshold-alert-recovered.html', s: 'Alert, recovered' },
      { f: 'program-library.html',       s: 'Programs 5.0' },
      { f: 'program-library-error.html',   s: 'Programs, error' },
      { f: 'program-library-loading.html', s: 'Programs, loading' },
      { f: 'program-detail.html',          s: 'Program detail 5.1' },
      { f: 'program-detail-draft.html',    s: 'Program, draft' },
      { f: 'program-detail-end.html',      s: 'Program, end dialog' },
      { f: 'program-detail-ended.html',    s: 'Program, ended' },
      { f: 'program-detail-error.html',    s: 'Program, error' },
      { f: 'program-detail-loading.html',  s: 'Program, loading' },
      { f: 'program-detail-notfound.html', s: 'Program, not found' },
      { f: 'check-in-setup.html',          s: 'Check-in setup 5.2' },
      { f: 'check-in-setup-error.html',    s: 'Setup, save failed' },
      { f: 'check-in-setup-loading.html',  s: 'Setup, saving' },
      { f: 'program-library-empty.html', s: 'Programs, no results' },
      { f: 'team-roster.html',           s: 'Team 6.0' },
      { f: 'team-roster-empty.html',     s: 'Team, no members' },
      { f: 'team-roster-pending.html',   s: 'Team, invites out' },
      { f: 'team-roster-open.html',      s: 'Team, cycle open' },
      { f: 'team-roster-loading.html',   s: 'Team, loading' },
      { f: 'team-roster-error.html',     s: 'Team, error' },
      { f: 'team-roster-manage.html',    s: 'Team, manage' },
      { f: 'share-owner.html',           s: 'Owner 7.0' },
      { f: 'invite-owner.html',          s: 'Invite owner 7.1' },
      { f: 'invite-owner-sent.html',     s: 'Invite owner, sent' },
      { f: 'upgrade.html',               s: 'Upgrade 7.2' },
      { f: 'payment-failed.html',        s: 'Payment failed 7.3' },
      { f: 'settings.html',              s: 'Settings 8.0' },
      { f: 'settings-plan.html',         s: 'Plan 8.1' },
      { f: 'settings-plan-confirm.html', s: 'Plan, confirm the change', grey: false },
      { f: 'settings-plan-loading.html', s: 'Plan, changing', grey: false },
      { f: 'settings-plan-error.html', s: 'Plan, change failed', grey: false },
      { f: 'settings-plan-downgrade.html', s: 'Plan, down to Free', grey: false },
      { f: 'settings-plan-scheduled.html', s: 'Plan, change scheduled', grey: false },
      { f: 'settings-plan-scheduled-free.html', s: 'Plan, Free scheduled', grey: false },
      { f: 'settings-privacy.html',      s: 'Privacy center 8.2' },
      { f: 'settings-notifications.html', s: 'Notifications 8.3' },
      { f: 'settings-account.html',      s: 'Account 8.4' },
      { f: 'settings-account-delete.html', s: 'Account, delete' },
    ] },
    { label: 'Owner', screens: [
      { f: 'owner-dashboard.html',       s: 'Owner dashboard 9.0' },
      { f: 'owner-dashboard-empty.html', s: 'No score yet' },
      { f: 'owner-digest.html',          s: 'Monthly digest 9.2' },
    ] },
    { label: 'System', screens: [
      { f: 'not-found.html',             s: 'Not found 11.0' },
      { f: 'server-error.html',          s: 'Server error 11.1' },
      { f: 'maintenance.html',           s: 'Maintenance 11.2' },
      { f: 'cookie-consent.html',        s: 'Cookies 11.3' },
      { f: 'cookie-consent-manage.html', s: 'Cookies, manage' },
      { f: 'toast.html',                 s: 'Toast 11.4' },
    ] },
    { label: 'Employee', screens: [
      { f: 'checkin-entry.html',            s: 'Entry 10.0' },
      { f: 'checkin-privacy.html',          s: 'Before you answer 10.1' },
      { f: 'checkin-questions.html',        s: 'Questions 10.2' },
      { f: 'checkin-questions-loading.html', s: 'Sending' },
      { f: 'checkin-complete.html',         s: 'Done 10.3' },
      { f: 'checkin-expired.html',          s: 'Link expired 10.4' },
      { f: 'checkin-already.html',          s: 'Already answered 10.5' },
      { f: 'checkin-submit-error.html',     s: 'Submit error 10.6' },
    ] },
  ],
};

(function () {
  var mount = document.getElementById('dz-strip');
  if (!mount) return;

  var here = (location.pathname.split('/').pop() || 'index.html');
  var base = window.DESIGN_NAV_BASE || '';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  mount.className = 'dz-strip';
  mount.setAttribute('aria-label', 'Coloured screens');

  var current = null;
  window.DESIGN_NAV.groups.forEach(function (g) {
    g.screens.forEach(function (s) { if (s.f === here) current = { g: g, s: s }; });
  });

  mount.appendChild(el('span', 'dz-id', current ? current.g.label + ', in colour' : 'Coloured screens'));

  /* the group this screen belongs to opens; the others stay one link each */
  window.DESIGN_NAV.groups.forEach(function (g) {
    if (current && g === current.g) {
      g.screens.forEach(function (s) {
        var a = el('a', s.f === here ? 'on' : null, s.s);
        a.href = base + s.f;
        if (s.f === here) a.setAttribute('aria-current', 'page');
        mount.appendChild(a);
      });
    } else {
      var a = el('a', 'dz-group', g.label);
      a.href = base + g.screens[0].f;
      mount.appendChild(a);
    }
  });

  [['All coloured screens', 'overview.html'], ['Component kit', 'kit/kit.html']].forEach(function (pair) {
    var a = el('a', 'dz-out', pair[0]);
    a.href = base + pair[1];
    mount.appendChild(a);
  });

  /* the theme switch. The dark half of every role is written in design/system/tokens.css,
     so nothing here knows a colour: it flips one attribute on <html>. */
  var themeBtn = el('button', 'dz-theme');
  themeBtn.type = 'button';
  function themeLabel() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = dark ? 'Light' : 'Dark';
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', dark ? 'Switch to the light theme' : 'Switch to the dark theme');
  }
  themeBtn.addEventListener('click', function () {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (dark) document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('brio-theme', dark ? 'light' : 'dark'); } catch (e) {}
    themeLabel();
  });
  themeLabel();
  mount.appendChild(themeBtn);

  /* one way only: the grey prototype is frozen and never links forward to colour */
  if (current && current.s.grey !== false) {
    var grey = el('a', 'dz-out', 'Grey original');
    grey.href = base + '../wireframes/' + current.s.f;
    mount.appendChild(grey);
  }

  /* 3.0: the button waits for a name and a size, as IA 3.0 asks. Read from markup that is
   * already there: a disabled submit in a form with a group of Radio options. */
  var form = document.querySelector('.wf-screen form[action]');
  var send = form && form.querySelector('button[type="submit"][disabled]:not([aria-busy])');
  if (send && form.querySelector('[role="radiogroup"]')) {
    var ready = function () {
      var name = form.querySelector('input.wf-input');
      send.disabled = !(name.value.trim() && form.querySelector('input[type="radio"]:checked'));
    };
    form.addEventListener('input', ready);
    ready();
  }

  /* 5.2 opened from a draft or an ended program: saving also starts it, and the button says so.
   * A draft has nothing chosen yet, and the button waits for the first question (IA 5.2). */
  var from = /[?&](draft|ended)\b/.exec(location.search);
  if (from && current && current.s.f === 'check-in-setup.html') {
    var setup = document.querySelector('.wf-content form');
    var save = setup.querySelector('.wf-btn.solid');
    var start = document.createElement('button');
    start.type = 'button';
    start.className = save.className;
    start.textContent = 'Save and activate';
    start.addEventListener('click', function () { location.href = save.href; });
    save.replaceWith(start);
    start.closest('.wf-card').querySelector('.wf-micro').textContent =
      'This starts the program. The first check-in goes out to your team on the send day you chose.';
    if (from[1] === 'draft') {
      var boxes = setup.querySelectorAll('.ci-q input[type="checkbox"]');
      var count = function () {
        var n = setup.querySelectorAll('.ci-q input[type="checkbox"]:checked').length;
        setup.querySelector('.ci-count').textContent = n + ' of 3 selected';
        boxes.forEach(function (b) { b.disabled = n >= 3 && !b.checked; });
        start.disabled = n === 0;
      };
      boxes.forEach(function (b) { b.checked = false; });
      setup.addEventListener('change', count);
      count();
    }
  }

  /* 8.4: Delete account waits for the word DELETE. */
  var word = document.getElementById('del-confirm');
  if (word) {
    var del = word.closest('.wf-dialog').querySelector('.wf-btns button');
    var typed = function () { del.disabled = word.value.trim() !== 'DELETE'; };
    word.addEventListener('input', typed);
    del.addEventListener('click', function () { location.href = 'login.html'; });
    typed();
  }

  /* 11.3: the word beside a consent box says what the box says. */
  document.querySelectorAll('.cookie-cat input:not(:disabled)').forEach(function (box) {
    var word = box.parentNode.querySelector('.wf-status');
    var say = function () { word.textContent = box.checked ? 'On' : 'Off'; word.classList.toggle('on', box.checked); };
    box.addEventListener('change', say);
    say();
  });

  /* the strip is one scrolling line: bring the current screen into it */
  var on = mount.querySelector('a.on');
  if (on) mount.scrollLeft = Math.max(0, on.offsetLeft - 120);
})();
