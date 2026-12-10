/* Coffee Odyssey: the epic Coffee Journey tab. Replaces sJourney. No dependencies. */
(function(){
var E = window.WHA_EPIC, M = window.WHA_MAP;
if(!E || !M) return;
var CH = E.CH, TL = E.TL, S = E.S, EV = E.EV;
var STAMP_KEY = 'wha_epic_stamps';
function L(o){ return (typeof __==='function') ? __(o) : (o.en||''); }
function isAr(){ return (typeof lang!=='undefined') && lang==='ar'; }
function t(ar,en){ return L({ar:ar,en:en}); }
function evBadge(k){ var e=EV[k]; return '<span class="ep-ev ep-ev-'+k+'"><i>'+e.mark+'</i>'+L(e)+'</span>'; }
function srcLinks(keys){
  return '<ul class="ep-src">'+keys.map(function(k){var s=S[k];return '<li><a href="'+s.u+'" target="_blank" rel="noopener noreferrer">'+s.t+'</a></li>';}).join('')+'</ul>';
}
function getStamps(){ try{ return JSON.parse(localStorage.getItem(STAMP_KEY)||'[]'); }catch(e){ return []; } }
function addStamp(id){ var s=getStamps(); if(s.indexOf(id)<0){ s.push(id); try{localStorage.setItem(STAMP_KEY,JSON.stringify(s));}catch(e){} return true;} return false; }

/* ---------- map ---------- */
var PIN_NAMES = {
  kafa:{ar:'كافا',en:'Kafa'},mocha:{ar:'المخا',en:'Mocha'},aden:{ar:'عدن',en:'Aden'},mecca:{ar:'مكة',en:'Mecca'},cairo:{ar:'القاهرة',en:'Cairo'},
  istanbul:{ar:'إسطنبول',en:'Istanbul'},venice:{ar:'البندقية',en:'Venice'},vienna:{ar:'فيينا',en:'Vienna'},london:{ar:'لندن',en:'London'},
  amsterdam:{ar:'أمستردام',en:'Amsterdam'},batavia:{ar:'باتافيا',en:'Batavia'},malabar:{ar:'ملبار',en:'Malabar'},martinique:{ar:'المارتينيك',en:'Martinique'},
  belem:{ar:'بيليم',en:'Belém'},milan:{ar:'ميلانو',en:'Milan'},tokyo:{ar:'طوكيو',en:'Tokyo'},kona:{ar:'كونا',en:'Kona'},vietnam:{ar:'فيتنام',en:'Vietnam'},
  berkeley:{ar:'بيركلي',en:'Berkeley'},seattle:{ar:'سياتل',en:'Seattle'},sydney:{ar:'سيدني',en:'Sydney'},stockholm:{ar:'ستوكهولم',en:'Stockholm'},
  colombia:{ar:'كولومبيا',en:'Colombia'},jamaica:{ar:'جامايكا',en:'Jamaica'},leipzig:{ar:'لايبزيغ',en:'Leipzig'}
};
function mapSVG(id){
  var pins='';
  Object.keys(M.places).forEach(function(k){
    var p=M.places[k];
    pins+='<g class="ep-pin" data-p="'+k+'" transform="translate('+p[0]+' '+p[1]+')"><circle class="ep-ring" r="6"/><circle class="ep-dot" r="3.2"/><text class="ep-pl" y="-9" text-anchor="middle">'+L(PIN_NAMES[k]||{en:k})+'</text></g>';
  });
  return '<svg id="'+id+'" class="ep-map" viewBox="0 0 '+M.W+' '+M.H+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+t('خريطة العالم ومسار القهوة','World map and the coffee route')+'">'+
    '<defs><radialGradient id="'+id+'-g" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#2a2118"/><stop offset="1" stop-color="#0d0b09"/></radialGradient></defs>'+
    '<path d="'+M.sphere+'" fill="url(#'+id+'-g)" class="ep-sphere"/>'+
    '<path d="'+M.land+'" class="ep-land"/>'+
    '<path d="'+M.cancer+'" class="ep-belt"/><path d="'+M.capricorn+'" class="ep-belt"/>'+
    '<g class="ep-legs"></g><g class="ep-pins">'+pins+'</g></svg>';
}
function legPath(a,b){
  var dx=b[0]-a[0], dy=b[1]-a[1], d=Math.sqrt(dx*dx+dy*dy), mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2-Math.min(60,d*0.28);
  return 'M'+a[0]+' '+a[1]+' Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+b[0]+' '+b[1];
}
var tweens = {};
function setView(svg, cx, cy, z, instant){
  var w=M.W/z, h=M.H/z, x=Math.max(0,Math.min(M.W-w,cx-w/2)), y=Math.max(0,Math.min(M.H-h,cy-h/2));
  var cur=(svg.getAttribute('viewBox')||'0 0 1000 520').split(' ').map(Number), to=[x,y,w,h];
  svg.style.setProperty('--ep-s', (w/M.W).toFixed(3));
  if(instant || matchMedia('(prefers-reduced-motion: reduce)').matches){ svg.setAttribute('viewBox',to.join(' ')); return; }
  var id=svg.id, t0=performance.now(), dur=1100; if(tweens[id]) cancelAnimationFrame(tweens[id]);
  (function step(now){
    var k=Math.min(1,(now-t0)/dur), e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    svg.setAttribute('viewBox',cur.map(function(v,i){return (v+(to[i]-v)*e).toFixed(2);}).join(' '));
    if(k<1) tweens[id]=requestAnimationFrame(step);
  })(t0);
}

/* ---------- HTML ---------- */
function heroHTML(){
  var srcCount=Object.keys(S).length;
  return '<section class="ep-hero" id="ep-top"><canvas id="ep-canvas" aria-hidden="true"></canvas><div class="ep-hero-in">'+
    '<div class="ep-kicker">'+t('أوديسا القهوة','The Coffee Odyssey')+'</div>'+
    '<h2>'+t('من غابة في إثيوبيا إلى فنجانك','From a forest in Ethiopia to your cup')+'</h2>'+
    '<p>'+t('رحلة عبر القارات والقرون، وكل معلومة فيها موسومة بدرجة إثباتها: موثّق، أسطورة، مختلف عليه، أو غير مثبت. لأن أصدق قصة للقهوة هي التي تعترف بما لا تعرفه.','A trip across continents and centuries where every claim is labeled by how well it can be proven: documented, legend, contested, or unverified. The most honest story of coffee admits what it does not know.')+'</p>'+
    '<div class="ep-badges">'+['doc','legend','contested','unverified'].map(evBadge).join('')+'</div>'+
    '<div class="ep-stats"><div><b>'+CH.length+'</b><span>'+t('محطة','chapters')+'</span></div><div><b>'+Object.keys(M.places).length+'</b><span>'+t('مكان على الخريطة','places on the map')+'</span></div><div><b>'+srcCount+'</b><span>'+t('مصدر مفتوح','open sources')+'</span></div></div>'+
    '<a class="ep-cta" href="#ep-atlas" data-ep-go="ep-atlas">'+t('ابدأ الرحلة','Begin the journey')+' <span aria-hidden="true">\u2193</span></a>'+'<a class="ep-storylink" href="story.html">'+t('أو اقرأ الحكاية كاملة، سبعة فصول','Or read the full story, seven chapters')+' <span aria-hidden="true">\u2192</span></a>'+'<a class="ep-storylink" href="curriculum.html">'+t('خطة الوحدات ٢–٤','The Units 2–4 plan')+' <span aria-hidden="true">\u2192</span></a>'+
    '</div></section>';
}
function atlasHTML(){
  var h='<section class="ep-atlas" id="ep-atlas"><div class="ep-mapwrap"><div class="ep-mapbox">'+mapSVG('ep-m1')+
    cupHTML()+'<div class="ep-mapcap"><span id="ep-yr"></span><span id="ep-pn"></span></div></div></div><div class="ep-chaps">';
  CH.forEach(function(c,i){
    h+='<article class="ep-chap" id="ch-'+c.id+'" data-i="'+i+'"><div class="ep-card">'+
      '<div class="ep-cardtop"><span class="ep-num">'+(i+1)+' / '+CH.length+'</span>'+evBadge(c.ev)+'</div>'+
      '<div class="ep-yrchip">'+L(c.yr)+'</div><h3>'+L(c.t)+'</h3>'+
      c.p.map(function(p){return '<p>'+L(p)+'</p>';}).join('')+
      '<div class="ep-check"><b>'+t('فحص السجل','Record check')+'</b><span>'+L(c.chk)+'</span></div>'+
      '<details class="ep-srcbox"><summary>'+t('المصادر','Sources')+' ('+c.src.length+')</summary>'+srcLinks(c.src)+'</details>'+
      '</div></article>';
  });
  return h+'</div></section>';
}
function timeHTML(){
  return '<section class="ep-sec ep-time" id="ep-time"><div class="ep-wrap"><div class="ep-kicker">'+t('آلة الزمن','Time machine')+'</div>'+
    '<h3>'+t('اسحب الشريط وشاهد القهوة تنتشر','Drag the slider and watch coffee spread')+'</h3>'+
    '<p class="ep-lead">'+t('كل نقطة تظهر عندما يسجّل مصدر أول حدث لها في قصتنا. التواريخ المشار إليها بـ "مختلف عليه" تقريبية.','Each dot appears when a source records its first event in our story. Dates marked "contested" are approximate.')+'</p>'+
    '<div class="ep-tmmap">'+mapSVG('ep-m2')+'</div>'+
    '<div class="ep-slider"><output id="ep-tmy">1450</output><input id="ep-tm" type="range" min="1400" max="2025" value="1450" step="1" aria-label="'+t('السنة','Year')+'"></div>'+
    '<div class="ep-jump">'+[1450,1550,1650,1750,1850,1950,2025].map(function(y){return '<button type="button" data-y="'+y+'">'+y+'</button>';}).join('')+'</div>'+
    '<div class="ep-tmlist" id="ep-tml" aria-live="polite"></div></div></section>';
}
function mythHTML(){
  return '<section class="ep-sec ep-myth" id="ep-myth"><div class="ep-wrap"><div class="ep-kicker">'+t('أسطورة أم سجل','Legend or record')+'</div>'+
    '<h3>'+t('ثماني حكايات مشهورة، وماذا تقول المصادر','Eight famous stories and what the sources say')+'</h3>'+
    '<p class="ep-lead">'+t('اضغط على أي بطاقة لتقلبها.','Tap a card to flip it.')+'</p><div class="ep-mgrid">'+
    E.MYTHS.map(function(m,i){
      return '<div class="ep-flip" tabindex="0" role="button" aria-pressed="false" data-flip><div class="ep-fin"><div class="ep-f ep-ff"><span class="ep-claim">'+t('الادعاء','The claim')+'</span><p>'+L(m.q)+'</p><span class="ep-hint">'+t('اقلب','Flip')+'</span></div>'+
        '<div class="ep-f ep-fb">'+evBadge(m.v)+'<p>'+L(m.a)+'</p>'+srcLinks(m.src)+'</div></div></div>';
    }).join('')+'</div></div></section>';
}
function cultHTML(){
  return '<section class="ep-sec ep-cult" id="ep-cult"><div class="ep-wrap"><div class="ep-kicker">'+t('جواز السفر','Passport')+'</div>'+
    '<h3>'+t('عشر ثقافات للقهوة','Ten coffee cultures')+'</h3><div class="ep-cgrid">'+
    E.CULT.map(function(c){
      return '<div class="ep-cc"><div class="ep-cch"><b>'+L(c.n)+'</b>'+(c.b?'<span class="ep-un">'+c.b+'</span>':'')+'</div><p>'+L(c.f)+'</p><a href="'+S[c.src].u+'" target="_blank" rel="noopener noreferrer">'+t('المصدر','Source')+'</a></div>';
    }).join('')+'</div></div></section>';
}
function techHTML(){
  return '<section class="ep-sec ep-tech" id="ep-tech"><div class="ep-wrap"><div class="ep-kicker">'+t('الأدوات','The machines')+'</div>'+
    '<h3>'+t('ثمانية اختراعات غيّرت الفنجان','Eight inventions that changed the cup')+'</h3><div class="ep-tscroll"><div class="ep-track">'+
    E.TECH.map(function(x){
      return '<div class="ep-tc"><div class="ep-ty">'+x.y+'</div><b>'+L(x.n)+'</b><p>'+L(x.d)+'</p><a href="'+S[x.s].u+'" target="_blank" rel="noopener noreferrer">'+t('المصدر','Source')+'</a></div>';
    }).join('')+'</div></div></div></section>';
}
function passHTML(){
  var st=getStamps();
  return '<section class="ep-sec ep-pass" id="ep-pass"><div class="ep-wrap"><div class="ep-kicker">'+t('جواز الباريستا','Barista passport')+'</div>'+
    '<h3>'+t('ختم الرحلة','Your journey stamps')+'</h3>'+
    '<p class="ep-lead" id="ep-pcount">'+t('تُجمع الأختام تلقائياً وأنت تقرأ المحطات.','Stamps are collected as you read each chapter.')+' <b id="ep-pn2">'+st.length+' / '+CH.length+'</b></p>'+
    '<div class="ep-stamps">'+CH.map(function(c,i){
      return '<div class="ep-stamp'+(st.indexOf(c.id)>=0?' on':'')+'" data-id="'+c.id+'"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="36" class="in"/><text x="50" y="58" text-anchor="middle">'+(i+1)+'</text></svg><span>'+L(c.pl||PIN_NAMES[c.pin]||{en:c.pin})+'</span></div>';
    }).join('')+'</div><div class="ep-done" id="ep-done" hidden>'+t('أكملت الرحلة كاملة. ارجع إلى المنهج وطبّق ما تعلمته على كوب حقيقي.','You finished the whole route. Go back to the curriculum and apply it to a real cup.')+'</div>'+
    '<div class="ep-actions"><button type="button" class="ep-btn" id="ep-reset">'+t('إعادة الأختام','Reset stamps')+'</button><a class="ep-btn" href="story.html">'+t('الحكاية كاملة','The full story')+'</a><a class="ep-btn" href="espresso-lab.html">'+t('الوحدة ١: الإسبريسو','Unit 1: Espresso')+'</a><button type="button" class="ep-btn ep-btn-g" onclick="rT(\'curriculum\')">'+t('اذهب إلى المنهج','Go to curriculum')+'</button></div></div></section>';
}
function srcAllHTML(){
  var keys=Object.keys(S);
  return '<section class="ep-sec ep-all" id="ep-all"><div class="ep-wrap"><div class="ep-kicker">'+t('المنهجية','Method')+'</div>'+
    '<h3>'+t('كيف تحققنا','How we checked')+'</h3>'+
    '<p class="ep-lead">'+t('كل تاريخ هنا قارنّاه بمصدر مفتوح يمكنك فتحه. حيث اختلفت المصادر عرضنا الاختلاف بدل اختيار واحد. التحقق الأخير: ','Every date here was checked against an open source you can open. Where sources disagreed we show the disagreement instead of picking one. Last checked: ')+E.verified+'. '+t('بعض المصادر ثانوية (ويكيبيديا، مقالات)، ونقول ذلك صراحة.','Some sources are secondary (Wikipedia, articles) and we say so plainly.')+'</p>'+
    '<details class="ep-srcbox ep-all-box"><summary>'+t('كل المصادر','All sources')+' ('+keys.length+')</summary><ul class="ep-src">'+keys.map(function(k){return '<li><a href="'+S[k].u+'" target="_blank" rel="noopener noreferrer">'+S[k].t+'</a></li>';}).join('')+'</ul></details></div></section>';
}
function cupHTML(){
  return '<div class="ep-cup" aria-hidden="true"><svg viewBox="0 0 60 70"><defs><clipPath id="ep-cc"><path d="M8 18h38v14c0 12-8 20-19 20S8 44 8 32z"/></clipPath></defs>'+
    '<g clip-path="url(#ep-cc)"><rect id="ep-fill" x="0" y="52" width="60" height="40" fill="#6b3a1f"/><rect id="ep-crema" x="0" y="50" width="60" height="4" fill="#c9a84c" opacity=".85"/></g>'+
    '<path d="M8 18h38v14c0 12-8 20-19 20S8 44 8 32z" fill="none" stroke="#e8d5a3" stroke-width="2"/><path d="M46 22h4a6 6 0 010 14h-5" fill="none" stroke="#e8d5a3" stroke-width="2"/><path d="M14 56h26" stroke="#e8d5a3" stroke-width="2" stroke-linecap="round"/></svg></div>';
}
window.sJourneyEpic = function(){
  return '<div class="ep" id="ep">'+heroHTML()+atlasHTML()+timeHTML()+mythHTML()+cultHTML()+techHTML()+passHTML()+srcAllHTML()+'</div>';
};
window.sJourneyLegacy = window.sJourney;
/* The Journey tab shows the original journey first (photographs, the 11 stops,
   producing and consuming countries) and then the Odyssey below it.
   Nothing is removed: the epic is appended, the legacy content stays. */
window.sJourney = function(){
  var legacy = '';
  try{ if(typeof window.sJourneyLegacy === 'function') legacy = window.sJourneyLegacy(); }catch(e){ legacy = ''; }
  return (legacy ? '<div class="jrny-restored" id="jrny-restored">' + legacy + '</div>' : '') + window.sJourneyEpic();
};

/* ---------- behaviour ---------- */
var cleanup = [];
function stopAll(){ cleanup.forEach(function(f){try{f();}catch(e){}}); cleanup=[]; }
function buildLegs(svg){
  var g=svg.querySelector('.ep-legs'), seq=[], i;
  CH.forEach(function(c){ if(seq[seq.length-1]!==c.pin) seq.push(c.pin); });
  g.innerHTML='';
  for(i=1;i<seq.length;i++){
    var p=document.createElementNS('http://www.w3.org/2000/svg','path');
    p.setAttribute('d',legPath(M.places[seq[i-1]],M.places[seq[i]]));
    p.setAttribute('pathLength','1'); p.setAttribute('class','ep-leg'); p.dataset.to=seq[i]; g.appendChild(p);
  }
  return seq;
}
function activate(svg,seq,idx){
  var c=CH[idx], reached={}, j;
  for(j=0;j<=idx;j++) reached[CH[j].pin]=1;
  var pins=svg.querySelectorAll('.ep-pin');
  Array.prototype.forEach.call(pins,function(p){
    var k=p.dataset.p; p.classList.toggle('on',!!reached[k]); p.classList.toggle('cur',k===c.pin);
  });
  Array.prototype.forEach.call(svg.querySelectorAll('.ep-leg'),function(l){ l.classList.toggle('on',!!reached[l.dataset.to]); });
  var pt=M.places[c.pin]; setView(svg,pt[0],pt[1],c.z);
  var yr=document.getElementById('ep-yr'), pn=document.getElementById('ep-pn');
  if(yr) yr.textContent=L(c.yr); if(pn) pn.textContent=L(PIN_NAMES[c.pin]||{en:c.pin});
}
function initAtlas(root){
  var svg=root.querySelector('#ep-m1'); if(!svg) return;
  var seq=buildLegs(svg); activate(svg,seq,0); setView(svg,500,260,1,true);
  var chaps=root.querySelectorAll('.ep-chap'), cur=-1;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting) return;
      var i=+en.target.dataset.i; if(i===cur) return; cur=i; activate(svg,seq,i);
      Array.prototype.forEach.call(chaps,function(c,k){c.classList.toggle('act',k===i);});
      var id=CH[i].id; if(addStamp(id)) stampUI(id);
    });
  },{rootMargin:'-42% 0px -42% 0px'});
  Array.prototype.forEach.call(chaps,function(c){io.observe(c);});
  cleanup.push(function(){io.disconnect();});
}
function stampUI(id){
  var el=document.querySelector('.ep-stamp[data-id="'+id+'"]'); if(el) el.classList.add('on','pop');
  var n=getStamps().length, c=document.getElementById('ep-pn2'); if(c) c.textContent=n+' / '+CH.length;
  var d=document.getElementById('ep-done'); if(d) d.hidden = n<CH.length;
}
function initTime(root){
  var svg=root.querySelector('#ep-m2'), rng=root.querySelector('#ep-tm'); if(!svg||!rng) return;
  var out=root.querySelector('#ep-tmy'), list=root.querySelector('#ep-tml');
  var seq=[]; TL.slice().sort(function(a,b){return a.y-b.y;}).forEach(function(e){ if(seq.indexOf(e.p)<0) seq.push(e.p); });
  var g=svg.querySelector('.ep-legs'); g.innerHTML='';
  var sorted=TL.slice().sort(function(a,b){return a.y-b.y;}), firstY={}, order=[];
  sorted.forEach(function(e){ if(firstY[e.p]===undefined){firstY[e.p]=e.y; order.push(e.p);} });
  for(var i=1;i<order.length;i++){ var p=document.createElementNS('http://www.w3.org/2000/svg','path'); p.setAttribute('d',legPath(M.places[order[i-1]],M.places[order[i]])); p.setAttribute('pathLength','1'); p.setAttribute('class','ep-leg'); p.dataset.to=order[i]; g.appendChild(p); }
  setView(svg,500,260,1,true);
  function upd(){
    var y=+rng.value; out.textContent=y;
    Array.prototype.forEach.call(svg.querySelectorAll('.ep-pin'),function(p){ var f=firstY[p.dataset.p]; p.classList.toggle('on',f!==undefined&&f<=y); p.classList.toggle('cur',false); });
    Array.prototype.forEach.call(svg.querySelectorAll('.ep-leg'),function(l){ var f=firstY[l.dataset.to]; l.classList.toggle('on',f!==undefined&&f<=y); });
    var past=sorted.filter(function(e){return e.y<=y;}), last=past.slice(-4).reverse();
    if(past.length){ var cp=svg.querySelector('.ep-pin[data-p="'+past[past.length-1].p+'"]'); if(cp) cp.classList.add('cur'); }
    list.innerHTML = past.length ? last.map(function(e){return '<div class="ep-tl"><b>'+e.y+'</b><span>'+L(e.t)+'</span>'+evBadge(e.ev)+'</div>';}).join('') : '<div class="ep-tl"><span>'+t('قبل أول تسجيل في قصتنا.','Before the first record in our story.')+'</span></div>';
  }
  rng.addEventListener('input',upd); upd();
  Array.prototype.forEach.call(root.querySelectorAll('.ep-jump button'),function(b){ b.addEventListener('click',function(){ rng.value=b.dataset.y; upd(); }); });
}
function initFlips(root){
  Array.prototype.forEach.call(root.querySelectorAll('[data-flip]'),function(el){
    function tg(e){ if(e.target.closest&&e.target.closest('a')) return; el.classList.toggle('on'); el.setAttribute('aria-pressed',el.classList.contains('on')?'true':'false'); }
    el.addEventListener('click',tg); el.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); tg(e); } });
  });
}
function initHero(root){
  var cv=root.querySelector('#ep-canvas'); if(!cv||!cv.getContext) return;
  var cx=cv.getContext('2d'), W=0,H=0,ps=[],raf=0,vis=true, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){ var r=cv.parentNode.getBoundingClientRect(); W=cv.width=r.width; H=cv.height=r.height; }
  size(); var n=Math.max(18,Math.min(46,Math.round(W/38)));
  for(var i=0;i<n;i++) ps.push({x:Math.random()*W,y:Math.random()*H,r:4+Math.random()*9,s:.15+Math.random()*.5,a:Math.random()*6.28,v:(Math.random()-.5)*.004});
  function bean(p){ cx.save(); cx.translate(p.x,p.y); cx.rotate(p.a); cx.scale(1,1.45); cx.beginPath(); cx.arc(0,0,p.r,0,6.283); cx.fillStyle='rgba(120,72,34,.55)'; cx.fill(); cx.strokeStyle='rgba(30,16,6,.8)'; cx.lineWidth=1.2; cx.beginPath(); cx.moveTo(-p.r*.1,-p.r*.8); cx.quadraticCurveTo(p.r*.5,0,-p.r*.1,p.r*.8); cx.stroke(); cx.restore(); }
  function frame(){ cx.clearRect(0,0,W,H); ps.forEach(function(p){ p.y-=p.s; p.a+=p.v; p.x+=Math.sin(p.y/60+p.r)*.25; if(p.y<-20){p.y=H+20;p.x=Math.random()*W;} bean(p); }); if(vis&&!reduce) raf=requestAnimationFrame(frame); }
  frame();
  var io=new IntersectionObserver(function(es){ vis=es[0].isIntersecting; if(vis&&!reduce){cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);} }); io.observe(cv);
  var rs=function(){size();}; window.addEventListener('resize',rs);
  cleanup.push(function(){cancelAnimationFrame(raf);io.disconnect();window.removeEventListener('resize',rs);});
}
function initProgress(root){
  var fill=root.querySelector('#ep-fill'), cr=root.querySelector('#ep-crema'); if(!fill) return;
  var tick=0;
  function upd(){
    tick=0; var at=root.querySelector('.ep-atlas'), r=at.getBoundingClientRect(), tot=r.height-innerHeight, p=tot>0?Math.min(1,Math.max(0,-r.top/tot)):0;
    var y=52-p*34; fill.setAttribute('y',y.toFixed(1)); cr.setAttribute('y',(y-2).toFixed(1));
  }
  var on=function(){ if(!tick) tick=requestAnimationFrame(upd); };
  addEventListener('scroll',on,{passive:true}); upd();
  cleanup.push(function(){removeEventListener('scroll',on);});
}
function fixTop(root){
  var h=document.querySelector('.site-header'); var top=h?h.getBoundingClientRect().height:64;
  root.style.setProperty('--ep-top',Math.round(top)+'px');
}
function initEpic(){
  stopAll();
  var root=document.getElementById('ep'); if(!root) return;
  fixTop(root); var rz=function(){fixTop(root);}; addEventListener('resize',rz); cleanup.push(function(){removeEventListener('resize',rz);});
  initHero(root); initAtlas(root); initTime(root); initFlips(root); initProgress(root);
  Array.prototype.forEach.call(root.querySelectorAll('[data-ep-go]'),function(a){ a.addEventListener('click',function(e){ e.preventDefault(); var el=document.getElementById(a.dataset.epGo); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); }); });
  var rs=root.querySelector('#ep-reset'); if(rs) rs.addEventListener('click',function(){ try{localStorage.removeItem(STAMP_KEY);}catch(e){} Array.prototype.forEach.call(root.querySelectorAll('.ep-stamp'),function(s){s.classList.remove('on','pop');}); var c=document.getElementById('ep-pn2'); if(c) c.textContent='0 / '+CH.length; var d=document.getElementById('ep-done'); if(d) d.hidden=true; });
  var d=document.getElementById('ep-done'); if(d) d.hidden = getStamps().length<CH.length;
}
var _init = window.initUI;
window.initUI = function(){ if(typeof _init==='function') _init(); initEpic(); };
})();
