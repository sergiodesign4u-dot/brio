/* Example data and the concept bar shared by the three directions. Concept only: nothing here is in the design system. */
(function () {
  var q = new URLSearchParams(location.search), st = q.get('state') || 'steady';
  var weeks = ['Jul 6', 'Jul 13', 'Jul 20', 'Jul 27', 'Aug 3'];
  var D = {
    steady: { word: 'Steady', score: 7.4, delta: 'up 0.1 on last week', read: 'The team is holding steady this week, in line with last. Nothing needs your attention right now.', cta: 'Share with your owner', series: [7.7, 7.2, 7.5, 7.3, 7.4] },
    dip: { word: 'Dipping', score: 5.9, delta: 'down 0.8 on last week', read: 'The team has dropped for two weeks in a row. It is worth a look now, before it settles into a pattern.', cta: 'See what changed', series: [7.5, 7.2, 7.3, 6.7, 5.9] },
    sealed: { word: 'Open week', score: null, delta: '', read: 'This check-in is open until the end of Friday. There is no live count, for anyone, so no one can work out who answered or when.', cta: 'View last week', series: [7.7, 7.2, 7.5, 7.3, null] }
  };
  window.BRIO = { state: D[st] ? st : 'steady', weeks: weeks, all: D, d: D[st] || D.steady };
  document.addEventListener('DOMContentLoaded', function () {
    var dash = /dashboard/.test(location.pathname), base = location.pathname.split('/').pop().replace(/-(home|dashboard)\.html/, '');
    var n = document.createElement('nav'); n.className = 'cbar'; n.setAttribute('aria-label', 'Concept');
    var a = function (h, t, on) { return '<a href="' + h + '"' + (on ? ' aria-current="page"' : '') + '>' + t + '</a>'; };
    n.innerHTML = a('../redesign.html', '&larr; Directions') + '<i></i>' + a(base + '-home.html', 'Landing', !dash) + a(base + '-dashboard.html', 'Dashboard', dash) +
      (dash ? '<i></i>' + [['steady', 'Steady'], ['dip', 'Dipping'], ['sealed', 'Open week']].map(function (s) { return a('?state=' + s[0], s[1], BRIO.state === s[0]); }).join('') : '');
    if (self === top) document.body.prepend(n);
    var set = function (k, v) { document.querySelectorAll('[data-' + k + ']').forEach(function (e) { e.textContent = v; }); };
    ['word', 'delta', 'read', 'cta'].forEach(function (k) { set(k, BRIO.d[k]); });
    set('score', BRIO.d.score ? BRIO.d.score.toFixed(1) : '');
    document.documentElement.dataset.state = BRIO.state;
  });
})();
