/* Brio - the registry of the coloured screens and the panel that shows it.
 *
 * A screen carries one navigation: this panel. It replaced the roadmap rail and the strip
 * above the screen, which were two half-answers to one question. The way back into the
 * project is the first link of the panel. The registry has its own namespace,
 * window.DESIGN_NAV, and never touches window.NAV; the hub, overview.html, keeps the roadmap.
 *
 * A screen carries an empty <aside id="ds-panel"></aside>, the first thing in its body,
 * loads _theme.js in the head and this file at the end. The panel is prototype chrome,
 * drawn by _proto.css, and stands outside .wf-screen.
 *
 * The only manual edit is a row below. A label that ends with a number opens a node, and
 * the rows after it are the states of that node, up to the next number. grey: false says that
 * the screen was drawn straight in colour. No link leads from here to the grey prototype (D-55).
 */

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
      { f: 'login-deleted.html',         s: 'Log in, account deleted', grey: false },
      { f: 'login-owner.html', s: 'Log in, the owner logged out', grey: false },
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
      { f: 'onboarding-library.html', s: 'Program, choose another', grey: false },
      { f: 'onboarding-invite.html',          s: 'Invite 3.2' },
      { f: 'onboarding-invite-sent.html', s: 'Invite, sent', grey: false },
      { f: 'onboarding-invite-loading.html',  s: 'Invite, sending' },
      { f: 'invite-send-error.html',          s: 'Invites not sent 3.3' },
    ] },
    { label: 'Operator', screens: [
      { f: 'dashboard.html',             s: 'Dashboard 4.0' },
      { f: 'dashboard-open.html',        s: 'Cycle open' },
      { f: 'dashboard-empty.html',       s: 'Pre-minimum-N' },
      { f: 'dashboard-noprogram.html',   s: 'No program' },
      { f: 'dashboard-alert.html',       s: 'Threshold alert' },
      { f: 'dashboard-first.html', s: 'First week', grey: false },
      { f: 'dashboard-first-noinvite.html', s: 'First week, nobody invited', grey: false },
      { f: 'dashboard-shared.html', s: 'Owner has access', grey: false },
      { f: 'dashboard-free.html', s: 'On Free, no trend', grey: false },
      { f: 'dashboard-loading.html',     s: 'Loading' },
      { f: 'dashboard-error.html',       s: 'Error' },
      { f: 'team-pulse.html',            s: 'Team pulse 4.1' },
      { f: 'team-pulse-empty.html',      s: 'Pulse, minimum-N' },
      { f: 'team-pulse-open.html',       s: 'Pulse, cycle open' },
      { f: 'team-pulse-loading.html',    s: 'Pulse, loading' },
      { f: 'team-pulse-error.html',      s: 'Pulse, error' },
      { f: 'team-pulse-nodata.html',     s: 'Pulse, first run' },
      { f: 'team-pulse-dip.html', s: 'Pulse, dipping', grey: false },
      { f: 'team-pulse-free.html', s: 'Pulse, on Free', grey: false },
      { f: 'threshold-alert.html',       s: 'Alert 4.2' },
      { f: 'threshold-alert-error.html', s: 'Alert, error' },
      { f: 'threshold-alert-loading.html', s: 'Alert, loading' },
      { f: 'threshold-alert-recovered.html', s: 'Alert, recovered' },
      { f: 'program-library.html',       s: 'Programs 5.0' },
      { f: 'program-library-error.html',   s: 'Programs, error' },
      { f: 'program-library-loading.html', s: 'Programs, loading' },
      { f: 'program-library-empty.html', s: 'Programs, no results' },
      { f: 'program-detail.html',          s: 'Program detail 5.1' },
      { f: 'program-detail-saved.html',    s: 'Program, change saved', grey: false },
      { f: 'program-detail-draft.html',    s: 'Program, draft' },
      { f: 'program-detail-draft-move.html', s: 'Program, draft of Move More', grey: false },
      { f: 'program-detail-draft-money.html', s: 'Program, draft of Money Calm', grey: false },
      { f: 'program-detail-draft-ties.html', s: 'Program, draft of Team Ties', grey: false },
      { f: 'program-detail-end.html',      s: 'Program, end dialog' },
      { f: 'program-detail-ended.html',    s: 'Program, ended' },
      { f: 'program-detail-error.html',    s: 'Program, error' },
      { f: 'program-detail-loading.html',  s: 'Program, loading' },
      { f: 'program-detail-notfound.html', s: 'Program, not found' },
      { f: 'check-in-setup.html',          s: 'Check-in setup 5.2' },
      { f: 'check-in-setup-error.html',    s: 'Setup, save failed' },
      { f: 'check-in-setup-loading.html',  s: 'Setup, saving' },
      { f: 'checkin-preview.html', s: 'Setup, preview of the check-in', grey: false },
      { f: 'team-roster.html',           s: 'Team 6.0' },
      { f: 'team-roster-empty.html',     s: 'Team, no members' },
      { f: 'team-roster-pending.html',   s: 'Team, invites out' },
      { f: 'team-roster-open.html',      s: 'Team, cycle open' },
      { f: 'team-roster-sent.html', s: 'Team, invite sent', grey: false },
      { f: 'team-roster-loading.html',   s: 'Team, loading' },
      { f: 'team-roster-error.html',     s: 'Team, error' },
      { f: 'team-roster-manage.html',    s: 'Team, manage' },
      { f: 'team-roster-revoke.html', s: 'Team, revoke an invite', grey: false },
      { f: 'team-roster-member.html', s: 'Team, manage a member', grey: false },
      { f: 'team-roster-remove.html', s: 'Team, remove a member', grey: false },
      { f: 'team-roster-code.html', s: 'Team, regenerate the join code', grey: false },
      { f: 'share-owner.html',           s: 'Owner 7.0' },
      { f: 'share-owner-dip.html', s: 'Owner, dipping team', grey: false },
      { f: 'share-owner-access.html', s: 'Owner, has access', grey: false },
      { f: 'share-owner-revoke.html', s: 'Owner, revoke dialog', grey: false },
      { f: 'invite-owner.html',          s: 'Invite owner 7.1' },
      { f: 'invite-owner-sent.html',     s: 'Invite owner, sent' },
      { f: 'upgrade.html',               s: 'Upgrade 7.2' },
      { f: 'payment-failed.html',        s: 'Payment failed 7.3' },
      { f: 'settings.html',              s: 'Settings 8.0' },
      { f: 'settings-plan.html',         s: 'Plan 8.1' },
      { f: 'settings-plan-free.html', s: 'Plan, on Free', grey: false },
      { f: 'settings-plan-confirm.html', s: 'Plan, confirm the change', grey: false },
      { f: 'settings-plan-loading.html', s: 'Plan, changing', grey: false },
      { f: 'settings-plan-error.html', s: 'Plan, change failed', grey: false },
      { f: 'settings-plan-downgrade.html', s: 'Plan, down to Free', grey: false },
      { f: 'settings-plan-scheduled.html', s: 'Plan, change scheduled', grey: false },
      { f: 'settings-plan-scheduled-free.html', s: 'Plan, Free scheduled', grey: false },
      { f: 'settings-plan-growth.html', s: 'Plan, on Growth', grey: false },
      { f: 'settings-plan-growth-starter.html', s: 'Plan, Growth down to Starter', grey: false },
      { f: 'settings-plan-growth-free.html', s: 'Plan, Growth down to Free', grey: false },
      { f: 'settings-plan-growth-scheduled-starter.html', s: 'Plan, Growth, Starter scheduled', grey: false },
      { f: 'settings-plan-growth-scheduled-free.html', s: 'Plan, Growth, Free scheduled', grey: false },
      { f: 'settings-privacy.html',      s: 'Privacy center 8.2' },
      { f: 'settings-notifications.html', s: 'Notifications 8.3' },
      { f: 'settings-account.html',      s: 'Account 8.4' },
      { f: 'settings-account-email.html', s: 'Account, change the email', grey: false },
      { f: 'settings-account-email-error.html', s: 'Account, new email not valid', grey: false },
      { f: 'settings-account-email-sent.html', s: 'Account, new email to confirm', grey: false },
      { f: 'settings-account-email-changed.html', s: 'Account, email changed', grey: false },
      { f: 'settings-account-password.html', s: 'Account, change the password', grey: false },
      { f: 'settings-account-password-sent.html', s: 'Account, password link sent', grey: false },
      { f: 'settings-account-delete.html', s: 'Account, delete' },
    ] },
    { label: 'Owner', screens: [
      { f: 'owner-dashboard.html',       s: 'Owner dashboard 9.0' },
      { f: 'owner-dashboard-empty.html', s: 'No score yet' },
      { f: 'owner-dashboard-preview.html', s: 'Preview for the operator', grey: false },
      { f: 'owner-dashboard-dip.html', s: 'Owner, dipping team', grey: false },
      { f: 'owner-invite.html', s: 'Owner, invite email', grey: false },
      { f: 'owner-welcome.html', s: 'Owner, first entry', grey: false },
      { f: 'owner-digest.html',          s: 'Monthly digest 9.2' },
      { f: 'owner-digest-dip.html', s: 'Digest, dipping team', grey: false },
      { f: 'owner-digest-preview.html', s: 'Digest, preview for the operator', grey: false },
      { f: 'owner-email.html', s: 'Digest, email settings', grey: false },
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
      { f: 'checkin-left.html', s: 'Left without answering', grey: false },
      { f: 'checkin-questions.html',        s: 'Questions 10.2' },
      { f: 'checkin-questions-loading.html', s: 'Sending' },
      { f: 'checkin-complete.html',         s: 'Done 10.3' },
      { f: 'checkin-expired.html',          s: 'Link expired 10.4' },
      { f: 'checkin-already.html',          s: 'Already answered 10.5' },
      { f: 'checkin-submit-error.html',     s: 'Submit error 10.6' },
    ] },
  ],
};

/* The first number of a node is its cluster, as in ia/docs/sitemap.md. */
window.DESIGN_NAV.clusters = ['Home', 'Public pages', 'Sign up and log in', 'Setup', 'Dashboard and pulse',
  'Programs', 'Team', 'Inviting the owner', 'Settings', 'Owner', 'Employee check-in', 'System'];

(function () {
  var mount = document.getElementById('ds-panel');
  if (!mount) return;

  var root = document.documentElement;
  var here = (location.pathname.split('/').pop() || 'index.html');
  var current = null, node = null, nodes = [];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function link(cls, text, href) { var a = el('a', cls, text); a.href = href; return a; }
  function button(cls, text, label) {
    var b = el('button', cls, text);
    b.type = 'button';
    if (label) { b.setAttribute('aria-label', label); b.title = label; }
    return b;
  }

  window.DESIGN_NAV.groups.forEach(function (g) {
    g.screens.forEach(function (s) {
      var m = /^(.*) (\d+)\.(\d+)$/.exec(s.s), name;
      if (m) {
        nodes.push({ id: m[2] + '.' + m[3], cluster: +m[2], order: +m[3], label: m[1], states: [] });
        name = 'Main state';
      } else {
        name = s.s.replace(/^[^,]*, /, '');
        name = name.charAt(0).toUpperCase() + name.slice(1);
      }
      var n = nodes[nodes.length - 1], st = { f: s.f, name: name, row: s };
      n.states.push(st);
      if (s.f === here) { node = n; current = { g: g, s: s, name: name }; }
    });
  });
  nodes.sort(function (a, b) { return a.cluster - b.cluster || a.order - b.order; });

  /* inside a frame this is the product and not the prototype */
  if (window.self !== window.top) mount.remove(); else panel();

  function panel() {
    mount.setAttribute('aria-label', 'All screens of the product');
    var state = node && node.states.length > 1 ? current.name : '';

    /* folded: the way out, the theme and the name of the screen */
    var strip = el('div', 'ds-strip');
    var open = button('ds-fold', '\u00BB', 'Show the panel ( \\ )');
    var hub = link('ds-fold', '\u2190', 'overview.html');
    hub.setAttribute('aria-label', 'All screens'); hub.title = 'All screens';
    strip.appendChild(open); strip.appendChild(hub);
    strip.appendChild(button('ds-theme ds-theme-dot'));
    if (node) strip.appendChild(el('span', 'ds-strip-name', node.id + ' \u00B7 ' + node.label + (state ? ' \u00B7 ' + state : '')));
    mount.appendChild(strip);

    var head = el('div', 'ds-head');
    head.appendChild(link('ds-hub', '\u2190 All screens', 'overview.html'));
    head.appendChild(button('ds-theme'));
    var fold = button('ds-fold ds-fold-in', '\u00AB', 'Fold the panel ( \\ )');
    head.appendChild(fold);
    head.appendChild(el('span', 'ds-badge', 'Product'));
    if (node) {
      var now = el('p', 'ds-now');
      now.appendChild(el('span', 'ds-node', node.id));
      now.appendChild(document.createTextNode(node.label));
      if (state) now.appendChild(el('span', 'ds-now-state', state));
      head.appendChild(now);
    }
    mount.appendChild(head);

    var tree = el('details', 'ds-tree');
    tree.appendChild(el('summary', null, 'All screens and states'));
    var nav = el('nav'), box = null, last = -1, focus = null;
    nav.setAttribute('aria-label', 'Screens');
    nodes.forEach(function (n) {
      if (n.cluster !== last) {
        last = n.cluster;
        box = el('div', 'ds-group');
        box.appendChild(el('div', 'ds-group-t', n.cluster + ' \u00B7 ' + window.DESIGN_NAV.clusters[n.cluster]));
        nav.appendChild(box);
      }
      var on = n === node, a = link('ds-link' + (on ? ' is-current' : ''), null, n.states[0].f);
      a.appendChild(el('span', 'ds-node', n.id));
      a.appendChild(el('span', null, n.label));
      if (n.states.length > 1 && !on) a.appendChild(el('span', 'ds-count', String(n.states.length)));
      if (on) { focus = a; if (n.states.length === 1) a.setAttribute('aria-current', 'page'); }
      box.appendChild(a);
      if (on && n.states.length > 1) {
        var ul = el('ul', 'ds-states');
        n.states.forEach(function (s) {
          var li = el('li'), sa = link('ds-state' + (s.f === here ? ' is-current' : ''), s.name, s.f);
          if (s.f === here) { sa.setAttribute('aria-current', 'page'); focus = sa; }
          li.appendChild(sa); ul.appendChild(li);
        });
        box.appendChild(ul);
      }
    });
    tree.appendChild(nav);
    mount.appendChild(tree);

    var out = el('div', 'ds-out');
    out.appendChild(el('div', 'ds-group-t', 'Out of the product'));
    out.appendChild(link(null, '\u2190 The whole project', '../index.html'));
    out.appendChild(link(null, 'Design system', 'kit/overview.html'));
    mount.appendChild(out);

    /* wide: the tree is always open and stands where you are. Narrow: it waits behind its summary. */
    var wide = window.matchMedia('(min-width: 900px)');
    function centre() {
      if (!focus || !wide.matches) return;
      var a = focus.getBoundingClientRect(), b = tree.getBoundingClientRect();
      tree.scrollTop += a.top - b.top - (b.height - a.height) / 2;
    }
    function fit() { tree.open = wide.matches; centre(); }
    wide.addEventListener('change', fit);
    tree.addEventListener('toggle', function () { if (wide.matches) tree.open = true; });
    fit();

    /* the choice is kept for the next screen; _theme.js reads it before the first paint */
    function setFold(shut, take) {
      if (shut) root.setAttribute('data-panel', 'closed'); else root.removeAttribute('data-panel');
      try { localStorage.setItem('brio-panel', shut ? 'closed' : 'open'); } catch (e) {}
      if (!shut) centre();
      if (take) (shut ? open : fold).focus({ preventScroll: true });
    }
    fold.addEventListener('click', function () { setFold(true, true); });
    open.addEventListener('click', function () { setFold(false, true); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== '\\' || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea, select')) return;
      e.preventDefault();
      setFold(root.getAttribute('data-panel') !== 'closed', false);
    });

    /* the theme: the dark half of every role is in design/system/tokens.css, this flips one attribute */
    var themes = mount.querySelectorAll('.ds-theme');
    function label() {
      var dark = root.getAttribute('data-theme') === 'dark';
      themes.forEach(function (b) {
        b.textContent = dark ? 'Dark' : 'Light';
        b.setAttribute('aria-label', 'Theme: ' + (dark ? 'dark' : 'light') + '. Switch');
      });
    }
    themes.forEach(function (b) {
      b.addEventListener('click', function () {
        var dark = root.getAttribute('data-theme') === 'dark';
        if (dark) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('brio-theme', dark ? 'light' : 'dark'); } catch (e) {}
        label();
      });
    });
    label();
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

  /* 0.0 and 1.0: the number of people sets the price of every plan and the plan that fits. */
  var seats = document.querySelector('.wf-seats input');
  if (seats) {
    var plans = document.querySelectorAll('[data-rate]'), chip = document.querySelector('.wf-plan .wf-tag');
    var count = function () {
      var n = +seats.value, fit = n <= 10 ? 0 : n <= 50 ? 1 : 2;
      document.querySelector('.wf-seats output').textContent = n;
      plans.forEach(function (p, i) {
        var rate = +p.getAttribute('data-rate'), fits = i === fit;
        p.querySelector('.tot').textContent = i === 0 ? (n <= 10 ? 'Covers your whole team' : 'Covers up to 10 people, your team has ' + n)
          : i === 1 && n > 50 ? 'Covers up to 50 people, your team has ' + n : '$' + (rate * n).toLocaleString('en-US') + ' a month for ' + n + ' people';
        p.classList.toggle('rec', fits);
        var choose = p.querySelector('.wf-btn');   /* an owner has none: the operator changes the plan */
        if (choose) choose.classList.toggle('solid', fits);
        if (fits) p.querySelector('.ph').appendChild(chip);
      });
    };
    seats.addEventListener('input', count);
    count();
  }

  /* 5.2: one to three questions, and a fourth cannot be chosen, on every way in. Opened from a draft or
   * an ended program, saving also starts it, and the button says so. A draft has nothing chosen yet, and
   * a program asks its own questions (audit R67, R84). */
  var setup = document.querySelector('.wf-content form .ci-q') && document.querySelector('.wf-content form');
  if (setup && setup.querySelector('.ci-count')) {
    var from = /[?&](draft|ended)\b(?:=(\w+))?/.exec(location.search), save = setup.querySelector('.wf-btn.solid');
    if (from) {
      var start = el('button', save.className, 'Save and activate');
      start.type = 'button';
      start.addEventListener('click', function () { location.href = from[1] === 'draft' ? 'dashboard-first.html' : 'team-pulse-open.html'; });
      setup.querySelector('.wf-btns + .wf-micro').textContent =
        'This starts the program. The first check-in goes out now, or on Monday if you start on a Friday or at the weekend.';
      save.replaceWith(start); save = start;
      var own = {
        move:  ['Move More', 'Did you find time to move this week?', 'How easy was it to step away from your desk?', 'Did the shared goal feel within reach?', 'How has work felt this week?'],
        money: ['Money Calm', 'How settled did you feel about money this week?', 'How clear is your pay and what comes with it?', 'Do you know who to ask about pay?', 'How has work felt this week?'],
        ties:  ['Team Ties', 'How connected did you feel to the team?', 'Did you feel supported this week?', 'Did you talk with someone outside your usual work?', 'How has work felt this week?']
      }[from[2]];
      var home = 'program-detail-' + from[1] + (own ? '-' + from[2] : '') + '.html';
      document.querySelectorAll('.wf-content a[href="program-detail.html"]').forEach(function (a) { a.setAttribute('href', home); });
      if (own) {
        var lead = document.querySelector('.wf-content .wf-lead');
        document.querySelector('.wf-content .wf-eyebrow a[href="' + home + '"]').textContent = own[0];
        lead.textContent = lead.textContent.replace('Steady Weeks', own[0]);
        setup.querySelectorAll('.ci-q .qt').forEach(function (q, i) { q.textContent = own[i + 1]; });
      }
    }
    var boxes = setup.querySelectorAll('.ci-q input[type="checkbox"]');
    var tally = function () {
      var n = setup.querySelectorAll('.ci-q input[type="checkbox"]:checked').length;
      setup.querySelector('.ci-count').textContent = n + ' of 3 selected';
      boxes.forEach(function (b) { b.disabled = n >= 3 && !b.checked; });
      if (save.tagName === 'BUTTON') save.disabled = n === 0;
      else if (n) save.removeAttribute('aria-disabled'); else save.setAttribute('aria-disabled', 'true');
    };
    if (from && from[1] === 'draft') boxes.forEach(function (b) { b.checked = false; });
    try {   /* the preview gives back the program and the questions that were chosen */
      var kept = JSON.parse(sessionStorage.getItem('brio-setup'));
      if (kept && kept.back && kept.q === location.search) boxes.forEach(function (b, i) { b.checked = kept.on[i]; });
      sessionStorage.removeItem('brio-setup');
      setup.closest('.wf-screen').querySelectorAll('a[href="checkin-preview.html"]').forEach(function (a) {
        a.addEventListener('click', function () {
          sessionStorage.setItem('brio-setup', JSON.stringify({ q: location.search, on: [].map.call(boxes, function (b) { return b.checked; }) }));
        });
      });
    } catch (e) {}
    save.addEventListener('click', function (e) { if (save.getAttribute('aria-disabled')) e.preventDefault(); });
    setup.addEventListener('change', tally);
    tally();
  }

  /* 7.2: the total follows the seats, and there is a seat for everyone on the team. From Free, Growth is paid
   * here too, and it has no upper size (D-55). */
  var paid = document.getElementById('seats'), total = document.querySelector('.price-total');
  var grow = here === 'upgrade.html' && /[?&]plan=growth\b/.test(location.search);
  if (grow) {
    document.getElementById('up-title').textContent = 'Upgrade to Growth';
    document.querySelector('.wf-dialog-h + .wf-micro').textContent = 'Turns on the owner dashboard, the full pulse with trends, multi-team, and integrations, for a team of any size. You can leave without being charged.';
    paid.removeAttribute('max');
  }
  if (paid && total) {
    var rate = grow ? 9 : 5, bill = function () {
      var n = Math.max(+paid.min, Math.min(+paid.max || Infinity, Math.round(+paid.value) || 0));
      total.querySelector('.wf-micro').textContent = n.toLocaleString('en-US') + ' seats \u00D7 $' + rate + ', billed monthly';
      total.querySelector('.big').textContent = '$' + (n * rate).toLocaleString('en-US') + ' / month';
      return n;
    };
    paid.addEventListener('input', bill);
    paid.addEventListener('change', function () { paid.value = bill(); });
    bill();
  }

  /* 1.4: the search filters the answers on the page; 11.0 sends its words here. */
  var find = document.querySelector('.wf-content form[role="search"] input[name="q"]'), rows = document.querySelectorAll('.wf-list-row.qa');
  if (find && rows.length) {
    var none = el('p', 'wf-body', 'No answer matches. Try another word, or contact support below.');
    none.setAttribute('role', 'status'); none.hidden = true;
    find.form.after(none);
    var look = function () {
      var words = find.value.trim().toLowerCase(), found = 0;
      rows.forEach(function (r) { r.hidden = r.textContent.toLowerCase().indexOf(words) < 0; if (!r.hidden) found++; });
      document.querySelectorAll('.wf-part').forEach(function (p) { if (p.querySelector('.qa')) p.hidden = !p.querySelector('.qa:not([hidden])'); });
      none.hidden = found > 0;
    };
    find.value = new URLSearchParams(location.search).get('q') || '';
    find.addEventListener('input', look);
    find.form.addEventListener('submit', function (e) { e.preventDefault(); look(); });
    look();
  }

  /* 1.3: checked on submit, the focus goes to the first wrong field, and it is checked again while it
   * is corrected (D-39). The address is checked by its shape only. */
  var letter = document.querySelector('.wf-content form textarea[required]');
  if (letter && current && current.s.f === 'contact.html') {
    var words13 = { name: 'Enter your name.', email: 'Enter an email we can reply to, like you@company.com.', message: 'Write your message.' };
    var needs = [].slice.call(letter.form.querySelectorAll('[required]'));
    var check = function (x) {
      var bad = !x.value.trim() || !x.validity.valid, id = x.id + '-err', msg = document.getElementById(id);
      if (bad && !msg) { msg = el('span', 'wf-err', words13[x.name]); msg.id = id; x.after(msg); }
      if (!bad && msg) msg.remove();
      if (bad) { x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', id); }
      else { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); }
      return bad;
    };
    needs.forEach(function (x) { x.addEventListener('input', function () { if (x.getAttribute('aria-invalid')) check(x); }); });
    var post = letter.form.querySelector('.wf-btn.solid');
    post.addEventListener('click', function (e) {
      var wrong = needs.filter(check);
      if (wrong.length) { e.preventDefault(); wrong[0].focus(); }
    });
    letter.form.addEventListener('submit', function (e) { e.preventDefault(); post.click(); });
  }

  /* 6.0 and 6.1: Manage opens the person it stands beside, and the list says what was done (audit R100, R22). */
  var people = [].slice.call(document.querySelectorAll('.wf-list-row a[href*="?who="]'));
  if (people.length) {
    var ask6 = /[?&](who|removed|revoked|resent)=([a-z]+)/.exec(location.search), left6 = [];
    try {   /* a person who was removed, or an invite that was revoked, does not come back to the list */
      var kept6 = JSON.parse(sessionStorage.getItem('brio-state')) || {};
      left6 = kept6.left || [];
      if (ask6 && /^re(moved|voked)$/.test(ask6[1]) && left6.indexOf(ask6[2]) < 0) { kept6.left = left6.concat(ask6[2]); sessionStorage.setItem('brio-state', JSON.stringify(kept6)); }
    } catch (e) {}
    people = people.filter(function (a) {
      var id = a.search.slice(5), gone = left6.indexOf(id) >= 0 && !(ask6 && ask6[2] === id);
      if (gone) a.closest('.wf-list-row').remove();
      return !gone;
    });
    var head6 = document.querySelector('[aria-label="Members"] h2');
    if (head6 && left6.length) head6.textContent = head6.textContent.replace(/^\d+/, people.length);
    try {   /* the dialog goes back to the list it was opened from: 6.0, the open week or the pending invites */
      if (/^team-roster(-open|-pending)?\.html$/.test(here)) sessionStorage.setItem('brio-team', here);
      var list6 = sessionStorage.getItem('brio-team');
      if (list6) document.querySelectorAll('.wf-dialog a[href^="team-roster.html"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').replace('team-roster.html', list6)); });
    } catch (e) {}
    var hit6 = ask6 && people.filter(function (a) { return a.search === '?who=' + ask6[2]; })[0];
    if (hit6) {
      var line = hit6.closest('.wf-list-row'), name = line.querySelector('.who').firstChild.data.trim(), mail = line.querySelector('small').textContent;
      if (ask6[1] === 'who') {
        document.querySelectorAll('.wf-dialog [data-who]').forEach(function (x) { x.textContent = name; });
        document.querySelectorAll('.wf-dialog [data-mail]').forEach(function (x) { x.textContent = mail; });
        document.querySelectorAll('.wf-dialog a[href*="?"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href').replace(/=[a-z]+$/, '=' + ask6[2])); });
      } else {
        var count6 = document.querySelector('[aria-label="Members"] h2');
        if (ask6[1] !== 'resent') { line.remove(); count6.textContent = (people.length - 1) + count6.textContent.replace(/^\d+/, ''); }
        var done = el('p', 'wf-body', { removed: name + ' is no longer on the team.', revoked: 'The invite for ' + name + ' is revoked.', resent: 'The invite went to ' + mail + ' again.' }[ask6[1]]);
        done.setAttribute('role', 'status');
        count6.after(done);
        count6.scrollIntoView({ block: 'center' });
      }
    }
  }

  /* 3.2 and 6.0: an invite says where it went, and a wrong address is told under the field (audit R26). */
  var to = document.getElementById('invite-email');
  if (to) {
    var send6 = to.parentNode.querySelector('.wf-btn'), tell = function (cls, role, text) {
      var old = to.closest('.wf-field').querySelector('.wf-err, [role="status"]');
      if (old) old.remove();
      var m = el('p', cls, text); m.setAttribute('role', role); m.id = 'invite-say'; to.parentNode.after(m);
    };
    var post6 = function (e) {
      e.preventDefault();
      var a = to.value.trim();
      if (!a || !to.validity.valid) {
        tell('wf-err', 'alert', 'Enter a work email, like name@company.com.');
        to.setAttribute('aria-invalid', 'true'); to.setAttribute('aria-describedby', 'invite-say'); to.focus();
        return;
      }
      to.removeAttribute('aria-invalid'); to.removeAttribute('aria-describedby');
      tell('wf-body', 'status', 'The invite went to ' + a + '.');
      var all = document.querySelector('[aria-label="Members"] .wf-list'), h = document.querySelector('[aria-label="Members"] h2');
      if (all && h) {
        var r = el('div', 'wf-list-row'); r.setAttribute('role', 'listitem');
        r.append(el('span', 'who', a), el('span', 'wf-status', 'Invited'));
        all.prepend(r);
        h.textContent = h.textContent.replace(/^\d+/, function (x) { return +x + 1; });
      }
      to.value = '';
    };
    send6.addEventListener('click', post6);
    to.addEventListener('keydown', function (e) { if (e.key === 'Enter') post6(e); });
  }

  /* 2.0: the plan chosen on the price page is named (audit R29). */
  var plan = /[?&]plan=(starter|growth)\b/.exec(location.search);
  if (plan && current && current.s.f === 'signup.html') {
    var chose = el('p', 'wf-body', plan[1] === 'starter' ? 'You chose Starter, $5 / seat / month. ' : 'You chose Growth, $9 / seat / month. ');
    chose.append('Setup starts on Free, and you upgrade in Settings when you are ready.');
    document.querySelector('.wf-narrow .wf-lead').after(chose);
  }

  /* 2.2 asked for at sign up: the link opens setup, not the dashboard (audit R25). */
  if (current && current.s.f === 'magic-link-sent.html' && /[?&]signup\b/.test(location.search)) {
    var on22 = document.querySelector('.wf-narrow a[href="dashboard.html"]');
    on22.setAttribute('href', 'onboarding-company.html');
    on22.parentNode.firstChild.data = 'Opened the link already? Continue to ';
    on22.textContent = 'setup';
    document.querySelector('.wf-narrow a[href="login.html"]').setAttribute('href', 'signup.html');
    document.querySelectorAll('.wf-appbar a[href="login.html"]').forEach(function (a) { a.setAttribute('href', 'signup.html'); a.textContent = 'Back to sign up'; });
  }

  /* 5.2, the preview: the way back is the page it was opened from (audit R62). */
  if (current && current.s.f === 'checkin-preview.html' && /[?&]privacy\b/.test(location.search)) {
    var out52 = document.querySelector('.wf-ask .wf-btn');
    out52.setAttribute('href', 'settings-privacy.html'); out52.textContent = 'Back to Privacy center';
  }

  if (current && current.s.f === 'checkin-preview.html') try {
    var kept52 = JSON.parse(sessionStorage.getItem('brio-setup'));
    if (kept52) document.querySelectorAll('.wf-screen a[href="check-in-setup.html"]').forEach(function (a) {
      a.setAttribute('href', 'check-in-setup.html' + kept52.q);
      a.addEventListener('click', function () { kept52.back = true; sessionStorage.setItem('brio-setup', JSON.stringify(kept52)); });
    });
  } catch (e) {}

  /* 9.2: Unsubscribe turns the digest off at once, and the page says so (audit R28). */
  var digest = document.getElementById('digest');
  if (digest) {
    var say92 = function () {
      document.getElementById('digest-say').textContent = digest.getAttribute('aria-checked') === 'true'
        ? 'The next digest comes at the start of September.' : 'You are unsubscribed. The digest stops now, and the dashboard stays open to you.';
    };
    digest.addEventListener('change', say92);
    if (/[?&]off\b/.test(location.search)) { digest.setAttribute('aria-checked', 'false'); digest.classList.remove('on'); digest.lastChild.data = 'Off'; say92(); }
  }

  /* 2.2 asked for by an owner: the address and the way on are theirs (audit R101). */
  if (current && current.s.f === 'magic-link-sent.html' && /[?&]owner\b/.test(location.search)) {
    document.querySelector('.wf-lead strong').textContent = 'marcus@acme.co';
    document.querySelector('.wf-narrow a[href="dashboard.html"]').setAttribute('href', 'owner-dashboard.html');
    document.querySelectorAll('.wf-screen a[href="login.html"]').forEach(function (a) { a.setAttribute('href', 'login-owner.html'); });
  }

  /* 0.0 to 3.1: the program chosen on the home page is the one that setup confirms. */
  var picked = null;
  try {
    var ask = /[?&]program=(move|money|ties|steady)\b/.exec(location.search);
    if (ask) sessionStorage.setItem('brio-program', ask[1]);
    picked = sessionStorage.getItem('brio-program');
  } catch (e) {}
  if (current && current.s.f === 'onboarding-program.html' && { move: 1, money: 1, ties: 1 }[picked]) {
    var mine = { move: ['move-more', 'Move More', 'Physical. Small movement goals the team shares in aggregate. Encouragement, never a leaderboard.'],
      money: ['money-calm', 'Money Calm', 'Financial. A low-pressure read on how settled the team feels about money stress this week.'],
      ties: ['team-ties', 'Team Ties', 'Social. A sense of how connected people feel to the team, reported as a share, never as who.'] }[picked];
    var land = document.querySelector('.wf-ground');
    land.setAttribute('data-sky', mine[0]);
    land.querySelector('h2').textContent = mine[1];
    land.querySelector('p').textContent = mine[2];
    land.querySelector('.badges').remove();
    document.querySelector('.wf-content h1').textContent = 'The program you chose';
    document.querySelector('.wf-content .wf-lead').textContent = 'You picked ' + mine[1] + '. Confirm it, or browse other programs.';
  }

  /* 11.3: a choice about cookies returns to the page it was opened from. */
  try {
    if (/^cookie-consent/.test(here)) {
      var back = sessionStorage.getItem('brio-back');
      if (back) document.querySelectorAll('.wf-dialog a[href="index.html"], .wf-dialog a[href="cookie-consent.html"], .cookie-banner a[href="index.html"]').forEach(function (a) { a.setAttribute('href', back); });
    } else sessionStorage.setItem('brio-back', here);
  } catch (e) {}

  /* 10.2: Send answers waits for a choice (audit R57). */
  var send102 = document.getElementById('send-answers');
  if (send102) {
    var chosen = function () { send102.disabled = !send102.form.querySelector('input:checked'); };
    send102.form.addEventListener('change', chosen);
    send102.addEventListener('click', function () { location.href = 'checkin-questions-loading.html'; });
    chosen();
  }

  /* 8.4: Delete account waits for the word DELETE. */
  var word = document.getElementById('del-confirm');
  if (word) {
    var del = word.closest('.wf-dialog').querySelector('.wf-btns button');
    var typed = function () { del.disabled = word.value.trim() !== 'DELETE'; };
    word.addEventListener('input', typed);
    del.addEventListener('click', function () { location.href = 'login-deleted.html'; });
    typed();
  }

  /* The name Brio on a public page opens the home of the person who is logged in (audit R59).
   * The last page behind the log in says who that is; the home of a guest, 2.x and the check-in end it. */
  if (current) {
    var f = current.s.f, who = null;
    try { who = sessionStorage.getItem('brio-who'); } catch (e) {}
    if (f === 'home-owner.html' || f === 'owner-welcome.html' || /^owner-dashboard(-empty|-dip)?\.html$/.test(f)) who = 'owner';
    else if (f === 'home-operator.html' || document.querySelector('.wf-tabs')) who = 'operator';
    else if (f === 'index.html' || node.cluster === 2 || node.cluster === 10) who = null;
    try { if (who) sessionStorage.setItem('brio-who', who); else sessionStorage.removeItem('brio-who'); } catch (e) {}
    visit(f, who);
  }

  /* The state a person is in goes with them: a tab, a way back and a link of the settings lead to the page of
   * the same week, plan, program and owner, not to the main state (D-55). The page that shows a state sets it,
   * the shared pages read it. The product knows this from its data. */
  function visit(f, who) {
    var key = 'brio-state', st = {};
    try { st = JSON.parse(sessionStorage.getItem(key)) || {}; } catch (e) {}
    /* A guest, a new account and an employee start from nothing. Logging in or a new password does not: the account is the same. */
    if (/^(index|signup|login-deleted)/.test(f) || node.cluster === 10) st = {};
    /* Back in the browser opens a page that an act has ended: a cancelled change, a plan already paid. It leads to what is true now. */
    var over = st.over = st.over || {}, trip = performance.getEntriesByType('navigation')[0];
    if (over[f]) {
      if (trip && trip.type === 'back_forward') { location.replace(over[f]); return; }
      delete over[f];
    }
    window.addEventListener('pageshow', function (e) {   /* the page came back whole from the memory of the browser */
      if (!e.persisted) return;
      var now = {};
      try { now = JSON.parse(sessionStorage.getItem(key)) || {}; } catch (x) {}
      if (now.over && now.over[f]) { location.replace(now.over[f]); return; }
      Object.keys(st).forEach(function (k) { delete st[k]; });
      Object.assign(st, now); over = st.over = st.over || {};
    });
    var weeks = { 'dashboard.html': 'steady', 'dashboard-free.html': 'steady', 'dashboard-shared.html': 'steady', 'team-pulse-free.html': 'steady',
      'threshold-alert-recovered.html': 'steady', 'dashboard-alert.html': 'dip', 'threshold-alert.html': 'dip', 'team-pulse-dip.html': 'dip',
      'share-owner-dip.html': 'dip', 'dashboard-open.html': 'open', 'team-pulse-open.html': 'open', 'team-roster-open.html': 'open',
      'dashboard-first.html': 'first', 'dashboard-first-noinvite.html': 'noinvite', 'dashboard-empty.html': 'few', 'team-pulse-empty.html': 'few',
      'dashboard-noprogram.html': 'ended', 'program-detail-ended.html': 'ended', 'program-library-empty.html': 'ended', 'team-pulse-nodata.html': 'ended',
      'program-detail-draft.html': 'ended', 'team-roster-pending.html': 'first', 'team-roster-empty.html': 'noinvite',
      'threshold-alert-loading.html': 'dip', 'threshold-alert-error.html': 'dip' };
    if (weeks[f]) st.week = weeks[f];
    else if (f === 'team-pulse.html' && st.week !== 'ended') st.week = 'steady';   /* the results of an ended program stand here too */
    if (/^onboarding-|^(dashboard|team-pulse|settings-plan)-free\.html$/.test(f) || (!st.plan && /^dashboard-first/.test(f))) st.plan = 'free';
    else if (/^settings-plan-growth/.test(f)) st.plan = 'growth';
    else if (/^settings-plan/.test(f) || (st.plan !== 'growth' && /^(dashboard|dashboard-shared|dashboard-alert|team-pulse|team-pulse-dip|share-owner-access|invite-owner-sent)\.html$/.test(f))) st.plan = 'starter';
    if (st.plan === 'free') st.seats = null;
    if (/^(dashboard-shared|share-owner-access|invite-owner-sent)\.html$/.test(f)) st.owner = true;
    else if (/^(dashboard|dashboard-free|share-owner)\.html$/.test(f)) st.owner = false;
    if (f === 'settings-plan-scheduled.html') st.next = 'Growth';
    else if (f === 'settings-plan-growth-scheduled-starter.html') st.next = 'Starter';
    else if (/^settings-plan(-growth)?-scheduled-free\.html$/.test(f)) st.next = 'Free';
    else if (/^settings-plan(-free|-growth)?\.html$/.test(f)) st.next = null;
    if (/^owner-(dashboard|digest)-dip\.html$/.test(f)) st.read = 'dip';
    else if (/^owner-(dashboard|digest)\.html$/.test(f)) st.read = 'steady';
    var origin = st.from;
    if (f !== 'upgrade.html' && f !== 'payment-failed.html') st.from = f;
    var keep = function () { try { sessionStorage.setItem(key, JSON.stringify(st)); } catch (e) {} };
    keep();

    var free = st.plan === 'free';
    var home = { dip: 'dashboard-alert.html', open: 'dashboard-open.html', first: 'dashboard-first.html', noinvite: 'dashboard-first-noinvite.html',
      few: 'dashboard-empty.html', ended: 'dashboard-noprogram.html' }[st.week] || (st.owner ? 'dashboard-shared.html' : free ? 'dashboard-free.html' : 'dashboard.html');
    var read = st.read === 'dip' ? 'owner-dashboard-dip.html' : 'owner-dashboard.html';
    var grown = 'settings-plan-growth' + (st.next ? '-scheduled-' + st.next.toLowerCase() : '') + '.html';
    var to = { 'dashboard.html': home, 'owner-dashboard.html': read,
      'team-roster.html': { open: 'team-roster-open.html', first: 'team-roster-pending.html', noinvite: 'team-roster-empty.html' }[st.week],
      'program-library.html': st.week === 'ended' ? 'program-library-empty.html' : null,
      'share-owner.html': st.owner ? 'share-owner-access.html' : st.week === 'dip' ? 'share-owner-dip.html' : null,
      'settings-plan.html': free ? 'settings-plan-free.html' : st.plan === 'growth' ? grown : st.next ? 'settings-plan-scheduled' + (st.next === 'Free' ? '-free' : '') + '.html' : null,
      'settings-plan-growth.html': grown, 'settings-account.html': st.mail ? 'settings-account-email-sent.html' : null };
    if (f === 'share-owner-revoke.html') delete to['share-owner.html'];          /* here the link is the act itself */
    if (/^settings-plan(-growth)?-scheduled/.test(f)) delete to['settings-plan' + (st.plan === 'growth' ? '-growth' : '') + '.html'];     /* and here: "Cancel the change" */
    if (f === 'settings-account-email-sent.html') delete to['settings-account.html'];
    document.querySelectorAll('.wf-screen a[href], .wf-overlay a[href]').forEach(function (a) {
      var t = to[a.getAttribute('href')];
      if (t) a.setAttribute('href', t);
    });
    var at = function (sel, fn) { document.querySelectorAll(sel).forEach(fn); };
    var done = function (page, now) { over[page] = now; delete over[now]; };

    /* An act ends the page it was made on, for the button Back of the browser. */
    at('.wf-content a[href]', function (a) {   /* 8.1 and 8.4: "Cancel the change" */
      if (/^Cancel the change/.test(a.textContent.trim())) a.addEventListener('click', function () { done(f, a.getAttribute('href')); keep(); });
    });
    if (/^settings-plan/.test(f)) at('.wf-dialog a[href*="-scheduled"]', function (a) {
      a.addEventListener('click', function () {
        if (/^(Stay|Keep) /.test(a.textContent.trim())) return;
        if (st.next) over[to['settings-plan.html']] = a.getAttribute('href');
        done(st.plan === 'growth' ? 'settings-plan-growth.html' : 'settings-plan.html', a.getAttribute('href')); keep();
      });
    });

    /* 4.0 closed with fewer than 5 answers: no share of the team, and no word about it, on any other page. */
    if (st.week === 'few' && /^team-roster/.test(f)) at('.wf-content section[aria-label="Participation"] > div', function (x) {
      x.querySelector('.huge').textContent = 'No share';
      x.querySelector('.wf-lead').textContent = 'The last cycle closed with fewer than 5 answers. That way no single answer can be singled out.';
    });
    if (f === 'share-owner.html' && /^(few|open|first|noinvite)$/.test(st.week)) {
      at('.wf-say .means > p', function (p) { p.textContent = p.textContent.replace(/^Your team's pulse is holding steady.*?owner\. /, ''); });
      at('.wf-content figcaption', function (x) { x.textContent = 'An example of the owner\'s view. Aggregate only, never who.'; });
    }

    /* 7.1 to 7.2, 7.3 and 7.0: the address of the owner that was typed. */
    if (f === 'invite-owner.html') at('#owner-email', function (x) {
      if (st.to) x.value = st.to;
      at('.wf-content form .wf-btn.solid', function (a) {
        a.addEventListener('click', function () { st.to = x.value.trim().toLowerCase(); if (!free) st.bought = false; keep(); });
      });
    });
    else if (st.to) {
      at('.wf-screen input[value="marcus@acme.co"]', function (x) { x.value = st.to; });
      if (/^(invite-owner-sent|share-owner-(access|revoke)|owner-(email|welcome))\.html$/.test(f)) {
        var walk7 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t7;
        while ((t7 = walk7.nextNode())) t7.data = t7.data.split('marcus@acme.co').join(st.to);
      }
    }

    /* 4.1 after the owner has access: nothing left to share (audit R97). */
    if (st.owner && /^team-pulse(-dip)?\.html$/.test(f)) at('.wf-say .wf-btns a[href^="share-owner"]', function (a) {
      if (a.classList.contains('solid')) a.nextElementSibling.classList.add('solid');
      a.remove();
    });

    /* 7.0 and 7.1 on a paid plan: the owner dashboard is included, and nothing is sold twice. */
    if (st.plan && !free) {
      if (/^share-owner(-dip)?\.html$/.test(f)) at('.wf-say .means > p', function (p) {
        p.textContent = p.textContent.replace('The owner dashboard is a paid feature. You turn it on when you invite your owner.', 'Your plan includes the owner dashboard.');
      });
      if (f === 'invite-owner.html') {
        at('.wf-content .wf-lead', function (p) { p.textContent = 'Enter your owner\'s email. Your plan includes the owner dashboard, so there is nothing more to pay.'; });
        at('aside[aria-label="Plan comparison"]', function (x) { x.remove(); });
        at('a[href="upgrade.html"]', function (a) { a.setAttribute('href', 'invite-owner-sent.html'); a.textContent = 'Send invite'; });
      }
    }
    if (f === 'invite-owner-sent.html') {
      if (st.bought === false) at('.wf-say .means > p', function (p) { p.textContent = p.textContent.replace(/^Starter is on.*? seats\. /, ''); });
      else if (st.seats) at('.wf-say .means > p', function (p) { p.textContent = p.textContent.replace('$90 / month for 18', '$' + st.seats * 5 + ' / month for ' + st.seats); });
    }

    /* 7.2 goes back to the page it was opened from. Only 7.1 has an invite to send. */
    if (f === 'upgrade.html') {
      var asked = origin === 'invite-owner.html' || !origin, after = { 'team-pulse-free.html': 'team-pulse.html', 'settings-plan-free.html': 'settings-plan.html' }[origin] || 'dashboard.html';
      if (grow) after = 'settings-plan-growth.html';
      if (!asked) {
        at('.wf-dialog a[href="invite-owner-sent.html"]', function (a) { a.setAttribute('href', after); });
        at('.wf-dialog a[href^="share-owner"]', function (a) { a.setAttribute('href', origin); });
      }
      at('.wf-dialog .wf-btn.solid', function (a) {
        a.addEventListener('click', function () { st.plan = grow ? 'growth' : 'starter'; st.seats = bill(); st.bought = asked;
          over['settings-plan-free.html'] = grow ? 'settings-plan-growth.html' : 'settings-plan.html'; over['dashboard-free.html'] = 'dashboard.html'; over['team-pulse-free.html'] = 'team-pulse.html';
          keep(); });
      });
    }

    /* 8.1 on a plan bought on 7.2: the seats that were paid for, and the one invoice there is. */
    if (/^settings-plan/.test(f) && !free && st.seats) {
      var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t8, n8 = st.seats, num = function (n) { return n.toLocaleString('en-US'); }, usd = function (n) { return '$' + num(n); };
      at('.wf-content section[aria-label="Invoices"] .wf-list-row:nth-child(n + 2)', function (r) { r.remove(); });
      while ((t8 = walk.nextNode())) {   /* Starter is paid for the people it covers, up to 50 (D-57) */
        var s8 = Math.min(n8, 50);
        t8.data = t8.data.replace(/\b18(?= (seats|people|of 50)|\s*$)/, num(/\$90|\u00D7 \$5|of 50/.test(t8.data) ? s8 : n8)).replace('$162', usd(n8 * 9)).replace('$90', usd(s8 * 5));
      }
      at('.wf-usebar', function (x) { x.setAttribute('aria-label', s8 + ' of 50 seats used'); x.firstElementChild.style.width = s8 * 2 + '%'; });
      if (n8 > 50 && f === 'settings-plan-growth-scheduled-starter.html') at('.wf-content .wf-lead[role="status"]', function (x) {
        x.append(' New check-ins stop on that date until your ', link('', 'team roster', 'team-roster.html'), ' has 50 people or fewer.');
      });
      if (n8 > 50 && f === 'settings-plan-growth-starter.html') at('.wf-dialog .wf-list', function (l) {   /* D-41: never refused, and it says what stops */
        var r = el('div', 'wf-list-row'), w = el('span', 'who', 'New check-ins stop on Sep 12, 2026 ');
        w.append(el('small', '', 'Your team has ' + num(n8) + ' people and Starter covers up to 50. They start again when your team roster has 50 people or fewer. Nobody is removed automatically.'));
        r.setAttribute('role', 'listitem'); r.append(w); l.append(r);
      });
    }

    /* 8.4: the name is saved in place, a new email waits until its link is opened. */
    account(f, st, keep, at, done);

    /* 6.0: a new join code stops the old one, and every page of the team shows the new one. */
    var codes = ['STEADY-OTTER', 'CALM-HERON', 'QUIET-MAPLE', 'CLEAR-RIVER'], fresh6 = /[?&]code=new\b/.test(location.search);
    if (fresh6) {
      st.code = ((st.code || 0) + 1) % codes.length; keep();
      history.replaceState(null, '', location.pathname);   /* a reload does not make one more */
    }
    if (st.code) {
      at('#join-link', function (x) { x.value = 'brio.app/join/' + codes[st.code].toLowerCase(); });
      at('[data-code]', function (x) { x.textContent = codes[st.code]; });
    }
    if (fresh6) at('.wf-content .wf-body [data-code]', function (x) {
      var m = el('p', 'wf-body', 'The new code and join link are ready. The old ones no longer work.');
      m.setAttribute('role', 'status'); x.parentNode.after(m); m.scrollIntoView({ block: 'center' });
    });

    /* 8.1 with a change already planned: to refuse a second one keeps the first. */
    if (st.next && /^settings-plan-(confirm|downgrade|error|growth-starter|growth-free)\.html$/.test(f)) at('.wf-dialog .wf-btns a[href*="-scheduled"]', function (a) {
      if (/^Stay on /.test(a.textContent.trim())) a.textContent = 'Keep the change to ' + st.next;
    });

    /* The name Brio and the way back in on a public page, for a person who is logged in (audit R59, R91). */
    if (who) {
      var into = who === 'owner' ? read : home;
      at('.wf-appbar a[href="login.html"]', function (a) { a.remove(); });
      at('.wf-appbar a[href="signup.html"]', function (a) { a.textContent = 'Dashboard'; a.setAttribute('href', into); });
      at('.wf-screen a[href="index.html"]', function (a) { a.setAttribute('href', 'home-' + who + '.html'); });
      if (node.cluster < 2 || node.cluster === 11) {   /* 1.0 and the others: an account exists, so nothing leads to a second one */
        at('.pcta a[href="signup.html"]', function (a) {   /* the card of Free: the plan is in the settings, and an owner does not change it */
          if (who === 'owner') a.remove(); else { a.textContent = 'See your plan'; a.setAttribute('href', to['settings-plan.html'] || 'settings-plan.html'); }
        });
        at('.wf-content a[href="signup.html"]', function (a) { a.textContent = who === 'owner' ? 'Go to the owner dashboard' : 'Go to your dashboard'; a.setAttribute('href', into); });
        at('.wf-content a[href^="signup.html?plan="]', function (a) {
          var big = /growth/.test(a.getAttribute('href'));
          if (who === 'owner') a.remove();
          else a.setAttribute('href', free ? 'upgrade.html' + (big ? '?plan=growth' : '') : big && st.plan !== 'growth' && !st.next ? 'settings-plan-confirm.html' : to['settings-plan.html'] || 'settings-plan.html');
        });
        at('.wf-content a[href^="signup.html?program="]', function (a) { a.textContent = who === 'owner' ? 'Go to the owner dashboard' : 'Browse programs'; a.setAttribute('href', who === 'owner' ? into : to['program-library.html'] || 'program-library.html'); });
      }
    }
  }

  function account(f, st, keep, at, done) {
    if (f === 'settings-account.html' || f === 'settings-account-email-changed.html') {
      if (f !== 'settings-account.html') st.email = st.mail || st.email || 'priya.nair@acme.co';
      st.mail = null;
    } else if (f === 'settings-account-email-sent.html') st.mail = st.mail || 'priya.nair@acme.co';
    keep();
    if (/-(email-sent|email-changed|password-sent)\.html$/.test(f)) at('.wf-field > [role="status"].wf-body', function (x) { x.scrollIntoView({ block: 'center' }); });
    at('.wf-content a[href="settings-account-email-changed.html"]', function (a) {
      a.addEventListener('click', function () { done(f, 'settings-account.html'); keep(); });
    });
    if (st.email) {
      if (node.cluster === 2) at('.wf-lead strong, input[value="priya@acme.co"]', function (x) {   /* the log in and the reset of the same account */
        if (x.value) x.value = st.email; else if (x.textContent === 'priya@acme.co') x.textContent = st.email;
      });
      at('[data-email]', function (x) { x.textContent = st.email; });
      at('#acct-email', function (x) { x.value = st.email; });
      if (f === 'settings.html') at('.wf-content .wf-micro', function (x) { x.textContent = x.textContent.replace('priya@acme.co', st.email); });
    }
    if (st.mail) at('[data-new]', function (x) { x.textContent = st.mail; });

    var name = document.getElementById('acct-name');
    if (name) {
      var save = name.parentNode.querySelector('button'), said = document.getElementById('name-say');
      if (st.name) name.value = st.name;
      var was = name.value, store = function () {
        if (save.disabled) return;
        was = st.name = name.value = name.value.trim(); keep();
        said.className = 'wf-micro'; said.textContent = 'Saved.';
        name.focus(); save.disabled = true;
      };
      name.addEventListener('input', function () {
        save.disabled = !name.value.trim() || name.value.trim() === was;
        said.className = 'wf-sr'; said.textContent = '';
      });
      name.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); store(); } });
      save.addEventListener('click', store);
    }

    /* The address is checked by its shape, and against the one in use. */
    var mail = document.getElementById('new-email');
    if (mail) {
      var send = mail.closest('.wf-dialog').querySelector('.wf-btn.solid');
      send.addEventListener('click', function (e) {
        var a = mail.value.trim(), old = document.getElementById('new-email-err');
        var wrong = !a || !mail.validity.valid ? 'Check the email for a typo. It should look like you@company.com.' : a.toLowerCase() === (st.email || 'priya@acme.co') ? 'This is already your email.' : '';
        if (old) old.remove();
        if (!wrong) { st.mail = a.toLowerCase(); done('settings-account.html', 'settings-account-email-sent.html'); keep(); return; }
        e.preventDefault();
        var m = el('span', 'wf-err', wrong); m.id = 'new-email-err'; m.setAttribute('role', 'alert');
        mail.after(m); mail.setAttribute('aria-invalid', 'true'); mail.setAttribute('aria-describedby', m.id); mail.focus();
      });
      mail.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); send.click(); } });
    }
  }

  /* 2.2, 2.4 and 8.4: Resend says where the link went. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.wf-content button');
    if (!b || !/^(Did not get it\? )?Resend$/.test(b.textContent.trim())) return;
    var place = b.closest('.wf-btns') || b, who = (b.closest('.wf-field') || document.querySelector('.wf-content')).querySelector('[data-new], [data-email], .wf-lead strong');
    var old = place.nextElementSibling;
    if (old && old.getAttribute('role') === 'status') old.remove();
    var m = el('p', 'wf-body', 'The link went to ' + who.textContent + ' again.');
    m.setAttribute('role', 'status'); place.after(m);
  });

  /* 8.1: Download gives the invoice as a PDF of one page. It says that it is a sample. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.wf-content section[aria-label="Invoices"] button');
    if (!b) return;
    var row = b.closest('.wf-list-row'), date = row.querySelector('.who').firstChild.data.trim(), what = row.querySelector('small').textContent, sum = row.querySelector('.wf-micro').textContent;
    var payer = 'priya@acme.co';
    try { payer = JSON.parse(sessionStorage.getItem('brio-state')).email || payer; } catch (x) {}
    var lines = [[24, 'Brio'], [14, 'Invoice, ' + date], [11, 'Billed to: Acme Co., ' + payer], [11, what + ', one month'], [14, 'Total: ' + sum], [9, 'A sample from the Brio prototype. No payment was made.']];
    var text = 'BT 56 780 Td ' + lines.map(function (l) { return '/F1 ' + l[0] + ' Tf 0 -34 Td (' + l[1].replace(/[()\\]/g, '\\$&') + ') Tj'; }).join(' ') + ' ET';
    var parts = ['<</Type/Catalog/Pages 2 0 R>>', '<</Type/Pages/Kids[3 0 R]/Count 1>>', '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>',
      '<</Length ' + text.length + '>>\nstream\n' + text + '\nendstream', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>'];
    var pdf = '%PDF-1.4\n', at = parts.map(function (o, i) { var n = pdf.length; pdf += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; return n; }), xref = pdf.length;
    pdf += 'xref\n0 6\n0000000000 65535 f \n' + at.map(function (n) { return String(n).padStart(10, '0') + ' 00000 n \n'; }).join('') + 'trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n' + xref + '\n%%EOF';
    var a = link('', '', URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' })));
    a.download = 'brio-invoice-' + date.toLowerCase().replace(/\W+/g, '-') + '.pdf';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 10000);
  });

  /* Enter in a field presses the main button of its form. A form with a check of its own is left to it. */
  document.addEventListener('keydown', function (e) {
    var x = e.target;
    if (e.key !== 'Enter' || e.defaultPrevented || !x.matches || !x.matches('.wf-screen form input:not([type="radio"]):not([type="checkbox"])')) return;
    if (x.form.noValidate || x.form.querySelector('[type="submit"]')) return;
    var go = x.form.querySelector('.wf-btn.solid') || x.form.querySelector('a.wf-btn');
    e.preventDefault();
    if (go) go.click();
  });

  /* Copy and Show answer the press. "Copied" is said only when the text is on the clipboard. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.wf-screen button, .wf-overlay button'), word = b && b.textContent.trim();
    if (word === 'Show' || word === 'Hide') {
      var secret = b.closest('.wf-field').querySelector('input');
      secret.type = word === 'Show' ? 'text' : 'password';
      b.textContent = word === 'Show' ? 'Hide' : 'Show';
      return;
    }
    if (!/^Copy( message| join link)?$/.test(word || '')) return;
    var src = word === 'Copy message' ? document.querySelector('#message textarea') : b.parentNode.classList.contains('wf-copy') ? b.parentNode.querySelector('input') : document.querySelector('.wf-content .wf-copy input');
    var row = b.closest('.wf-copy'), said = function () {
      b.setAttribute('aria-live', 'polite');
      b.textContent = 'Copied';
      if (row) row.classList.add('on');
      setTimeout(function () { b.textContent = word; if (row) row.classList.remove('on'); }, 2000);
    }, old = function () {
      src.select();
      if (document.execCommand('copy')) said();
    };
    if (navigator.clipboard) navigator.clipboard.writeText(src.value).then(said, old); else old();
  });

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
