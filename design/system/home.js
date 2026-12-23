/* Brio design system: the motion of the home page, 0.0, and of no other screen (D-54).
 * One story, told by the scroll, so the way back plays too: the answers sink into the land, the fog takes the
 * words and gives them back, every block comes up from behind the horizon, and at the end what sank comes back.
 * Needs GSAP with ScrollTrigger and SplitText (vendor/, free of charge: https://gsap.com/standard-license) and sky.js.
 * Without this file, without GSAP or with less motion the page stands still and nothing is missing. */
(function () {
if (!window.gsap || !window.ScrollTrigger || !window.SplitText) return;
gsap.registerPlugin(ScrollTrigger, SplitText);
document.fonts.ready.then(function () {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {
    var rnd = gsap.utils.random, undo = [];
    function chars(el) { var s = new SplitText(el, { type: 'words,chars', charsClass: 'wf-letter', aria: 'none' }); undo.push(function () { s.revert(); }); return s.chars; }

    /* 1. The answers sink. Letters come loose, fall behind a hill, and the land rises by what it took. */
    var hero = document.querySelector('.wf-front').closest('.wf-stage'), land = hero.querySelector('.wf-front').scene = { on: true, lift: 0 }, sink = chars(document.querySelector('.wf-sink'));
    var top = [];   /* where every letter stands before it falls */
    function stand() { gsap.set(sink, { clearProps: 'transform' }); var y = hero.getBoundingClientRect().top; top = sink.map(function (c) { return c.getBoundingClientRect().top - y; }); }
    stand(); ScrollTrigger.addEventListener('refreshInit', stand); undo.push(function () { ScrollTrigger.removeEventListener('refreshInit', stand); });
    var fall = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: function () { return '+=' + Math.round(hero.offsetHeight * .36); }, scrub: .5, invalidateOnRefresh: true } });
    sink.forEach(function (c, i) {
      var at = rnd(0, .42);
      fall.to(c, { y: function () { return hero.offsetHeight * rnd(.76, .84) - top[i]; }, duration: .5, ease: 'power2.in' }, at)
        .to(c, { rotation: rnd(-70, 70), x: rnd(-26, 26), duration: .5, ease: 'power1.in' }, at);
    });
    fall.to(land, { lift: 1, duration: .55, ease: 'power1.inOut' }, .4);

    /* 2. The weather acts on the words of the week. */
    var box = document.querySelector('.wf-story'), list = box.querySelector('ol'), li = gsap.utils.toArray('.wf-story li');
    function from(i) {   /* where step i takes over: the same line as in sky.js */
      var y = list.getBoundingClientRect().top + scrollY;
      for (var k = 0; k < i; k++) y += li[k].offsetHeight;
      return y - innerHeight * (innerWidth < 620 ? .22 : .42);
    }
    function part(i, a, b) { return { start: function () { return from(i) + li[i].offsetHeight * a; }, end: function () { return from(i) + li[i].offsetHeight * b; }, scrub: .4, invalidateOnRefresh: true }; }
    var fog = chars(li[1].querySelector('h3')), clear = chars(li[2].querySelector('h3')), storm = chars(li[3].querySelector('h3'));
    gsap.to(fog, { opacity: 0, filter: 'blur(14px)', x: function () { return rnd(8, 34); }, y: function () { return rnd(-10, 6); }, stagger: { each: .06, from: 'random' }, ease: 'power1.in', scrollTrigger: part(1, .62, .98) });
    gsap.from(clear, { opacity: 0, filter: 'blur(16px)', x: function () { return rnd(-34, -8); }, stagger: { each: .05, from: 'random' }, ease: 'power1.out', scrollTrigger: part(2, 0, .34) });
    gsap.from(storm, { x: -46, skewX: 24, opacity: 0, stagger: .04, ease: 'back.out(1.6)', scrollTrigger: part(3, 0, .3) });

    /* 3. A block comes up from behind the horizon. The line lies where the block will end, and it is a hill, not a ruler. */
    gsap.utils.toArray('.wf-stage.framed, .wf-ground, .wf-plan').forEach(function (el) {
      var s = { p: 0 }, bend = rnd(0, 6), n = 22, col = [].indexOf.call(el.parentNode.children, el) % 4;
      function draw() {
        if (s.p > .999) { el.style.clipPath = ''; el.style.transform = ''; return; }
        var h = el.offsetHeight, down = (1 - s.p) * h * .62, amp = (1 - s.p) * Math.min(46, h * .12), pts = ['-2% -2%', '102% -2%'];
        for (var i = n; i >= 0; i--) pts.push((i / n * 104 - 2).toFixed(1) + '% ' + (h - down + amp * (Math.sin(i / n * 5 + bend) - 1) * .5).toFixed(1) + 'px');
        el.style.transform = 'translateY(' + down.toFixed(1) + 'px)';
        el.style.clipPath = 'polygon(' + pts.join(',') + ')';
      }
      var t = gsap.to(s, { p: 1, ease: 'power2.out', onUpdate: draw, scrollTrigger: { trigger: el.parentNode, start: function () { return 'top ' + (96 - (innerWidth > 700 ? col * 5 : 0)) + '%'; }, end: '+=' + Math.round(innerHeight * .42), scrub: .5 } });
      if (innerWidth <= 700) { t.scrollTrigger.kill(); t.kill(); t = gsap.to(s, { p: 1, ease: 'power2.out', onUpdate: draw, scrollTrigger: { trigger: el, start: 'top 98%', end: '+=' + Math.round(innerHeight * .4), scrub: .5 } }); }
      draw();
      el.addEventListener('focusin', function () { s.p = 1; draw(); });   /* the keyboard never lands on something hidden */
      undo.push(function () { s.p = 1; draw(); });
    });
    /* 4. The end answers the beginning: what sank comes back up as one line, and the sun with it. */
    var last = document.querySelector('.wf-last'), night = last.querySelector('.wf-front').scene = { on: true, sun: 1 }, rise = chars(last.querySelector('.wf-rise')), star = last.querySelector('.wf-star');
    var up = gsap.timeline({ scrollTrigger: { trigger: last, start: 'top 72%', end: 'clamp(center 58%)', scrub: .6, invalidateOnRefresh: true } });
    rise.forEach(function (c) {
      up.from(c, { y: function () { return last.offsetHeight * rnd(.5, .72); }, x: rnd(-30, 30), rotation: rnd(-80, 80), duration: .6, ease: 'power3.out' }, rnd(0, .4));
    });
    up.from(last.querySelector('p'), { opacity: 0, duration: .25 }, .62);   /* the letters pass here first, the button stays */
    up.to(night, { sun: 0, duration: .9, ease: 'power2.out' }, .1);
    undo.push(function () { night.sun = 0; night.on = land.on = false; land.lift = 0; });
    /* a letter looks up when the pointer passes */
    rise.forEach(function (c) {
      c.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        gsap.timeline({ overwrite: 'auto' }).to(c, { yPercent: -16, duration: .18, ease: 'power2.out' }).to(c, { yPercent: 0, duration: .9, ease: 'elastic.out(1, .4)' });
      });
    });
    /* a star falls once in a while, only while the end is on the screen */
    var fly = gsap.timeline({ repeat: -1, repeatDelay: 5, delay: 1, paused: true, repeatRefresh: true })
      .set(star, { x: function () { return last.offsetWidth * rnd(.3, .55); }, y: function () { return last.offsetHeight * rnd(.05, .16); }, rotation: 20, scaleX: .2, opacity: 0 })
      .to(star, { opacity: .9, scaleX: 1, duration: .25, ease: 'power1.out' })
      .to(star, { x: '+=' + 340, y: '+=' + 124, duration: .85, ease: 'power1.in' }, '<')
      .to(star, { opacity: 0, duration: .35 }, '-=.35');
    ScrollTrigger.create({ trigger: last, start: 'top 45%', end: 'bottom top', onToggle: function (t) { t.isActive ? fly.play() : fly.pause(); } });
    ScrollTrigger.refresh();
    return function () { undo.forEach(function (f) { f(); }); };
  });
});
})();
