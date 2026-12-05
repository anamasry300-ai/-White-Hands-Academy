/* Unit 2 — Filter & Tasting: the five small interactive labs.
   Each one is illustrative: no lab publishes a standard, a threshold or a number
   that a source did not state. Mounted automatically on render and on language switch. */
(function(){
  var isAr = function(){ return (document.documentElement.lang||'').indexOf('ar')===0; };
  var t = function(ar,en){ return isAr()? ar : en; };
  function el(html){ var d=document.createElement('div'); d.innerHTML=html.trim(); return d.firstChild; }
  function money(n){ return (Math.round(n*100)/100).toString(); }

  /* ---------- 1. sorter: percolation vs immersion ---------- */
  var SORTER = [
    {k:'V60',      fam:'p', ar:'V60', en:'V60',            why_ar:'ماء بيصبّ على الطبقة ويعدّي مرة واحدة.', why_en:'Water pours through the bed once.'},
    {k:'Chemex',   fam:'p', ar:'كيمكس', en:'Chemex',       why_ar:'نفس فكرة الترشيح، بفلتر تقيل وطبقة أسمك.', why_en:'Same percolation idea, with a thicker filter and bed.'},
    {k:'French press', fam:'i', ar:'فرنش برس', en:'French press', why_ar:'البن والماء مع بعض، والاستخلاص بالوقت.', why_en:'Coffee and water stay together; time does the work.'},
    {k:'Cupping bowl', fam:'i', ar:'كاسة كابينج', en:'Cupping bowl', why_ar:'تغطيس كامل — ده المرجع اللي بنقارن بيه.', why_en:'Full immersion — the reference we compare against.'}
  ];
  function sorter(box){
    var picked=null, placed={};
    function draw(){
      box.innerHTML='';
      var head=el('<div class="u2-h">'+t('١. اختار الأداة، ٢. حطها في عيلتها','1. Pick a tool, 2. put it in its family')+'</div>');
      box.appendChild(head);
      var chips=el('<div class="u2-chips"></div>');
      SORTER.forEach(function(s){
        var b=el('<button type="button" class="u2-chip'+(placed[s.k]?' done':'')+(picked===s.k?' sel':'')+'">'+t(s.ar,s.en)+'</button>');
        b.onclick=function(){ picked=s.k; draw(); };
        chips.appendChild(b);
      });
      box.appendChild(chips);
      var zones=el('<div class="u2-zones"></div>');
      [['p',t('ترشيح','Percolation')],['i',t('تغطيس','Immersion')]].forEach(function(z){
        var zz=el('<button type="button" class="u2-zone"><b>'+z[1]+'</b><span>'+(placed[picked]? '':'')+'</span></button>');
        zz.onclick=function(){
          if(!picked) return;
          placed[picked]=z[0]; picked=null; draw();
        };
        zones.appendChild(zz);
      });
      box.appendChild(zones);
      var fb=el('<div class="u2-fb"></div>');
      SORTER.forEach(function(s){
        if(!placed[s.k]) return;
        var ok = placed[s.k]===s.fam;
        fb.appendChild(el('<div class="u2-line '+(ok?'good':'bad')+'"><b>'+t(s.ar,s.en)+'</b> — '+(ok? t('صح','correct') : t('لأ، دي '+ (s.fam==='p'? 'ترشيح':'تغطيس'),'no, this is '+(s.fam==='p'?'percolation':'immersion')))+'. '+t(s.why_ar,s.why_en)+'</div>'));
      });
      var left = SORTER.filter(function(s){return !placed[s.k];}).length;
      if(!left) fb.appendChild(el('<div class="u2-line done">'+t('خلصت الأربعة. مفيش «أفضل طريقة» — كل واحدة ليها تحكم مختلف.','All four placed. There is no "best method" — each gives you different control.')+'</div>'));
      box.appendChild(fb);
    }
    draw();
  }

  /* ---------- 2. chart: strength and extraction ---------- */
  function chart(box){
    box.innerHTML='<div class="u2-h">'+t('حرّك المتغيرات وشوف النقطة فين','Move the variables and watch the point')+'</div>'+
      '<div class="u2-ctl"><label>'+t('الطحن (ناعم ← خشن)','Grind (coarse ← fine)')+'<input type="range" min="0" max="100" value="50" data-v="grind"></label>'+
      '<label>'+t('الجرعة (جرام)','Dose (g)')+'<input type="range" min="12" max="24" value="18" data-v="dose"></label>'+
      '<label>'+t('الوقت (ثانية)','Time (seconds)')+'<input type="range" min="90" max="300" value="180" data-v="time"></label></div>'+
      '<div class="u2-plot"><div class="u2-plot-grid"></div><div class="u2-dot"></div><div class="u2-plot-x">'+t('نسبة الاستخلاص ←','extraction yield →')+'</div><div class="u2-plot-y">'+t('القوة (TDS) ←','strength (TDS) →')+'</div></div>'+
      '<div class="u2-read"></div>'+
      '<div class="u2-note">'+t('الرسم توضيحي: الأرقام محسوبة بمعادلة بسيطة للتمرين، مش معايرة على جهاز قياس، ومش عتبات منشورة.','Illustrative only: the numbers come from a simple training formula, not from a calibrated instrument, and not from published thresholds.')+'</div>';
    var s={grind:50,dose:18,time:180};
    function calc(){
      var f=s.grind/100;
      var pe=14+10*f+((s.time-180)/60)*1.6;
      pe=Math.max(12,Math.min(26,pe));
      var tds=s.dose*pe/250;
      return {pe:pe,tds:tds};
    }
    function upd(){
      var r=calc();
      var dot=box.querySelector('.u2-dot');
      var x=Math.max(0,Math.min(1,(r.pe-12)/(26-12)));
      var y=Math.max(0,Math.min(1,(2.0-r.tds)/(2.0-1.0)));
      dot.style.left=(6+x*88)+'%'; dot.style.bottom=(8+y*80)+'%';
      box.querySelector('.u2-read').innerHTML='<span><b>'+t('استخلاص','Extraction')+'</b> '+money(r.pe)+'%</span><span><b>TDS</b> '+money(r.tds)+'%</span><span><b>'+t('جرعة','Dose')+'</b> '+s.dose+' g</span>';
    }
    Array.prototype.forEach.call(box.querySelectorAll('input[type=range]'),function(inp){
      inp.oninput=function(){ s[inp.dataset.v]=Number(inp.value); upd(); };
    });
    upd();
  }

  /* ---------- 3. wheel: describe two cups ---------- */
  var DESC=[['fruity',t('فاكهي','Fruity')],['citrus',t('حمضيات','Citrus')],['floral',t('زهري','Floral')],['nutty',t('مكسّرات','Nutty')],['cocoa',t('كاكاو','Cocoa')],['caramel',t('كراميل','Caramel')],['spice',t('توابل','Spice')],['roasted',t('محمّص','Roasted')],['sour',t('حموضة','Sour')],['bitter',t('مرارة','Bitter')],['sweet',t('حلاوة','Sweet')],['earthy',t('ترابي','Earthy')]];
  function wheel(box){
    var A={},B={};
    box.innerHTML='<div class="u2-h">'+t('اختار ٣ أوصاف لكل كوب','Pick three descriptors for each cup')+'</div>'+
      '<div class="u2-wheels"><div class="u2-cup"><b>'+t('كوب أ','Cup A')+'</b><div class="u2-wchips" data-cup="a"></div></div>'+
      '<div class="u2-cup"><b>'+t('كوب ب','Cup B')+'</b><div class="u2-wchips" data-cup="b"></div></div></div><div class="u2-fb"></div>';
    function draw(){
      ['a','b'].forEach(function(c){
        var store=c==='a'?A:B, host=box.querySelector('.u2-wchips[data-cup="'+c+'"]');
        host.innerHTML='';
        DESC.forEach(function(d){
          var b=el('<button type="button" class="u2-chip'+(store[d[0]]?' sel':'')+'">'+d[1]+'</button>');
          b.onclick=function(){
            if(store[d[0]]) delete store[d[0]];
            else if(Object.keys(store).length<3) store[d[0]]=1;
            draw();
          };
          host.appendChild(b);
        });
      });
      var ka=Object.keys(A),kb=Object.keys(B);
      var both=ka.filter(function(k){return kb.indexOf(k)>=0;});
      var fb=box.querySelector('.u2-fb');
      fb.innerHTML='<div class="u2-line">'+t('كوب أ: ','Cup A: ')+(ka.length? ka.map(function(k){return DESC.filter(function(d){return d[0]===k;})[0][1];}).join(' · '):'—')+'</div>'+
        '<div class="u2-line">'+t('كوب ب: ','Cup B: ')+(kb.length? kb.map(function(k){return DESC.filter(function(d){return d[0]===k;})[0][1];}).join(' · '):'—')+'</div>'+
        '<div class="u2-line done">'+t('اللي اتقاطع: ','Overlap: ')+(both.length? both.map(function(k){return DESC.filter(function(d){return d[0]===k;})[0][1];}).join(' · '): t('لسه مفيش','nothing yet'))+'</div>';
    }
    draw();
  }

  /* ---------- 4. cupping sheet ---------- */
  function cupping(box){
    var rows=[['aroma',t('رائحة','Aroma')],['flavour',t('نكهة','Flavour')],['acidity',t('حموضة','Acidity')],['body',t('جسم','Body')],['balance',t('توازن','Balance')]];
    var samples=[1,2,3];
    var html='<div class="u2-h">'+t('استمارة مبسّطة — ٣ عينات، درجات من ٦ لـ١٠','Simplified sheet — 3 samples, scores 6 to 10')+'</div><div class="u2-tablewrap"><table class="u2-table"><tr><th>'+t('الصفة','Attribute')+'</th>'+samples.map(function(n){return '<th>'+t('عينة ','Sample ')+n+'</th>';}).join('')+'</tr>';
    rows.forEach(function(r){
      html+='<tr><td>'+r[1]+'</td>'+samples.map(function(n){return '<td><input type="number" min="6" max="10" step="0.25" data-a="'+r[0]+'" data-s="'+n+'"></td>';}).join('')+'</tr>';
    });
    html+='</table></div><label class="u2-notel">'+t('ملاحظة (اختياري)','Note (optional)')+'<input type="text" class="u2-note-in" placeholder="'+t('اكتب اللي لاحظته','what you noticed')+'"></label><div class="u2-fb"></div>';
    box.innerHTML=html;
    function check(){
      var vals={},flags=[];
      Array.prototype.forEach.call(box.querySelectorAll('input[type=number]'),function(i){
        if(i.value==='') return;
        vals[i.dataset.s]=vals[i.dataset.s]||{};
        vals[i.dataset.s][i.dataset.a]=Number(i.value);
      });
      Object.keys(vals).forEach(function(s){
        var v=vals[s];
        if(v.aroma!=null&&v.flavour!=null&&Math.abs(v.aroma-v.flavour)>=2){
          flags.push(t('العينة '+s+': الرائحة والنكهة بينهم فرق كبير من غير تفسير.','Sample '+s+': aroma and flavour differ a lot with no explanation.'));
        }
        if(v.acidity!=null&&v.body!=null&&v.acidity>=9.5&&v.body<=6.5){
          flags.push(t('العينة '+s+': حموضة عالية جدًا مع جسم منخفض جدًا — راجع الملاحظة.','Sample '+s+': very high acidity with very low body — check your note.'));
        }
      });
      var note=box.querySelector('.u2-note-in').value.trim();
      var fb=box.querySelector('.u2-fb');
      fb.innerHTML = flags.length? flags.map(function(f){return '<div class="u2-line bad">'+f+'</div>';}).join('') + (note? '' : '<div class="u2-line">'+t('فيه تنبيه، والملاحظة فاضية.','There is a flag and the note is empty.')+'</div>')
        : '<div class="u2-line done">'+t('مفيش تنبيه على التناقضات اللي بنفحصها. ده مش تقييم جودة.','No flag on the inconsistencies we check. This is not a quality grade.')+'</div>';
    }
    Array.prototype.forEach.call(box.querySelectorAll('input'),function(i){ i.oninput=check; });
    check();
  }

  /* ---------- 5. water log ---------- */
  function water(box){
    box.innerHTML='<div class="u2-h">'+t('سجل الفلتر','Filter log')+'</div>'+
      '<div class="u2-ctl"><label>'+t('آخر تغيير للفلتر','Last filter change')+'<input type="date" data-v="date"></label>'+
      '<label>'+t('استهلاكك اليومي (لتر)','Daily use (litres)')+'<input type="number" min="0" step="1" value="40" data-v="litres"></label>'+
      '<label>'+t('سعة الفلتر عندك (لتر) — من كتالوج الشركة','Your filter capacity (litres) — from the maker')+'<input type="number" min="0" step="100" value="6000" data-v="cap"></label></div><div class="u2-fb"></div>';
    function upd(){
      var d=box.querySelector('[data-v=date]').value;
      var l=Number(box.querySelector('[data-v=litres]').value||0);
      var cap=Number(box.querySelector('[data-v=cap]').value||0);
      var fb=box.querySelector('.u2-fb');
      if(!d){ fb.innerHTML='<div class="u2-line">'+t('اختار تاريخ آخر تغيير.','Pick the last change date.')+'</div>'; return; }
      var days=Math.max(0,Math.floor((Date.now()-new Date(d+'T00:00:00').getTime())/86400000));
      var used=days*l;
      var pct=cap>0? Math.min(100,Math.round(used/cap*100)) : null;
      fb.innerHTML='<div class="u2-line"><b>'+t('أيام','Days')+':</b> '+days+' · <b>'+t('لتر عدّى','litres used')+':</b> '+used+(pct!=null? ' · <b>'+t('من السعة','of capacity')+':</b> '+pct+'%':'')+'</div>'+
        (pct!=null && pct>=100? '<div class="u2-line bad">'+t('عدّيت السعة اللي كتبتها — الفلتر مستحق تغيير.','You are past the capacity you entered — the filter is due.')+'</div>'
        : pct!=null && pct>=80? '<div class="u2-line">'+t('قربت من السعة — جهّز فلتر بديل.','Close to capacity — have a spare ready.')+'</div>' : '')+
        '<div class="u2-note">'+t('السعة بتاعتك انت، من كتالوج الشركة. الموقع مش بينشر أرقام سعة أو عتبات.','The capacity is yours, from the maker\'s own catalogue. The site publishes no capacity figures or thresholds.')+'</div>';
    }
    Array.prototype.forEach.call(box.querySelectorAll('input'),function(i){ i.oninput=upd; i.onchange=upd; });
    var dt=box.querySelector('[data-v=date]');
    dt.value=new Date().toISOString().slice(0,10);
    upd();
  }

  var BUILD={sorter:sorter,chart:chart,wheel:wheel,cupping:cupping,water:water};
  function mount(root){
    var nodes=(root||document).querySelectorAll('.u2-lab[data-widget]');
    Array.prototype.forEach.call(nodes,function(n){
      if(n.dataset.mounted==='1') return;
      var f=BUILD[n.dataset.widget]; if(!f) return;
      n.dataset.mounted='1';
      try{ f(n); }catch(e){ n.textContent=''; }
    });
  }
  window.u2Mount=mount;
  function boot(){
    mount(document);
    var mo=new MutationObserver(function(){ mount(document); });
    var r=document.getElementById('root')||document.body;
    mo.observe(r,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
