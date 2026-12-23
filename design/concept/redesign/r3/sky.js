/* Horizon, round 3: one shader draws every sky. A <canvas data-sky="steady" data-mode="hero"> is all a page needs. Concept only. */
(function(){
var FR=`precision highp float;uniform vec2 R;uniform float T,PX,W[5];uniform vec3 top,hor,sun,far,nea,hz,gr;uniform vec4 A,B,C,D;
/* A rain fog stars water; B sun x, y, r, chart; C freq amp back front; D ground seed cloud lastweek */
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
float wk(float x){float u=clamp((x-.1)/.8*4.,-.6,4.6),r=0.,k=0.;for(int i=0;i<5;i++){float d=u-float(i),g=exp(-d*d*2.6);r+=g*W[i];k+=g;}return r/k;}
vec3 sky(vec2 p,float as){vec2 q=vec2(p.x*as,p.y);vec3 c=mix(hor,top,smoothstep(C.z-.16,1.02,p.y+.05*fb(q*1.4+T*.01)));
 float st=step(.9972,h1(floor(q*R.y/2.2)))*smoothstep(.45,.9,p.y)*A.z;c+=st*(.5+.5*sin(T*1.5+q.x*90.))*vec3(.9,.9,1.);
 float d=length(q-vec2(B.x*as+PX*.02,B.y));c=mix(c,sun,exp(-d*d*(.32/(B.z*B.z+.001)))*.5*(1.-A.y*.5));c=mix(c,sun,smoothstep(B.z+.002,B.z-.002,d)*(1.-A.y)*(1.-A.x*.4));
 float cl=smoothstep(.48,.78,fb(vec2(q.x*1.3+T*.018+D.y,p.y*7.)));return mix(c,mix(hor,nea*1.6,A.x),cl*D.z*smoothstep(.38,.7,p.y));}
void main(){vec2 p=gl_FragCoord.xy/R;float as=R.x/R.y;vec2 q=vec2(p.x*as,p.y);vec3 c=sky(p,as);
 float wl=.36;if(A.w>.5&&p.y<wl){float e=wl-p.y;vec2 r=vec2(p.x+.012*sin(p.y*150.+T)*e*4./as,wl+e*1.15+.01*sin(p.y*90.-T*1.3));c=sky(r,as)*mix(.92,.62,e/wl);c=mix(c,nea,smoothstep(.0,wl*.7,e)*.86);float g=exp(-pow((q.x-B.x*as)/(.06+e*.5),2.))*smoothstep(.55,.8,n2(vec2(q.x*9.,p.y*120.+T*.9)));c=mix(c,sun,g*.75*smoothstep(.34,.1,e));}
 float base=.12+(wk(p.x)-5.)*.105;
 for(int i=0;i<7;i++){float z=float(i)/6.;if(A.w>.5&&i>1)break;float x=q.x+PX*z*.05,f=mix(C.x,C.x*.5,z);
  float h=mix(C.z,C.w,z)+C.y*mix(.5,1.,z)*(fb(vec2(x*f+float(i)*13.7+D.y,float(i)))*2.-1.)*1.6;h-=.07*A.x*(1.-z);if(A.w>.5)h=max(h-.10,wl);
  if(i==4)h=mix(h,base+.012*fb(vec2(x*9.,3.)),B.w);if(i>4)h=mix(h,min(h,base-.13*float(i-3)),B.w);
  float e=h-p.y,a=smoothstep(-.6/R.y,.6/R.y,e);if(A.w>.5)a*=step(wl,p.y);
  float s=(n2(vec2((x+.06)*f+float(i)*13.7+D.y,float(i)))-n2(vec2((x-.06)*f+float(i)*13.7+D.y,float(i))))*5.;
  vec3 k=mix(far,nea,pow(z,mix(.8,.35,A.y*B.w)));k+=sun*.2*(1.-A.y)*(1.-A.x*.5)*exp(-e*26.)*(1.-z*.4)*clamp(.6+s*clamp((B.x*as-q.x)*2.5,-1.,1.),0.,1.4);k*=.94+.12*fb(vec2(x*22.,p.y*60.));
  float fo=smoothstep(0.,.26,e)*(1.-z)*(.55+.6*fb(vec2(x*2.2-T*.03*(1.+z),p.y*5.+float(i))));k=mix(k,hz,clamp(fo*(1.-.65*A.y*B.w*step(3.5,float(i))),0.,1.));c=mix(c,k,a);
  float fg=smoothstep(.40,.72,fb(vec2(x*1.5-T*.035*(1.+z),p.y*4.+float(i)*3.)))*A.y*.55*(1.-B.w*smoothstep(.96,.6,p.x));c=mix(c,hz,fg*smoothstep(.75,.2,p.y));}
 c=mix(c,hz,smoothstep(.76,.88,p.x+.08*(fb(q*3.+T*.05)-.5))*D.w*.97*smoothstep(.95,.5,p.y));
 c+=pow(n2(vec2(q.x*150.+p.y*26.,p.y*5.+T*9.)),16.)*A.x*.3*vec3(.7,.8,1.);
 c+=(h1(gl_FragCoord.xy+fract(T))-.5)*.05;
 float gh=D.x+D.x*.55*sin(p.x*3.4+D.y+.6)*.7+D.x*.12*sin(p.x*9.+D.y);if(D.x>0.)c=mix(c,gr,smoothstep(-.7/R.y,.7/R.y,gh-p.y));
 gl_FragColor=vec4(c,1.);}`;
var day={steady:{top:[1,.36,.24],hor:[1,.83,.55],sun:[1,.95,.72],far:[.98,.5,.4],nea:[.1,.03,.2],hz:[1,.74,.56],A:[0,0,0,0],n:7.4},
dip:{top:[.05,.08,.24],hor:[.27,.34,.64],sun:[.56,.62,.9],far:[.24,.31,.58],nea:[.03,.05,.16],hz:[.29,.36,.66],A:[1,0,0,0],n:5.9},
open:{top:[.7,.78,.79],hor:[.93,.94,.9],sun:[1,1,1],far:[.8,.85,.84],nea:[.05,.13,.18],hz:[.91,.93,.91],A:[0,1,0,0],n:7.4}},
night={steady:{top:[.06,.04,.17],hor:[.62,.2,.3],sun:[.9,.34,.26],far:[.42,.17,.36],nea:[.045,.025,.11],hz:[.6,.24,.38],A:[0,0,1,0],n:7.4},
dip:{top:[.02,.03,.11],hor:[.15,.2,.42],sun:[.42,.48,.72],far:[.13,.18,.38],nea:[.02,.03,.1],hz:[.17,.22,.46],A:[1,0,0,0],n:5.9},
open:{top:[.1,.14,.18],hor:[.3,.37,.4],sun:[.6,.65,.66],far:[.24,.31,.34],nea:[.04,.07,.1],hz:[.36,.43,.45],A:[0,1,0,0],n:7.4}},
prog={'steady-weeks':{top:[1,.36,.24],hor:[1,.83,.55],sun:[1,.95,.72],far:[.98,.5,.4],nea:[.1,.03,.2],hz:[1,.74,.56],A:[0,0,0,0],C:[1.7,.07,.44,.2],seed:2,n:7},
'move-more':{top:[.01,.25,.3],hor:[.86,.95,.7],sun:[1,1,.84],far:[.4,.68,.56],nea:[.01,.15,.17],hz:[.72,.9,.7],A:[0,0,0,0],C:[3.4,.27,.56,.16],seed:5,n:8},
'money-calm':{top:[.33,.5,.86],hor:[1,.86,.78],sun:[1,.97,.88],far:[.52,.58,.82],nea:[.08,.14,.38],hz:[.92,.8,.84],A:[0,0,0,1],C:[1.6,.06,.5,.4],seed:9,n:6.6},
'team-ties':{top:[.36,.12,.42],hor:[1,.64,.66],sun:[1,.88,.8],far:[.78,.4,.6],nea:[.14,.04,.24],hz:[.98,.6,.7],A:[0,0,0,0],C:[4.6,.12,.42,.12],seed:14,n:7}},
mode={hero:{C:[2.6,.1,.5,.2],g:.045,r:.19,x:.77,y:.1,b:0},own:{C:[2.6,.1,.34,.14],g:.045,r:.19,x:.78,y:.2,b:0},low:{C:[2.6,.1,.56,.34],g:0,r:.2,x:.66,y:.12,b:0},split:{C:[2.2,.1,.3,.1],g:.03,r:.15,x:.78,y:.13,b:0},chart:{C:[2.6,.09,.38,.12],g:.05,r:.17,x:.79,y:.1,b:1},band:{C:[1.5,.12,.5,.3],g:.13,r:.27,x:.82,y:.12,b:0},prog:{C:[1.8,.1,.5,.24],g:.09,r:.24,x:.62,y:.13,b:0},card:{C:[1.8,.1,.46,.18],g:0,r:.17,x:.66,y:.09,b:0},side:{C:[2.6,.1,.44,.16],g:0,r:.17,x:.62,y:.1,b:0}};
var SER={steady:[7.7,7.2,7.5,7.3,7.4],dip:[7.5,7.2,7.3,6.7,5.9],open:[7.7,7.2,7.5,7.3,7.4]};
var gl,G=document.createElement('canvas'),U={},L=[],t0=20,px=0,tx=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches,H=document.documentElement;
function boot(){gl=G.getContext('webgl',{antialias:false});if(!gl)return;var P=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FR]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,s[1]);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(P,h)});gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);'R T PX W top hor sun far nea hz gr A B C D'.split(' ').forEach(function(u){U[u]=gl.getUniformLocation(P,u)})}
function rgb(e){var c=e.dataset.ground?getComputedStyle(e).getPropertyValue(e.dataset.ground).trim():getComputedStyle(H).getPropertyValue('--page').trim();var x=c.replace('#','');return[0,2,4].map(function(i){return parseInt(x.substr(i,2),16)/255})}
function want(e){var s=e.dataset.sky,p=prog[s]||(H.dataset.theme=='dark'||e.dataset.night!=null?night:day)[s]||day.steady,m=mode[e.dataset.mode||'card'],n=parseFloat(e.dataset.score)||p.n,ph=e.clientWidth<620;return{top:p.top,hor:p.hor,sun:p.sun,far:p.far,nea:p.nea,hz:p.hz,gr:rgb(e),A:p.A,B:[ph?Math.min(.74,m.x):m.x,m.C[2]+m.y+(n-7.4)*.09-(m.b?.02:0)-(ph&&m.g>.02&&m.g<.2&&s!='open'&&!p.C?.07:0),ph&&m.g&&!p.C?m.r*.64:m.r,m.b],C:p.C||(ph&&e.dataset.mode=='hero'?[2.6,.1,.46,.36]:m.C),D:[m.g,p.seed||+e.dataset.seed||0,s=='dip'?.6:.5,m.b&&s=='open'?1:0],W:SER[s]||SER.steady}}
function paint(o){var e=o.e,w=e.width,h=e.height;if(!w||!h||!gl)return;if(G.width<w||G.height<h){G.width=Math.max(G.width,w);G.height=Math.max(G.height,h)}gl.viewport(0,0,w,h);var c=o.c;gl.uniform2f(U.R,w,h);gl.uniform1f(U.T,t0);gl.uniform1f(U.PX,px);gl.uniform1fv(U.W,c.W);['top','hor','sun','far','nea','hz','gr'].forEach(function(k){gl.uniform3fv(U[k],c[k])});['A','B','C','D'].forEach(function(k){gl.uniform4fv(U[k],c[k])});gl.drawArrays(gl.TRIANGLES,0,3);o.x.drawImage(G,0,G.height-h,w,h,0,0,w,h)}
function cp(o){var r={};for(var k in o)r[k]=o[k].slice();return r}
function size(o){var d=Math.min(devicePixelRatio||1,o.e.clientWidth>700?1.25:2);o.e.width=o.e.clientWidth*d;o.e.height=o.e.clientHeight*d}
window.SKY={refresh:function(jump){L.forEach(function(o){o.t=want(o.e);if(jump||still||!o.live){o.c=cp(o.t);paint(o)}})},scan:function(){document.querySelectorAll('canvas[data-sky]').forEach(function(e){if(L.some(function(o){return o.e==e}))return;var o={e:e,x:e.getContext('2d'),live:e.dataset.mode&&e.dataset.mode!='card',on:1};size(o);o.t=want(e);o.c=cp(o.t);L.push(o);paint(o);new IntersectionObserver(function(r){o.on=r[0].isIntersecting}).observe(e)})},y:function(s){return 1-(.12+(s-5)*.105)}};
boot();addEventListener('resize',function(){L.forEach(size);SKY.refresh(1)});addEventListener('pointermove',function(e){tx=e.clientX/innerWidth*2-1});
document.addEventListener('DOMContentLoaded',function(){SKY.scan();if(still)return;var last=0;requestAnimationFrame(function f(n){var dt=Math.min((n-last)/1000||.016,.1),k=1-Math.exp(-dt*2.6);last=n;t0+=dt;px+=(tx-px)*k;L.forEach(function(o){if(!o.live||!o.on)return;for(var q in o.c)for(var i=0;i<o.c[q].length;i++)o.c[q][i]+=(o.t[q][i]-o.c[q][i])*k;paint(o)});requestAnimationFrame(f)})});
/* the small form: a sun, a ridge and the weather, for rows, lists and the logo */
window.MARK=function(s,n){n=n||(s=='dip'?5.9:7.4);var id='m'+(MARK.i=(MARK.i||0)+1),y=22-(n-5)*4.6,C={steady:['#FF6B4A','#FFE9A8','#C93B52','#2A0F3D'],dip:['#26336E','#A9B6F2','#18225A','#0A0F2E'],open:['#C9D4D3','#C9D4D3','#A9B9B9','#6E8286']}[s];return '<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><clipPath id="'+id+'"><rect width="32" height="32" rx="8"/></clipPath><g clip-path="url(#'+id+')"><path fill="'+C[0]+'" d="M0 0h32v32H0z"/><circle cx="20" cy="'+y.toFixed(1)+'" r="6.6" fill="'+C[1]+'"/><path fill="'+C[2]+'" d="M0 20c6-4 11-3 16 0s11 3 16-1v13H0z"/><path fill="'+C[3]+'" d="M0 26c7-4 13-1 18-1s9-3 14-2v9H0z"/>'+(s=='dip'?'<path d="M7 4l-2 7M14 3l-2 7M27 5l-2 7M9 14l-1 4" stroke="#C6D0FF" stroke-width="1.4" stroke-linecap="round"/>':'')+(s=='open'?'<path d="M-2 10h26M6 16h30M-2 22h24" stroke="#F3F6F4" stroke-width="3.6" stroke-linecap="round"/>':'')+'</g></svg>'};
})();
