/* Coffee Odyssey — the thread, the roast, the beans you collect, and your own cup.
   Every shape here is drawn in SVG at runtime in this file: no third-party art, nothing to license.
   The finale's crema pattern is generated at random in the reader's browser and is labelled as play,
   not as a fact: it is the reader's own cup, never a claim about coffee. */
(function(){
  var GOLD='#d4a85a';
  function EN(){ return document.documentElement.lang==='en'; }
  function T(a,e){ return EN()?e:a; }

  /* ---------------- 1. the beans: one per scene you actually play ---------------- */
  var marks={};
  function count(){ var n=0,k; for(k in marks){ if(marks[k]) n++; } return n; }
  window.__storyMark=function(n){ if(marks[n]) return; marks[n]=1; paint(); };
  function paint(){
    var row=document.getElementById('markRow'); if(!row) return;
    var n=count();
    var beans=row.querySelectorAll('i');
    for(var i=0;i<beans.length;i++){ beans[i].className = (i<n ? 'on' : ''); }
    var lab=document.getElementById('markLabel');
    if(lab) lab.textContent = (n>=7)
      ? T('جمعت الحبوب السبعة.','All seven beans collected.')
      : T(n+' من ٧ مشاهد اتجربت', n+' of 7 scenes played');
  }

  /* ---------------- 2. the thread: a hand-drawn gold line that fills as you read ---------------- */
  var rail=null, path=null, bead=null, plen=1;
  function buildThread(){
    rail=document.createElement('div');
    rail.className='thread no-print'; rail.setAttribute('aria-hidden','true');
    rail.innerHTML='<svg viewBox="0 0 14 1000" preserveAspectRatio="none">'+
      '<path d="M7 0 C13 130,1 210,7 330 C13 450,1 530,7 650 C13 770,1 850,7 1000" fill="none" '+
      'stroke="'+GOLD+'" stroke-opacity=".34" stroke-width="1.5" stroke-linecap="round"/></svg>'+
      '<b class="tbead"></b>';
    document.body.appendChild(rail);
    path=rail.querySelector('path'); plen=path.getTotalLength();
    path.style.strokeDasharray=plen; path.style.strokeDashoffset=plen;
    bead=rail.querySelector('.tbead');
  }

  function onScroll(){
    var h=document.documentElement, max=h.scrollHeight-h.clientHeight;
    var p=max>0?Math.min(1,Math.max(0,h.scrollTop/max)):0;
    if(path){ path.style.strokeDashoffset=plen*(1-p); bead.style.top=(p*100)+'%'; }
    /* the page itself roasts: cool dawn at the top, deep roast at the end */
    h.style.setProperty('--roast',(p*0.9).toFixed(3));
  }

  /* ---------------- 3. your own cup ---------------- */
  var fill=0, holding=false, done=false, raf=0, last=0, code='';

  function cupMarkup(){
    return '<svg viewBox="0 0 340 224" class="cupsvg" role="img" aria-label="cup">'+
      '<defs>'+
      '<radialGradient id="gCup"><stop offset="0" stop-color="#262b36"/><stop offset="1" stop-color="#161a22"/></radialGradient>'+
      '<radialGradient id="gLiq"><stop offset="0" stop-color="#7a5030"/><stop offset=".5" stop-color="#4d2e18"/><stop offset="1" stop-color="#26150a"/></radialGradient>'+
      '<radialGradient id="gCrema"><stop offset="0" stop-color="#b98a4c"/><stop offset=".6" stop-color="#96682f"/><stop offset="1" stop-color="#6b4419"/></radialGradient>'+
      '<radialGradient id="gHalo"><stop offset="0" stop-color="#d4a85a" stop-opacity=".38"/><stop offset="1" stop-color="#d4a85a" stop-opacity="0"/></radialGradient>'+
      '<linearGradient id="gStream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98d4a" stop-opacity="0"/><stop offset=".55" stop-color="#dca65f"/><stop offset="1" stop-color="#8a5a2a"/></linearGradient>'+
      '<clipPath id="cupClip"><circle cx="170" cy="112" r="62"/></clipPath>'+
      '</defs>'+
      '<circle id="halo" cx="170" cy="112" r="104" fill="url(#gHalo)" opacity="0"/>'+
      '<circle cx="170" cy="118" r="96" fill="#12151a"/>'+
      '<circle cx="170" cy="118" r="86" fill="url(#gCup)" stroke="rgba(212,168,90,.22)"/>'+
      '<circle cx="170" cy="118" r="72" fill="#0d1015" stroke="rgba(255,255,255,.06)"/>'+
      '<circle cx="170" cy="112" r="62" fill="#0a0c10"/>'+
      '<circle id="liqC" cx="170" cy="112" r="0" fill="url(#gLiq)"/>'+
      '<g id="ripples" opacity="0" clip-path="url(#cupClip)">'+
        '<circle class="rp" cx="170" cy="112" r="40" fill="none" stroke="rgba(226,186,132,.45)" stroke-width="1.6"/>'+
        '<circle class="rp rp2" cx="170" cy="112" r="40" fill="none" stroke="rgba(226,186,132,.35)" stroke-width="1.4"/>'+
      '</g>'+
      '<g id="cremaG" opacity="0" clip-path="url(#cupClip)">'+
        '<circle cx="170" cy="112" r="62" fill="url(#gCrema)"/>'+
        '<g id="pattern"></g>'+
      '</g>'+
      '<circle cx="170" cy="112" r="62" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="3"/>'+
      '<circle cx="170" cy="112" r="70" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="3"/>'+
      '<path id="stream" d="M170 -6 C164 40 176 78 170 108" fill="none" stroke="url(#gStream)" stroke-width="4.5" stroke-linecap="round" opacity="0"/>'+
      '</svg>';
  }

  function pattern(){
    var g=document.getElementById('pattern'); if(!g) return;
    var html='', i, a, rr, w, y0;
    var deg=Math.round(Math.random()*360), n=6+Math.floor(Math.random()*3);
    var heart=Math.random()<0.4;
    html+='<g transform="translate(170 112) rotate('+deg+')">';
    if(heart){
      html+='<path d="M0 26 C -34 6 -24 -26 0 -12 C 24 -26 34 6 0 26 Z" fill="rgba(246,231,200,.92)"/>'+
            '<path d="M0 16 C -20 4 -15 -14 0 -5 C 15 -14 20 4 0 16 Z" fill="rgba(150,108,54,.32)"/>';
    } else {
      for(i=0;i<n;i++){
        var t=n>1?i/(n-1):0.5;
        y0=-24+48*t;
        w=10+22*Math.sin(Math.PI*(0.25+0.6*t));
        html+='<path d="M'+(-w).toFixed(1)+' '+y0.toFixed(1)+' Q 0 '+(y0+8+6*t).toFixed(1)+' '+w.toFixed(1)+' '+y0.toFixed(1)+
          '" fill="none" stroke="rgba(246,231,200,'+(0.95-0.45*t).toFixed(2)+')" stroke-width="'+
          (3.2-1.2*t).toFixed(1)+'" stroke-linecap="round"/>';
      }
      html+='<path d="M0 -27 L0 -19" stroke="rgba(246,231,200,.8)" stroke-width="2.4" stroke-linecap="round"/>';
    }
    html+='</g>';
    for(i=0;i<10;i++){
      a=Math.random()*Math.PI*2; rr=Math.random()*56;
      html+='<circle cx="'+(170+Math.cos(a)*rr).toFixed(1)+'" cy="'+(112+Math.sin(a)*rr).toFixed(1)+
        '" r="'+(0.8+Math.random()*1.9).toFixed(1)+'" fill="rgba(255,240,208,.30)"/>';
    }
    g.innerHTML=html;
    code='#'+(1000+Math.floor(Math.random()*9000));
  }

  function draw(){
    var liq=document.getElementById('liqC'); if(!liq) return;
    var r=Math.max(0,Math.min(1,fill));
    liq.setAttribute('r',(r*62).toFixed(1));
    var crema=document.getElementById('cremaG');
    if(crema) crema.setAttribute('opacity', r>0.72 ? ((r-0.72)/0.28).toFixed(2) : '0');
    var st=document.getElementById('stream');
    if(st) st.setAttribute('opacity', (holding && !done) ? '1' : '0');
    var rip=document.getElementById('ripples');
    if(rip) rip.setAttribute('opacity', (holding && !done) ? '1' : '0');
    var halo=document.getElementById('halo');
    if(halo) halo.setAttribute('opacity', (r*0.95).toFixed(2));
    var host=document.getElementById('sc-8');
    if(host && host.classList) host.classList.toggle('pouring', !!(holding && !done));
  }

  function tick(ts){
    if(!holding || done) return;
    if(!last) last=ts;
    var dt=Math.min(80,ts-last); last=ts;
    fill=Math.min(1,fill+dt/2100);
    draw();
    if(fill>=1){ finish(); return; }
    raf=requestAnimationFrame(tick);
  }

  function finish(){
    done=true; holding=false; last=0;
    pattern(); draw();
    var crema=document.getElementById('cremaG'); if(crema) crema.setAttribute('opacity','1');
    var st=document.getElementById('stream'); if(st) st.setAttribute('opacity','0');
    var glow=document.getElementById('halo'); if(glow){ glow.setAttribute('opacity','1'); glow.style.transition='opacity 1.2s ease'; setTimeout(function(){ glow.setAttribute('opacity','.35'); },900); }
    var out=document.getElementById('cremaCode');
    if(out) out.innerHTML=T('نقشتك <b>'+code+'</b> — اتولدت في المتصفح دلوقتي، ومش هتتكرر. ',
      'Your pattern <b>'+code+'</b> — generated in your browser just now, and it will not repeat. ')+
      T('دي لعب، مش معلومة عن القهوة.','This is play, not a fact about coffee.');
    var btn=document.getElementById('pourBtn');
    if(btn){ btn.textContent=T('فنجان تاني','Another cup'); btn.classList.add('again'); }
  }

  function reset(){
    done=false; fill=0; last=0;
    var g=document.getElementById('pattern'); if(g) g.innerHTML='';
    var crema=document.getElementById('cremaG'); if(crema) crema.setAttribute('opacity','0');
    var out=document.getElementById('cremaCode'); if(out) out.textContent='';
    var btn=document.getElementById('pourBtn');
    if(btn){ btn.textContent=T('اضغط وفضل ضاغط','Press and hold'); btn.classList.remove('again'); }
    draw();
  }

  function startHold(){
    if(done) reset();
    if(holding) return;
    holding=true; last=0; draw();
    raf=requestAnimationFrame(tick);
  }
  function stopHold(){ holding=false; last=0; draw();
    var out=document.getElementById('cremaCode');
    if(out && !done && fill>0 && fill<1) out.textContent=T('كمّل الضغط لحد ما الفنجان يتملى.','Keep holding until the cup is full.');
  }

  function buildCup(){
    var host=document.getElementById('sc-8');
    if(!host) return;
    host.innerHTML=cupMarkup();
    draw();
    var btn=document.getElementById('pourBtn');
    if(btn){
      btn.addEventListener('pointerdown',function(e){ e.preventDefault(); try{ btn.setPointerCapture(e.pointerId); }catch(_e){} startHold(); });
      btn.addEventListener('pointerup',stopHold);
      btn.addEventListener('pointercancel',stopHold);
      window.addEventListener('pointerup',function(){ if(holding) stopHold(); });
      btn.addEventListener('contextmenu',function(e){ e.preventDefault(); });
      btn.addEventListener('keydown',function(e){ if(e.key===' '||e.key==='Enter'){ e.preventDefault(); startHold(); } });
      btn.addEventListener('keyup',function(e){ if(e.key===' '||e.key==='Enter'){ stopHold(); } });
    }
  }

  /* ---------------- boot ---------------- */
  function labels(){
    var btn=document.getElementById('pourBtn');
    if(btn){
      btn.textContent = done ? T('فنجان تاني','Another cup') : T('اضغط وفضل ضاغط','Press and hold');
      if(done) btn.classList.add('again');
    }
    var out=document.getElementById('cremaCode');
    if(out){
      if(done && code){
        out.innerHTML=T('نقشتك <b>'+code+'</b> — اتولدت في المتصفح دلوقتي، ومش هتتكرر. ',
          'Your pattern <b>'+code+'</b> — generated in your browser just now, and it will not repeat. ')+
          T('دي لعب، مش معلومة عن القهوة.','This is play, not a fact about coffee.');
      } else if(!fill) out.textContent='';
    }
    paint();
  }

  function init(){
    if(!document.querySelector('.thread')) buildThread();
    buildCup();
    labels();
    onScroll();
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  try{
    new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});
  }catch(e){}
  window.__magicReload=init;
})();
