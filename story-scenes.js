/* Coffee Odyssey — story page scenes.
   Original artwork only: every shape below is drawn here in SVG, no third-party assets,
   so nothing needs a licence beyond this repository. Each scene keeps the evidence label
   of its chapter: legends stay legends inside the picture too. */
(function(){
  var GOLD='#d4a85a', GOLD2='#b8912f', INK='#f2ede3', DIM='#8b93a1', SEA='#1d2531', LAND='#242b36';

  function svg(inner,vb){
    return '<svg viewBox="'+(vb||'0 0 340 200')+'" role="img" aria-label="scene">'+
      '<defs>'+
      '<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c070"/><stop offset="1" stop-color="'+GOLD2+'"/></linearGradient>'+
      '<linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22303f"/><stop offset="1" stop-color="#151c25"/></linearGradient>'+
      '<radialGradient id="gGlow"><stop offset="0" stop-color="'+GOLD+'" stop-opacity=".45"/><stop offset="1" stop-color="'+GOLD+'" stop-opacity="0"/></radialGradient>'+
      '</defs>'+inner+'</svg>';
  }
  function cherry(x,y,r,on){
    return '<g class="sc-cherry'+(on?' on':'')+'" data-cherry="1" transform="translate('+x+' '+y+')" tabindex="0" role="button">'+
      '<circle r="'+(r||7)+'" fill="'+(on?'url(#gGold)':'#8e3b32')+'"/>'+
      '<path d="M0 '+(-(r||7))+' q3 -6 6 -7" stroke="#5f7a4a" stroke-width="1.6" fill="none"/>'+
      '<circle r="'+(r||7)+'" fill="none" stroke="rgba(255,255,255,.18)"/></g>';
  }

  /* ---------- 1. the forest ---------- */
  function scene1(){
    var s='<rect width="340" height="200" rx="14" fill="#131a16"/>';
    s+='<circle cx="270" cy="40" r="60" fill="url(#gGlow)" opacity=".5"/>';
    s+='<path d="M0 168 q60 -22 120 -6 t120 -10 t100 12 v36 H0z" fill="#182219"/>';
    s+='<path d="M40 200 C46 150 40 120 62 96" stroke="#3f5238" stroke-width="6" fill="none" stroke-linecap="round"/>';
    s+='<path d="M62 96 C70 84 78 80 92 78" stroke="#3f5238" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s+='<path d="M62 96 C48 88 34 88 22 92" stroke="#3f5238" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s+='<g class="sc-leaf"><ellipse cx="92" cy="74" rx="16" ry="6" fill="#33502f" transform="rotate(-16 92 74)"/>';
    s+='<ellipse cx="24" cy="88" rx="15" ry="6" fill="#33502f" transform="rotate(12 24 88)"/>';
    s+='<ellipse cx="74" cy="60" rx="14" ry="5" fill="#3a5a34" transform="rotate(-34 74 60)"/></g>';
    s+=cherry(100,84,7)+cherry(112,92,6)+cherry(16,96,6)+cherry(28,104,7)+cherry(84,60,5);
    s+='<g class="sc-bean" opacity="0" transform="translate(226 104)"><circle r="34" fill="url(#gGlow)" opacity=".55"/>'+
       '<g transform="rotate(-12)"><ellipse rx="22" ry="15" fill="url(#gGold)"/><path d="M-19 3 q19 -16 38 0" stroke="#6b4a1e" stroke-width="2.4" fill="none"/></g>'+
       '<circle cx="-6" cy="0" r="6" fill="#8a6a34" opacity=".8"/><circle cx="7" cy="1" r="6" fill="#8a6a34" opacity=".8"/></g>';
    s+='<text x="170" y="182" fill="'+DIM+'" font-size="10" text-anchor="middle" class="sc-hint">—</text>';
    return svg(s);
  }

  /* ---------- 2. the legend ---------- */
  function scene2(){
    var s='<rect width="340" height="200" rx="14" fill="#161a17"/>';
    s+='<path d="M0 160 q80 -18 170 -6 t170 8 v38 H0z" fill="#1d241c"/>';
    s+='<circle cx="90" cy="150" r="34" fill="url(#gGlow)" opacity=".35"/>';
    /* herder */
    s+='<g transform="translate(80 108)"><circle cy="-26" r="9" fill="#c8a97a"/><path d="M-9 -16 q9 -6 18 0 l5 34 q-14 6 -28 0z" fill="#4a5a44"/>'+
       '<path d="M-6 18 v16 M6 18 v16" stroke="#4a5a44" stroke-width="5" stroke-linecap="round"/>'+
       '<path d="M10 -8 l18 -10" stroke="#c8a97a" stroke-width="4" stroke-linecap="round"/></g>';
    /* goats */
    function goat(x,y,f){ return '<g class="sc-goat" transform="translate('+x+' '+y+')" style="--f:'+f+'"><g class="goatIn">'+
      '<ellipse rx="13" ry="8" fill="#d9d3c8"/><circle cx="-13" cy="-6" r="6" fill="#e7e2d8"/>'+
      '<path d="M-16 -11 l-3 -7 M-11 -11 l1 -7" stroke="#9a927f" stroke-width="2"/>'+
      '<path d="M-7 8 v7 M-2 8 v7 M6 8 v7 M11 8 v7" stroke="#c3bcae" stroke-width="2.4" stroke-linecap="round"/>'+
      '<path d="M13 -2 q7 -2 6 -8" stroke="#c3bcae" stroke-width="2.4" fill="none"/></g></g>'; }
    s+=goat(140,146,1)+goat(182,152,2)+goat(220,144,3);
    s+='<g class="sc-bubble" opacity="0"><rect x="150" y="26" width="180" height="66" rx="12" fill="#1f2530" stroke="rgba(212,168,90,.35)"/>'+
       '<text x="240" y="50" fill="'+GOLD+'" font-size="11" text-anchor="middle" class="sc-b1">1671</text>'+
       '<text x="240" y="70" fill="'+INK+'" font-size="10" text-anchor="middle" class="sc-b2">—</text></g>';
    s+='<text x="170" y="188" fill="'+DIM+'" font-size="10" text-anchor="middle" class="sc-hint">—</text>';
    return svg(s);
  }

  /* ---------- 3. Kaffa -> Mocha (drag) ---------- */
  function scene3(){
    var s='<rect width="340" height="200" rx="14" fill="url(#gSea)"/>';
    s+='<path d="M0 0 h118 q18 30 6 62 t-30 60 t14 78 H0z" fill="'+LAND+'"/>';
    s+='<path d="M340 0 h-96 q-14 34 4 66 t26 60 t-8 74 H340z" fill="'+LAND+'"/>';
    s+='<path id="r3" d="M74 96 C120 66 176 70 214 96 C244 116 262 132 276 140" stroke="rgba(212,168,90,.35)" stroke-width="2" fill="none" stroke-dasharray="4 5"/>';
    s+='<g class="sc-dot"><circle cx="74" cy="96" r="5" fill="'+GOLD+'"/><text x="74" y="84" fill="'+DIM+'" font-size="9" text-anchor="middle">كافا</text></g>';
    s+='<g class="sc-dot"><circle cx="276" cy="140" r="5" fill="'+GOLD+'"/><text x="276" y="158" fill="'+DIM+'" font-size="9" text-anchor="middle">المخا</text></g>';
    s+='<g class="sc-boat" transform="translate(74 96)"><path d="M-13 2 q13 10 26 0 l-4 8 h-18z" fill="#c8a97a"/>'+
       '<path d="M0 2 v-16 l10 10z" fill="#e7e2d8" opacity=".9"/><path d="M0 2 v-16" stroke="#8a6b3a" stroke-width="1.5"/></g>';
    s+='<text x="170" y="188" fill="'+DIM+'" font-size="10" text-anchor="middle" class="sc-hint">—</text>';
    return svg(s);
  }

  /* ---------- 4. Istanbul coffee house ---------- */
  function scene4(){
    var s='<rect width="340" height="200" rx="14" fill="#161311"/>';
    s+='<circle cx="170" cy="70" r="70" fill="url(#gGlow)" opacity=".28"/>';
    s+='<path d="M40 24 h260" stroke="#3a2f24" stroke-width="3"/>';
    s+='<path d="M60 24 v-10 M280 24 v-10" stroke="#3a2f24" stroke-width="3"/>';
    for(var i=0;i<3;i++){
      var x=80+i*90;
      s+='<g class="sc-cupg" transform="translate('+x+' 150)" tabindex="0" role="button">'+
         '<path class="sc-saucer" d="M-20 6 h40" stroke="'+DIM+'" stroke-width="3" stroke-linecap="round"/>'+
         '<path class="sc-cupbody" d="M-13 -18 h26 l-4 22 q-9 4 -18 0z" fill="none" stroke="'+GOLD+'" stroke-width="2"/>'+
         '<path class="sc-fill" d="M-11 -8 h22 l-2 12 q-9 4 -18 0z" fill="'+GOLD+'" opacity="0"/>'+
         '<path class="sc-steam" d="M-4 -24 q4 -8 0 -14 M6 -24 q4 -8 0 -14" stroke="'+DIM+'" stroke-width="1.4" fill="none" opacity=".5"/></g>';
    }
    s+='<text x="170" y="188" fill="'+DIM+'" font-size="10" text-anchor="middle" class="sc-hint">—</text>';
    return svg(s);
  }

  /* ---------- 5. Europe: record vs legend ---------- */
  function scene5(){
    var s='<rect width="340" height="200" rx="14" fill="'+SEA+'"/>';
    s+='<path d="M40 40 q60 -14 110 6 t80 26 t70 -6 v90 q-80 26 -150 6 T40 148z" fill="'+LAND+'"/>';
    function city(x,y,k,lab){ return '<g class="sc-city" data-city="'+k+'" transform="translate('+x+' '+y+')" tabindex="0" role="button">'+
      '<circle r="14" fill="url(#gGlow)" opacity=".6"/><circle r="4.5" fill="'+GOLD+'"/>'+
      '<text y="-11" fill="'+INK+'" font-size="9" text-anchor="middle">'+lab+'</text></g>'; }
    s+=city(120,96,'venice','البندقية')+city(96,66,'vienna','فيينا')+city(78,84,'london','لندن');
    s+='<g class="sc-card" opacity="0"><rect x="170" y="110" width="150" height="66" rx="10" fill="#1b222c" stroke="rgba(212,168,90,.3)"/>'+
       '<text class="sc-ct" x="245" y="134" fill="'+GOLD+'" font-size="10.5" text-anchor="middle">—</text>'+
       '<text class="sc-cs" x="245" y="154" fill="'+INK+'" font-size="9" text-anchor="middle">—</text></g>';
    s+='<text x="170" y="190" fill="'+DIM+'" font-size="10" text-anchor="middle" class="sc-hint">—</text>';
    return svg(s);
  }

  /* ---------- 6. the seedling crossing (drag) ---------- */
  function scene6(){
    var s='<rect width="340" height="200" rx="14" fill="url(#gSea)"/>';
    s+='<path d="M0 132 q40 -10 80 2 t80 -6 t80 8 t100 -6 v70 H0z" fill="#1b2431" opacity=".85"/>';
    s+='<path d="M0 152 q46 -8 90 4 t90 -6 t90 8 t70 -4 v46 H0z" fill="#161d27"/>';
    s+='<path d="M18 40 q30 20 40 44 t22 40" stroke="'+LAND+'" stroke-width="0" fill="none"/>';
    s+='<path d="M14 30 q40 34 30 78 q-4 22 4 34 h-48 z" fill="'+LAND+'"/>';
    s+='<path d="M326 30 q-40 34 -30 78 q4 22 -4 34 h48 z" fill="'+LAND+'"/>';
    s+='<text x="34" y="26" fill="'+DIM+'" font-size="9">المارتينيك</text>';
    s+='<text x="306" y="26" fill="'+DIM+'" font-size="9" text-anchor="end">البرازيل</text>';
    s+='<path id="r6" d="M56 108 C110 70 210 70 288 112" stroke="rgba(212,168,90,.3)" stroke-width="2" fill="none" stroke-dasharray="4 6"/>';
    s+='<g class="sc-seed" transform="translate(56 108)"><circle r="16" fill="url(#gGlow)" opacity=".7"/>'+
       '<path d="M0 6 v-14" stroke="#5f7a4a" stroke-width="2.4"/>'+
       '<path d="M0 -8 q-9 -6 -13 1 q9 4 13 -1z" fill="#4f7a45"/><path d="M0 -10 q9 -6 13 1 q-9 4 -13 -1z" fill="#4f7a45"/>'+
       '<ellipse cy="9" rx="7" ry="4.5" fill="#6b4a26"/></g>';
    s+='<text class="sc-yr" x="170" y="150" fill="'+GOLD+'" font-size="11" text-anchor="middle">1720</text>';
    s+='<text x="170" y="188" fill="'+DIM+'" font-size="10" text-anchor="middle" class="sc-hint">—</text>';
    return svg(s);
  }

  /* ---------- 7. the lever (drag down) ---------- */
  function scene7(){
    var s='<rect width="340" height="200" rx="14" fill="#15161a"/>';
    s+='<rect x="60" y="30" width="220" height="46" rx="10" fill="#20242c" stroke="rgba(255,255,255,.07)"/>';
    s+='<circle cx="110" cy="53" r="9" fill="'+GOLD2+'" opacity=".8"/><circle cx="150" cy="53" r="9" fill="'+GOLD2+'" opacity=".55"/>';
    s+='<text x="238" y="57" fill="'+DIM+'" font-size="9" text-anchor="middle">9 bar</text>';
    s+='<path d="M170 76 v34" stroke="#3a3f49" stroke-width="6" stroke-linecap="round"/>';
    s+='<g class="sc-lever" transform="translate(170 76)"><path d="M0 0 l46 -26" stroke="'+GOLD+'" stroke-width="6" stroke-linecap="round"/><circle cx="46" cy="-26" r="7" fill="'+GOLD+'"/></g>';
    s+='<g transform="translate(170 150)"><path d="M-18 -14 h36 l-5 26 q-13 5 -26 0z" fill="none" stroke="'+DIM+'" stroke-width="2"/>'+
       '<path class="sc-shot" d="M-14 -6 h28 l-3 16 q-11 4 -22 0z" fill="#6b4a26" opacity="0"/>'+
       '<path class="sc-crema2" d="M-14 -6 h28 v4 h-28z" fill="'+GOLD+'" opacity="0"/></g>';
    s+='<path d="M120 140 h100" stroke="#2a2f38" stroke-width="3" stroke-linecap="round"/>';
    s+='<text x="170" y="190" fill="'+DIM+'" font-size="10" text-anchor="middle" class="sc-hint">—</text>';
    return svg(s);
  }

  var SCENES={1:scene1,2:scene2,3:scene3,4:scene4,5:scene5,6:scene6,7:scene7};

  function hint(el,txt){ var h=el.querySelector('.sc-hint'); if(h) h.textContent=txt; }

  function init(){
    var lang=(document.documentElement.lang==='en')?'en':'ar';
    var T=function(ar,en){ return lang==='ar'?ar:en; };
    Object.keys(SCENES).forEach(function(k){
      var host=document.getElementById('sc-'+k);
      if(!host) return;
      host.innerHTML=SCENES[k]();
      host.classList.add('scene');
    });

    /* 1: tap a cherry -> the bean */
    var s1=document.getElementById('sc-1');
    if(s1){
      var bean=s1.querySelector('.sc-bean');
      hint(s1,T('اضغط على حبّة','Tap a cherry'));
      s1.querySelectorAll('[data-cherry]').forEach(function(c){
        c.addEventListener('click',function(){
          var on=s1.querySelectorAll('.sc-cherry.on');
          if(on.length){ on.forEach(function(o){o.classList.remove('on')}); bean.setAttribute('opacity','0'); hint(s1,T('اضغط على حبّة','Tap a cherry')); return; }
          c.classList.add('on');
          bean.setAttribute('opacity','1');
          hint(s1,T('جوّه الحبّة: بذرتين. الشجرة دي أصل كل فنجان.','Inside: two seeds. This tree is the origin of every cup.'));
        });
      });
    }

    /* 2: the legend */
    var s2=document.getElementById('sc-2');
    if(s2){
      hint(s2,T('اضغط على الراعي','Tap the herder'));
      s2.addEventListener('click',function(){
        var b=s2.querySelector('.sc-bubble'); var on=b.getAttribute('opacity')==='1';
        b.setAttribute('opacity',on?'0':'1');
        s2.querySelector('.sc-b1').textContent='1671';
        s2.querySelector('.sc-b2').textContent=T('أقدم نسخة مطبوعة — روما','earliest printed version — Rome');
        hint(s2,on?T('اضغط على الراعي','Tap the herder'):T('الحكاية مسجّلة 1671، والاسم 1882 — أسطورة.','Story printed 1671, name 1882 — a legend.'));
        if(window.__storyMark) window.__storyMark(2);
      });
      /* tap a goat: it dances, because this chapter is the legend, and legends dance */
      s2.querySelectorAll('.sc-goat').forEach(function(g){
        g.addEventListener('click',function(ev){
          ev.stopPropagation();
          g.classList.remove('dance'); void g.getBoundingClientRect(); g.classList.add('dance');
          hint(s2,T('الجدي بيرقص؟ دي حكاية مسجّلة في 1671 — أسطورة، مش سجل.','The goat dances? That story was printed in 1671 — a legend, not a record.'));
          if(window.__storyMark) window.__storyMark(2);
        });
      });
    }

    /* 3: drag the boat */
    var s3=document.getElementById('sc-3');
    if(s3){
      var boat=s3.querySelector('.sc-boat'), path3=s3.querySelector('#r3');
      var L3=path3.getTotalLength(); var p=0;
      hint(s3,T('اسحب القارب من كافا للمخا','Drag the boat from Kaffa to Mocha'));
      function setP(v){ p=Math.max(0,Math.min(1,v)); var pt=path3.getPointAtLength(L3*p);
        boat.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
        if(p>0.45){ hint(s3,T('اليمن: أول فنجان موثّق، القرن ١٥.','Yemen: the first documented cup, 15th century.')); if(window.__storyMark) window.__storyMark(3); }
        else hint(s3,T('اسحب القارب من كافا للمخا','Drag the boat from Kaffa to Mocha'));
      }
      var drag=false;
      function move(ev){ if(!drag) return; var r=s3.getBoundingClientRect(); var x=(ev.touches?ev.touches[0].clientX:ev.clientX)-r.left;
        var ratio=(x/r.width)*340; /* approximate projection */ setP((ratio-74)/(276-74)); ev.preventDefault(); }
      boat.addEventListener('pointerdown',function(){drag=true});
      s3.addEventListener('pointermove',move);
      s3.addEventListener('pointerup',function(){drag=false});
      s3.addEventListener('pointerleave',function(){drag=false});
    }

    /* 4: tap the cups */
    var s4=document.getElementById('sc-4');
    if(s4){
      hint(s4,T('اضغط على فنجان','Tap a cup'));
      s4.querySelectorAll('.sc-cupg').forEach(function(g,i){
        g.addEventListener('click',function(){
          g.querySelector('.sc-fill').setAttribute('opacity','1');
          g.querySelector('.sc-steam').setAttribute('opacity','.9');
          hint(s4,T('قهوة تركية: من غير ضغط ومن غير فلتر — التفل في القاع.','Turkish coffee: no pressure, no filter — grounds at the bottom.'));
          if(window.__storyMark) window.__storyMark(4);
        });
      });
    }

    /* 5: tap a city */
    var s5=document.getElementById('sc-5');
    if(s5){
      var card=s5.querySelector('.sc-card');
      var data={
        venice:[T('مختلف عليه','Contested'),T('1632 ليفورنو / 1640 البندقية / 1647','1632 Livorno / 1640 Venice / 1647')],
        vienna:[T('أسطورة + سجل','Legend + record'),T('ديوداتو فتح الأول؛ كولشيتسكي أسطورة','Diodato opened the first; Kolschitzky is legend')],
        london:[T('مسجّل','Documented'),T('روزي 1652 · إعلان 1675 · لويد 1688','Rosee 1652 · proclamation 1675 · Lloyd 1688')]
      };
      hint(s5,T('اضغط على مدينة','Tap a city'));
      s5.querySelectorAll('.sc-city').forEach(function(c){
        c.addEventListener('click',function(){
          var k=c.getAttribute('data-city'), d=data[k]; if(!d) return;
          card.setAttribute('opacity','1');
          s5.querySelector('.sc-ct').textContent=d[0];
          s5.querySelector('.sc-cs').textContent=d[1];
          hint(s5,T('كل مدينة ليها مصدرها تحت الفصل.','Each city has its source under the chapter.'));
          if(window.__storyMark) window.__storyMark(5);
        });
      });
    }

    /* 6: drag the seedling */
    var s6=document.getElementById('sc-6');
    if(s6){
      var seed=s6.querySelector('.sc-seed'), path6=s6.querySelector('#r6'), yr=s6.querySelector('.sc-yr');
      var L6=path6.getTotalLength(), q=0, drag6=false;
      hint(s6,T('اسحب الشتلة عبر المحيط','Drag the seedling across the ocean'));
      function setQ(v){ q=Math.max(0,Math.min(0.93,v)); var pt=path6.getPointAtLength(L6*q);
        seed.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
        yr.textContent = q<0.34?'1720':(q<0.7?'1728':'1727');
        if(q>0.72){ hint(s6,T('البرازيل: البذور وصلت 1727، والتصدير الحقيقي بعد ~80 سنة.','Brazil: seeds arrived 1727, real exports about 80 years later.')); if(window.__storyMark) window.__storyMark(6); }
        else hint(s6,T('اسحب الشتلة عبر المحيط','Drag the seedling across the ocean'));
      }
      function mv(ev){ if(!drag6) return; var r=s6.getBoundingClientRect(); var x=(ev.touches?ev.touches[0].clientX:ev.clientX)-r.left;
        setQ((x/r.width)*340/340); ev.preventDefault(); }
      function down6(ev){ drag6=true; mv(ev); }
      seed.addEventListener('pointerdown',down6);
      s6.addEventListener('pointerdown',down6);
      s6.addEventListener('pointermove',mv);
      s6.addEventListener('pointerup',function(){drag6=false});
      s6.addEventListener('pointerleave',function(){drag6=false});
    }

    /* 7: pull the lever */
    var s7=document.getElementById('sc-7');
    if(s7){
      var lev=s7.querySelector('.sc-lever'), shot=s7.querySelector('.sc-shot'), cre=s7.querySelector('.sc-crema2');
      var pulled=false;
      hint(s7,T('اسحب الرافعة لتحت','Pull the lever down'));
      function pull(){
        pulled=!pulled;
        lev.style.transform=pulled?'translate(170px,76px) rotate(38deg)':'translate(170px,76px)';
        shot.setAttribute('opacity',pulled?'1':'0');
        cre.setAttribute('opacity',pulled?'1':'0');
        hint(s7,pulled?T('٩ بار: الكريما بتظهر، والقوام زي العسل الدافي.','9 bar: crema appears, body like warm honey.'):T('اسحب الرافعة لتحت','Pull the lever down'));
        if(pulled && window.__storyMark) window.__storyMark(7);
      }
      lev.addEventListener('click',pull);
      lev.style.transition='transform .5s cubic-bezier(.2,.7,.2,1)';
      s7.addEventListener('click',function(e){ if(e.target===lev||lev.contains(e.target)) return; });
    }
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  window.__storyScenesReload=function(){ /* language changed: rebuild text hints */ init(); };
})();
