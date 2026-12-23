/* Five discs, always five: the shape never says how many people answered. The higher the score, the closer the discs. */
(function(){var C=['#2F45FF','#FF4D3D','#FFC21A','#2F45FF','#FF4D3D'];
function bloom(cx,cy,R,s,o){o=o||{};var spread=R*(1.05-Math.max(0,Math.min(1,(s-4)/4))*.74),g='',sag=s<6.8?Math.min(1,6.8-s)*R*.22:0;
for(var i=0;i<5;i++){var a=-Math.PI/2+i*2*Math.PI/5,x=cx+Math.cos(a)*spread,y=cy+Math.sin(a)*spread+sag*(i%2?1.25:.35);
g+='<circle class="disc" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+R*.72+'" style="--fx:'+(Math.cos(a)*60).toFixed()+'px;--fy:'+(Math.sin(a)*60).toFixed()+'px;animation-delay:'+i*70+'ms" '+(o.line?'fill="none" stroke="'+o.line+'" stroke-width="'+(o.w||3)+'"':'fill="'+(o.c||C)[i]+'"')+'/>';}
return g;}
function sealed(cx,cy,R,c,t){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="'+c+'"/><rect x="'+(cx-R*1.02)+'" y="'+(cy-R*.13)+'" width="'+R*2.04+'" height="'+R*.26+'" fill="'+t+'"/>';}
document.addEventListener('DOMContentLoaded',function(){var st=BRIO.state,d=BRIO.d;
document.querySelectorAll('[data-bloom]').forEach(function(v){v.setAttribute('viewBox','0 0 640 600');var live=v.dataset.bloom==='live',s=live?d.score:+v.dataset.bloom;
if(live&&st==='sealed'){v.innerHTML=sealed(320,300,215,'#2F45FF','#FFC21A')+'<text x="320" y="312" text-anchor="middle" style="fill:#17134A;font-size:36px;letter-spacing:0">Opens after Friday</text>';return;}
v.innerHTML=bloom(320,300,250,s)+(s>=6.8?'<text x="320" y="332" text-anchor="middle" font-size="96">'+s.toFixed(1)+'</text>':'');});
document.querySelectorAll('[data-mech]').forEach(function(v){v.setAttribute('viewBox','0 0 360 320');var m=v.dataset.mech;
v.innerHTML=m==='closed'?sealed(180,160,118,'#17134A','#FFC21A'):m==='few'?bloom(180,150,88,4,{line:'#17134A',w:3}):bloom(180,160,140,7.4);});
document.querySelectorAll('[data-row]').forEach(function(v){var ser=v.dataset.row==='live'?d.series:BRIO.all.steady.series,own=v.dataset.row==='1',nar=innerWidth<760,vy=nar?292:238,ly=nar?336:264;if(nar)v.classList.add('nar');v.setAttribute('viewBox','0 0 1200 '+(nar?350:276));
v.innerHTML=ser.map(function(s,i){var x=120+i*240;return (s?bloom(x,102,own?78:76,s,own?{c:['#fff','#FF4D3D','#FFC21A','#fff','#FF4D3D'].map(function(c){return c==='#fff'?'#8E9BFF':c;})}:null):sealed(x,105,78,'#17134A','#FFC21A'))+'<text class="val" text-anchor="middle" x="'+x+'" y="'+vy+'">'+(s?s.toFixed(1):'Open')+'</text><text class="lab" text-anchor="middle" x="'+x+'" y="'+ly+'">'+BRIO.weeks[i]+'</text>';}).join('');});
});})();
