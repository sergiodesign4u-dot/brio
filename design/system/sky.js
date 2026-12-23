/* Brio design system: the sky. One shader draws every picture of the product.
 *
 * Markup:  <canvas class="wf-sky" data-mode="chart" aria-hidden="true"></canvas>
 * The state comes from the nearest data-sky (steady, dip, open, or a program), the colours
 * from tokens.css through the custom properties --sky-*, the shape from data-mode below.
 * The ridge of a chart runs through the numbers of the .wf-ridge list in the same stage, so
 * the data is written once, as text, and a screen reader gets the same five weeks.
 *
 * Nothing here decides anything: no WebGL, no script or a printer leaves the css gradient of
 * components/sky.css. Less motion: one still frame. Off the screen or in a hidden tab: no work.
 */
(function () {
'use strict';
var FRAG = `precision highp float;uniform vec2 R;uniform float T,PX,W[5];uniform vec3 top,hor,sun,far,nea,hz,gr;uniform vec4 A,B,C,D;uniform float F;
/* A rain fog stars water; B sun x, y, r, chart; C freq amp back front; D ground seed cloud lastweek */
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
float wk(float x){float u=clamp((x-.1)/.8*4.,-.6,4.6),r=0.,k=0.;for(int i=0;i<5;i++){float d=u-float(i),g=exp(-d*d*2.6);r+=g*W[i];k+=g;}return r/k;}
vec3 sky(vec2 p,float as){vec2 q=vec2(p.x*as,p.y);vec3 c=mix(hor,top,smoothstep(C.z-.16,1.02,p.y+.05*fb(q*1.4+T*.01)));
 float st=step(.9978,h2(floor(q*R.y/2.2)))*smoothstep(.45,.9,p.y)*A.z;c+=st*(.5+.5*sin(T*1.5+q.x*90.))*vec3(.9,.9,1.);
 float d=length(q-vec2(B.x*as+PX*.02,B.y));c=mix(c,sun,exp(-d*d*(.32/(B.z*B.z+.001)))*.5*(1.-A.y*.5));c=mix(c,sun,smoothstep(B.z+.002,B.z-.002,d)*(1.-A.y)*(1.-A.x*.4));
 float cl=smoothstep(.48,.78,fb(vec2(q.x*1.3+T*.018+D.y,p.y*7.)));return mix(c,mix(hor,nea*1.6,A.x),cl*D.z*smoothstep(.38,.7,p.y));}
void main(){vec2 p=gl_FragCoord.xy/R;float as=R.x/R.y;vec2 q=vec2(p.x*as,p.y);vec3 c=sky(p,as);
 float wl=.36;if(A.w>.5&&p.y<wl){float e=wl-p.y;vec2 r=vec2(p.x+.012*sin(p.y*150.+T)*e*4./as,wl+e*1.15+.01*sin(p.y*90.-T*1.3));c=sky(r,as)*mix(.92,.62,e/wl);c=mix(c,nea,smoothstep(.0,wl*.7,e)*.86);float g=exp(-pow((q.x-B.x*as)/(.06+e*.5),2.))*smoothstep(.55,.8,n2(vec2(q.x*9.,p.y*120.+T*.9)));c=mix(c,sun,g*.75*smoothstep(.34,.1,e));}
 float base=.12+(wk(p.x)-5.)*.105;
 float al=0.;for(int i=0;i<7;i++){float z=float(i)/6.;if(A.w>.5&&i>1)break;float x=q.x+PX*z*.05,f=mix(C.x,C.x*.5,z);
  float h=mix(C.z,C.w,z)+C.y*mix(.5,1.,z)*(fb(vec2(x*f+float(i)*13.7+D.y,float(i)))*2.-1.)*1.6;h-=.07*A.x*(1.-z);if(A.w>.5)h=max(h-.10,wl);
  if(i==4)h=mix(h,base+.012*fb(vec2(x*9.,3.)),B.w);if(i>4)h=mix(h,min(h,base-.13*float(i-3)),B.w);
  float e=h-p.y,a=smoothstep(-.6/R.y,.6/R.y,e);if(A.w>.5)a*=step(wl,p.y);
  float s=(n2(vec2((x+.06)*f+float(i)*13.7+D.y,float(i)))-n2(vec2((x-.06)*f+float(i)*13.7+D.y,float(i))))*5.;
  vec3 k=mix(far,nea,pow(z,mix(.8,.35,A.y*B.w)));k+=sun*.2*(1.-A.y)*(1.-A.x*.5)*exp(-e*26.)*(1.-z*.4)*clamp(.6+s*clamp((B.x*as-q.x)*2.5,-1.,1.),0.,1.4);k*=.94+.12*fb(vec2(x*22.,p.y*60.));
  float fo=smoothstep(0.,.26,e)*(1.-z)*(.55+.6*fb(vec2(x*2.2-T*.03*(1.+z),p.y*5.+float(i))));k=mix(k,hz,clamp(fo*(1.-.65*A.y*B.w*step(3.5,float(i))),0.,1.));c=mix(c,k,a);if(float(i)>F-.5)al=max(al,a);
  float fg=smoothstep(.40,.72,fb(vec2(x*1.5-T*.035*(1.+z),p.y*4.+float(i)*3.)))*A.y*.55*(1.-B.w*smoothstep(.96,.6,p.x));c=mix(c,hz,fg*smoothstep(.75,.2,p.y));}
 c=mix(c,hz,smoothstep(.76,.88,p.x+.08*(fb(q*3.+T*.05)-.5))*D.w*.97*smoothstep(.95,.5,p.y));
 c+=pow(n2(vec2(q.x*150.+p.y*26.,p.y*5.+T*9.)),16.)*A.x*.3*vec3(.7,.8,1.);
 c+=(h1(gl_FragCoord.xy+fract(T))-.5)*.05;
 float gh=D.x+D.x*.55*sin(p.x*3.4+D.y+.6)*.7+D.x*.12*sin(p.x*9.+D.y);if(D.x>0.)c=mix(c,gr,smoothstep(-.7/R.y,.7/R.y,gh-p.y));
 gl_FragColor=F<8.?vec4(clamp(c,0.,1.)*al,al):vec4(c,1.);}`;
/* C: frequency, height of the hills, back line, front line. g: the ground at the bottom. r, x, y: the sun. b: 1 draws the chart */
var MODES = {hero:{C:[2.6,.1,.5,.2],g:.045,r:.19,x:.77,y:.1,b:0},own:{C:[2.6,.1,.34,.14],g:.045,r:.19,x:.78,y:.2,b:0},low:{C:[2.6,.1,.56,.34],g:0,r:.2,x:.66,y:.12,b:0},split:{C:[2.2,.1,.3,.1],g:.03,r:.15,x:.78,y:.13,b:0},chart:{C:[2.6,.09,.38,.12],g:.05,r:.17,x:.79,y:.1,b:1},band:{C:[1.5,.12,.5,.3],g:.13,r:.27,x:.82,y:.12,b:0},prog:{C:[1.8,.1,.5,.24],g:.09,r:.24,x:.62,y:.13,b:0},card:{C:[1.8,.1,.46,.18],g:0,r:.17,x:.66,y:.09,b:0},story:{C:[2.6,.1,.36,.12],g:0,r:.17,x:.66,y:.02,b:0},side:{C:[2.6,.1,.44,.16],g:0,r:.17,x:.62,y:.1,b:0}};
var PROGRAMS = {
  'steady-weeks': { C: [1.7, .07, .44, .2], seed: 2, n: 7 },
  'move-more':    { C: [3.4, .27, .56, .16], seed: 5, n: 8 },
  'money-calm':   { C: [1.6, .06, .5, .4], seed: 9, n: 6.6, water: 1 },
  'team-ties':    { C: [4.6, .12, .42, .12], seed: 14, n: 7 }
};
var WEATHER = { steady: [0, 0], dip: [1, 0], open: [0, 1] };
var still = matchMedia('(prefers-reduced-motion: reduce)');
var buffer = document.createElement('canvas'), gl, at = {}, skies = [], time = 20, lean = 0, leanTo = 0, last = 0;

function boot() {
  gl = buffer.getContext('webgl', { antialias: false });
  if (!gl) return;
  var p = gl.createProgram(), ok = true;
  [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (s) {
    var h = gl.createShader(s[0]);
    gl.shaderSource(h, s[1]); gl.compileShader(h);
    ok = ok && gl.getShaderParameter(h, gl.COMPILE_STATUS);
    gl.attachShader(p, h);
  });
  gl.linkProgram(p);
  if (!ok || !gl.getProgramParameter(p, gl.LINK_STATUS)) { gl = null; return; }
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var a = gl.getAttribLocation(p, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  'R T PX W top hor sun far nea hz gr A B C D F'.split(' ').forEach(function (u) { at[u] = gl.getUniformLocation(p, u); });
}

function rgb(style, name) {
  var m = style.getPropertyValue(name).trim().replace('#', '');
  return [0, 2, 4].map(function (i) { return (parseInt(m.substr(i, 2), 16) || 0) / 255; });
}
function weeks(el) {   /* the numbers of the list, and an open week keeps the height of the one before */
  var list = el.parentNode.querySelector('.wf-ridge'), out = [];
  if (list) list.querySelectorAll('b').forEach(function (b) { var n = parseFloat(b.textContent); out.push(isNaN(n) ? out[out.length - 1] || 7.4 : n); });
  while (out.length < 5) out.unshift(out[0] || 7.4);
  out = out.slice(-5);
  /* the ridge keeps its shape and stays under the words: a high month is moved down, a wide one is pressed.
   * It has a floor too: the lowest number and its date stand above the ground, and on a phone above the tab bar. */
  var bar = document.querySelector('.wf-tabbar'), under = bar && bar.offsetHeight && !el.closest('.framed') ? Math.max(bar.offsetHeight, el.clientHeight + bar.offsetHeight - innerHeight) : 0;
  var foot = list ? 60 + under : 0;
  var hi = Math.max.apply(0, out), lo = Math.min.apply(0, out), floor = Math.min(6.6, 5 + (.075 + foot / (el.clientHeight || 900) - .12) / .105);
  var k = Math.min(1, (7.9 - floor) / (hi - lo || 1)), top = Math.max(Math.min(hi, 7.9), floor + (hi - lo) * k);
  return out.map(function (n) { return top - (hi - n) * k; });
}
function place(list, w) {
  list.classList.add('on');
  list.querySelectorAll('li').forEach(function (li, i) {
    li.style.left = 10 + 20 * i + '%';
    li.style.top = (1 - (.12 + (w[i] - 5) * .105)) * 100 + '%';
  });
}
function want(el) {
  var host = el.closest('[data-sky]'), state = host.getAttribute('data-sky'), p = PROGRAMS[state], m = MODES[el.dataset.mode] || MODES.card;
  var css = getComputedStyle(el), narrow = el.clientWidth < 620, w = weeks(el), weather = WEATHER[state] || WEATHER.steady;
  var night = host.hasAttribute('data-night') || document.documentElement.getAttribute('data-theme') === 'dark';
  var n = parseFloat(host.getAttribute('data-score')) || (p ? p.n : m.b && el.parentNode.querySelector('.wf-ridge') ? w[4] : state === 'dip' ? 5.9 : 7.4);
  var drop = narrow && m.g > .02 && m.g < .2 && state !== 'open' && !p ? (el.dataset.mode === 'own' ? .15 : .07) : 0;   /* on a phone the sun sinks under the actions */
  return {
    top: rgb(css, '--sky-top'), hor: rgb(css, '--sky-hor'), sun: rgb(css, '--sky-sun'), far: rgb(css, '--sky-far'), nea: rgb(css, '--sky-near'), hz: rgb(css, '--sky-haze'), gr: rgb(css, '--sky-ground'),
    A: [weather[0], weather[1], !p && night && state === 'steady' ? 1 : 0, p && p.water ? 1 : 0],
    B: [narrow ? Math.min(.74, m.x) : m.x, m.C[2] + m.y + (n - 7.4) * .09 - (m.b ? .02 : 0) - drop, narrow && (m.g || el.dataset.mode === 'story') && !p ? m.r * .64 : m.r, m.b],
    C: p ? p.C : narrow && el.dataset.mode === 'hero' ? [2.6, .1, .46, .36] : m.C,
    D: [m.g, p ? p.seed : +el.dataset.seed || 0, state === 'dip' ? .6 : .5, m.b && el.parentNode.querySelector('.wf-ridge .open') ? 1 : 0],
    W: w
  };
}
function paint(s) {
  var w = s.el.width, h = s.el.height, c = s.now;
  if (!gl || !w || !h) return;
  if (buffer.width < w || buffer.height < h) { buffer.width = Math.max(buffer.width, w); buffer.height = Math.max(buffer.height, h); }
  gl.viewport(0, 0, w, h);
  gl.uniform2f(at.R, w, h); gl.uniform1f(at.T, time); gl.uniform1f(at.PX, lean); gl.uniform1fv(at.W, c.W);
  ['top', 'hor', 'sun', 'far', 'nea', 'hz', 'gr'].forEach(function (k) { gl.uniform3fv(at[k], c[k]); });
  ['A', 'B', 'C', 'D'].forEach(function (k) { gl.uniform4fv(at[k], c[k]); });
  /* wf-front, 0.0 only: the hills once more, alone, over the words, so a letter can go behind them. home.js moves the land and the sun */
  var front = s.el.parentNode.querySelector('.wf-front'), hm = front && front.scene || {}, up = (hm.lift || 0) * .045;
  if (up) gl.uniform4fv(at.C, [c.C[0], c.C[1] + up * .4, c.C[2] + up, c.C[3] + up]);
  if (hm.sun) gl.uniform4fv(at.B, [c.B[0], c.B[1] - hm.sun * .5, c.B[2], c.B[3]]);
  gl.uniform1f(at.F, 9); gl.drawArrays(gl.TRIANGLES, 0, 3);
  s.pen.drawImage(buffer, 0, buffer.height - h, w, h, 0, 0, w, h);
  if (!front || !hm.on) return;
  if (front.width !== w || front.height !== h) { front.width = w; front.height = h; }
  gl.uniform1f(at.F, +front.dataset.hill); gl.drawArrays(gl.TRIANGLES, 0, 3);
  var pen = front.getContext('2d');
  pen.clearRect(0, 0, w, h); pen.drawImage(buffer, 0, buffer.height - h, w, h, 0, 0, w, h);
}
function copy(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = o[k].slice(); }); return r; }
function size(s) {
  var d = Math.min(devicePixelRatio || 1, s.el.clientWidth > 700 ? 1.25 : 2);
  s.el.width = Math.round(s.el.clientWidth * d); s.el.height = Math.round(s.el.clientHeight * d);
}
function refresh(jump) {
  skies.forEach(function (s) { s.to = want(s.el); if (jump && s.list) place(s.list, s.to.W); if (jump || still.matches || !s.live) { s.now = copy(s.to); paint(s); } });
}
function frame(t) {
  var dt = Math.min((t - last) / 1000 || .016, .1), k = 1 - Math.exp(-dt * 2.6);
  last = t;
  if (!still.matches && gl) {
    time += dt; lean += (leanTo - lean) * k;
    skies.forEach(function (s) {
      if (!s.live || !s.seen) return;
      Object.keys(s.now).forEach(function (q) { s.now[q].forEach(function (v, i) { s.now[q][i] += (s.to[q][i] - v) * k; }); });
      paint(s);
    });
  }
  requestAnimationFrame(frame);
}
/* a story: the step in the upper part of the window sets the sky of its stage */
function story(box) {
  var steps = box.querySelectorAll('[data-step]'), was = '';
  box.classList.add('on');
  function tell() {
    var now = null;
    steps.forEach(function (s) { if (s.getBoundingClientRect().top < innerHeight * (innerWidth < 620 ? .22 : .42)) now = s; });
    steps.forEach(function (s) { s.classList.toggle('on', s === now && s.getBoundingClientRect().bottom > innerHeight * .55); });
    var state = (now || steps[0]).getAttribute('data-step');
    if (state !== was) { was = state; box.setAttribute('data-sky', state); refresh(); }
  }
  addEventListener('scroll', tell, { passive: true }); addEventListener('resize', tell);
  tell();
}
function start() {
  boot();
  document.querySelectorAll('canvas.wf-sky').forEach(function (el) {
    var s = { el: el, pen: el.getContext('2d'), live: el.dataset.mode !== 'prog', seen: true };
    size(s); s.to = want(el); s.now = copy(s.to); skies.push(s); paint(s);
    if (gl) el.classList.add('on');
    var list = el.parentNode.querySelector('.wf-ridge');
    if (list && gl) { s.list = list; place(list, s.to.W); }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { s.seen = e[0].isIntersecting; }).observe(el);
  });
  if (!skies.length) return;
  document.querySelectorAll('.wf-story').forEach(story);
  /* an answer changes the weather: the radio carries the state it stands for */
  document.addEventListener('change', function (e) {
    var a = e.target.closest && e.target.closest('.wf-answer'), host = a && a.closest('.wf-stage');
    if (!host) return;
    host.setAttribute('data-sky', a.getAttribute('data-answer')); host.setAttribute('data-score', a.getAttribute('data-height')); refresh();
  });
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { skies.forEach(size); refresh(true); }); skies.forEach(function (s) { ro.observe(s.el); }); }
  new MutationObserver(function () { refresh(true); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  still.addEventListener('change', function () { refresh(true); });
  addEventListener('pointermove', function (e) { leanTo = e.clientX / innerWidth * 2 - 1; }, { passive: true });
  requestAnimationFrame(frame);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
