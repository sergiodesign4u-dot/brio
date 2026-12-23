/* The width of the word is the score: 50% at 4 and under, 150% at 8 and over. The giant word is fitted to the page, then narrowed by its own score. */
(function(){var W=function(s){return Math.round(50+Math.max(0,Math.min(1,(s-4)/4))*100);};
function fit(){document.querySelectorAll('[data-fit]').forEach(function(e){var s=e.dataset.s==='live'?BRIO.d.score:+e.dataset.s,p=e.parentElement,cs=getComputedStyle(p),w=p.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
if(BRIO.state==='sealed'&&e.dataset.s==='live'){e.style.fontSize=w*.2+'px';e.style.height=w*.16+'px';return;}
e.style.transition='none';e.style.fontStretch=(s?W(s):150)+'%';e.style.fontSize='100px';var full=w*(s<6.8?.74:1);e.style.fontSize=100*full/e.getBoundingClientRect().width+'px';});}
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('[data-rows]').forEach(function(e){var ser=e.dataset.rows==='live'?BRIO.d.series:BRIO.all[e.dataset.rows].series;
e.innerHTML=ser.map(function(s,i){var dip=s&&s<7,w=s?(dip?'Dipping':'Steady'):'';return '<div class="row'+(dip?' dip':'')+(s?'':' seal')+'"><span>'+BRIO.weeks[i]+'</span><b style="font-stretch:'+W(s||8)+'%">'+w+'</b><span>'+(s?s.toFixed(1):'Fri')+'</span></div>';}).join('');});
fit();document.fonts.ready.then(fit);document.fonts.load('900 40px Anybody').then(fit);addEventListener('resize',fit);});})();
