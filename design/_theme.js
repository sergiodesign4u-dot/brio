/* Prototype chrome. Read in the head, before the first paint: the theme and the fold of the panel. */
(function (root) {
  try {
    if (localStorage.getItem('brio-theme') === 'dark') root.setAttribute('data-theme', 'dark');
    if (localStorage.getItem('brio-panel') === 'closed') root.setAttribute('data-panel', 'closed');
  } catch (e) {}
})(document.documentElement);
