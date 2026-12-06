/* Units 3 and 4: the interactive labs (tree, origin, process, profile, preshift, cost, maint, bar, month).
   Every lab is illustrative. Unit 3 labs repeat only what a cited source states; Unit 4 labs run on the
   learner's own numbers and publish none. Mounted on render and on language switch. */
(function(){
  var isAr=function(){ return (document.documentElement.lang||'').indexOf('ar')===0; };
  var t=function(ar,en){ return isAr()? ar : en; };
  function el(html){ var d=document.createElement('div'); d.innerHTML=html.trim(); return d.firstChild; }
  function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function num(v){ return v===''||v==null? null : Number(v); }
  function r2(n){ return (Math.round(n*100)/100).toString(); }
  function store(k,v){ try{ if(v===undefined){ var s=localStorage.getItem(k); return s? JSON.parse(s):null; } localStorage.setItem(k,JSON.stringify(v)); }catch(e){ return null; } }

  /* ---------- 3.1 family tree ---------- */
  var TREE=[
    {ar:'جنس Coffea',en:'Genus Coffea',note_ar:'القهوة التجارية كلها من نوعين منه: أرابيكا وروبستا.',note_en:'Commercial coffee comes from two of its species: arabica and robusta.',kids:[
      {ar:'C. canephora (روبستا)',en:'C. canephora (robusta)',note_ar:'أحد الأبوين الاثنين للأرابيكا (Nature Genetics 2024). توقّع ICO لموسم 2023/24: 75.8 مليون شوال.',note_en:'One of arabica\'s two parent species (Nature Genetics 2024). ICO forecast for 2023/24: 75.8 million bags.'},
      {ar:'C. eugenioides',en:'C. eugenioides',note_ar:'الأب التاني للأرابيكا حسب نفس الدراسة.',note_en:'The other parent of arabica, per the same study.'},
      {ar:'C. arabica (أرابيكا)',en:'C. arabica',note_ar:'هجين رباعي المجموعة بين الاتنين. حوالي 60% من منتجات القهوة. توقّع ICO 2023/24: 102.2 مليون شوال. التأسيس من 350 ألف لـ610 ألف سنة.',note_en:'An allotetraploid hybrid of the two. About 60% of coffee products. ICO forecast 2023/24: 102.2 million bags. Founding event 350,000–610,000 years ago.',kids:[
        {ar:'مجموعات برّية',en:'Wild accessions',note_ar:'الأرابيكا البرية في غابات جنوب غرب إثيوبيا؛ اليونسكو بتسمّي كافا «مركز الأصل والتنوع الوراثي». الانفصال عن أصول الأصناف المزروعة من حوالي 30.5 ألف سنة.',note_en:'Wild arabica in the forests of south-western Ethiopia; UNESCO calls Kafa the centre of origin and genetic diversity. Split from the cultivar progenitors about 30.5 thousand years ago.'},
        {ar:'أصول الأصناف المزروعة',en:'Cultivar progenitors',note_ar:'منها تنزل سلالتين كبار.',note_en:'Two main lineages descend from them.',kids:[
          {ar:'Typica',en:'Typica',note_ar:'الهولنديون زرعوا الأرابيكا في جنوب شرق آسيا وأسسوا مجموعة Typica.',note_en:'The Dutch cultivated arabica in Southeast Asia and founded the Typica group.'},
          {ar:'Bourbon',en:'Bourbon',note_ar:'الفرنسيون زرعوها في جزيرة بوربون (رينيون)، ونسل نبتة واحدة نجت بحلول 1720.',note_en:'The French grew it on the island of Bourbon (Réunion); descendants of a single plant that survived by 1720.'}
        ]},
        {ar:'أصناف اتهجّنت مع الروبستا',en:'Lines crossed with robusta',note_ar:'الدراسة بتشمل هجين تيمور وخمس تهجينات رجعية منه مع أرابيكا.',note_en:'The study includes the Timor hybrid and five of its backcrosses to arabica.'}
      ]}
    ]}
  ];
  function tree(box){
    function node(n){
      var kids=n.kids? n.kids.map(node).join('') : '';
      return '<details class="u3-node"><summary><b>'+esc(t(n.ar,n.en))+'</b></summary><div class="u3-note">'+esc(t(n.note_ar,n.note_en))+'</div>'+(kids? '<div class="u3-kids">'+kids+'</div>':'')+'</details>';
    }
    box.innerHTML='<div class="u2-h">'+t('افتح كل فرع','Open each branch')+'</div>'+TREE.map(node).join('')+
      '<div class="u2-note">'+t('كل سطر من الدراسة ومن توقّع ICO. مفيش وصف طعم لأي صنف.','Each line is from the study and the ICO forecast. No variety is given a taste description.')+'</div>';
    var first=box.querySelector('details'); if(first) first.open=true;
  }

  /* ---------- 3.2 legend, document or biology ---------- */
  var ORIGIN=[
    {k:'L',ar:'راعي لاحظ إن ماعزه نشيط بعد أكل ثمار البن.',en:'A herder noticed his goats become lively after eating coffee cherries.',why_ar:'أسطورة. أقدم نسخة مطبوعة من 1671 والراعي من غير اسم، ومفيش مصدر اتفحص بيوثّق راعي حقيقي.',why_en:'Legend. The earliest printed version is from 1671 and the herder has no name; no source consulted documents a real goatherd.'},
    {k:'D',ar:'القهوة كانت معروفة عند جماعات صوفية في اليمن بحلول القرن الخامس عشر.',en:'Coffee was known among Sufi communities in Yemen by the 15th century.',why_ar:'وثيقة (بحسب مؤرخي المصادر العربية). المصادر المعاصرة قليلة، فالتواريخ مش مضبوطة لليوم.',why_en:'Document (according to historians of the Arabic sources). Contemporary sources are scarce, so dates are not exact.'},
    {k:'B',ar:'الأرابيكا البرية بتنمو في غابات جنوب غرب إثيوبيا.',en:'Wild arabica grows in the forests of south-western Ethiopia.',why_ar:'دليل بيولوجي: بيتأكد من مجموعات النباتات والـDNA، واليونسكو بتسمّي كافا مركز الأصل.',why_en:'Biological evidence: it rests on plant collections and DNA, and UNESCO calls Kafa the centre of origin.'},
    {k:'L',ar:'قديس اسمه بابا بودان زرع «سبع بذور» في الهند.',en:'A saint named Baba Budan planted "seven seeds" in India.',why_ar:'أسطورة: الحكاية بترويها مصادر هندية والتواريخ بتختلف، ومفيش سجل مستقل.',why_en:'Legend: it is told by Indian sources, the dates differ, and there is no independent record.'},
    {k:'B',ar:'الأرابيكا اتزرعت أول مرة في اليمن من بذور جاية من إثيوبيا.',en:'Arabica was first cultivated in Yemen, from Ethiopian seed.',why_ar:'دليل جيني: دراسة 2022 بتقدّر القرن الـ15، وبعض الكتّاب بيقولوا الـ16.',why_en:'Genetic evidence: a 2022 study puts it in the 15th century, and some authors say the 16th.'},
    {k:'N',ar:'تصنيف محمية كافا عند اليونسكو بيضمن كوب ممتاز.',en:'The Kafa biosphere designation guarantees an excellent cup.',why_ar:'مفيش مصدر قرأناه بيقول كده. التصنيف بيحدد مكان وحمايته.',why_en:'No source we read says this. The designation defines a place and its protection.'},
    {k:'D',ar:'أطروحة الجزيري (1587–88) هي أقدم نص موثوق عن القهوة.',en:'Al-Jazīrī\'s treatise (1587–88) is the earliest reliable text on coffee.',why_ar:'وثيقة: دراسة 2026 بتؤرّخه كده وبتسمّيه أقدم نص موثوق، لكن بتحذّر إن التواريخ تتعامل بحذر.',why_en:'Document: a 2026 study dates it so and calls it the earliest reliable text, but warns dates need caution.'}
  ];
  function origin(box){
    var ans={};
    function draw(){
      box.innerHTML='<div class="u2-h">'+t('صنّف كل جملة','Classify each statement')+'</div>';
      ORIGIN.forEach(function(s,i){
        var row=el('<div class="u3-q"><div class="u3-qt">'+esc(t(s.ar,s.en))+'</div></div>');
        var chips=el('<div class="u2-chips"></div>');
        [['L',t('أسطورة','Legend')],['D',t('وثيقة','Document')],['B',t('بيولوجيا','Biology')],['N',t('مفيش مصدر','No source')]].forEach(function(o){
          var b=el('<button type="button" class="u2-chip'+(ans[i]===o[0]?' sel':'')+'">'+o[1]+'</button>');
          b.onclick=function(){ ans[i]=o[0]; draw(); };
          chips.appendChild(b);
        });
        row.appendChild(chips);
        if(ans[i]){
          var ok=ans[i]===s.k;
          row.appendChild(el('<div class="u2-line '+(ok?'good':'bad')+'"><b>'+(ok? t('صح','Correct') : t('لأ','Not quite'))+'</b> — '+esc(t(s.why_ar,s.why_en))+'</div>'));
        }
        box.appendChild(row);
      });
      var n=Object.keys(ans).length;
      if(n===ORIGIN.length) box.appendChild(el('<div class="u2-line done">'+t('خلصت. الأسطورة والوثيقة والبيولوجيا مش نفس الحاجة، ومفيش مصدر بيحوّل تصنيف مكان لضمان جودة.','Done. Legend, document and biology are not the same thing, and no source turns a place designation into a quality guarantee.')+'</div>'));
    }
    draw();
  }

  /* ---------- 3.3 order the steps ---------- */
  var PROC={
    natural:{ar:'طبيعية',en:'Natural',steps:[['harvest','قطف الثمار','Harvest the cherries'],['lay','فرد الثمار','Lay out the cherries'],['dry','تجفيف','Dry']]},
    washed:{ar:'مغسولة',en:'Washed',steps:[['harvest','قطف الثمار','Harvest the cherries'],['pulp','تقشير الثمرة (pulping)','Pulp the cherry'],['ferment','تخمير','Ferment'],['rinse','شطف','Rinse'],['dry','تجفيف متحكَّم فيه','Controlled drying']]}
  };
  function process(box){
    var cur='natural', picked=[], shuffled={};
    function shuf(a){ var b=a.slice(); for(var i=b.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var x=b[i]; b[i]=b[j]; b[j]=x; } return b; }
    function draw(){
      var P=PROC[cur];
      if(!shuffled[cur]) shuffled[cur]=shuf(P.steps);
      box.innerHTML='';
      var tabs=el('<div class="u2-chips"></div>');
      ['natural','washed'].forEach(function(k){
        var b=el('<button type="button" class="u2-chip'+(cur===k?' sel':'')+'">'+t(PROC[k].ar,PROC[k].en)+'</button>');
        b.onclick=function(){ cur=k; picked=[]; draw(); };
        tabs.appendChild(b);
      });
      box.appendChild(tabs);
      box.appendChild(el('<div class="u2-h">'+t('اضغط الخطوات بالترتيب الصح','Tap the steps in the right order')+'</div>'));
      var chips=el('<div class="u2-chips"></div>');
      shuffled[cur].forEach(function(s){
        var used=picked.indexOf(s[0])>=0;
        var b=el('<button type="button" class="u2-chip'+(used?' done':'')+'">'+esc(t(s[1],s[2]))+'</button>');
        b.onclick=function(){
          if(used) return;
          var want=P.steps[picked.length][0];
          if(s[0]===want) picked.push(s[0]); else { box.querySelector('.u2-fb').innerHTML='<div class="u2-line bad">'+t('مش دلوقتي. فكّر: إيه اللي بيحصل قبل ده؟','Not yet. Think: what has to happen before this?')+'</div>'; return; }
          draw();
        };
        chips.appendChild(b);
      });
      box.appendChild(chips);
      var seq=el('<div class="u3-seq"></div>');
      picked.forEach(function(k,i){ var s=P.steps.filter(function(x){return x[0]===k;})[0]; seq.appendChild(el('<span class="u3-step">'+(i+1)+'. '+esc(t(s[1],s[2]))+'</span>')); });
      box.appendChild(seq);
      var fb=el('<div class="u2-fb"></div>'); box.appendChild(fb);
      if(picked.length===P.steps.length){
        fb.innerHTML='<div class="u2-line good">'+t('ترتيب صح.','Correct order.')+'</div>'+
          '<div class="u2-line done">'+(cur==='natural'
            ? t('بعد القطف الطبيعية بتروح على التجفيف على طول.','After harvest, natural goes straight to drying.')
            : t('بعد القطف، المغسولة بتزوّد التقشير والتخمير والشطف قبل التجفيف. ده مكان الافتراق بين الطريقتين.','After harvest, washed adds pulping, fermenting and rinsing before drying. That is where the two routes diverge.'))+'</div>'+
          '<div class="u2-note">'+t('القطف بيتحط أول خطوة للتبسيط؛ المصدر بيوصف باقي الخطوات. ومفيش حكم نكهة هنا.','Harvest is placed first for simplicity; the source describes the other steps. No flavour verdict is made here.')+'</div>';
      }
    }
    draw();
  }

  /* ---------- 3.4 DTR and colour ---------- */
  var DEV=[0,1,3,5,7], AG=[95,73,50,36,30], ML=[12.2,14.0,16.3,18.3,20.0];
  function interp(x,ys){
    if(x<=DEV[0]) return ys[0];
    for(var i=1;i<DEV.length;i++){ if(x<=DEV[i]){ var f=(x-DEV[i-1])/(DEV[i]-DEV[i-1]); return ys[i-1]+f*(ys[i]-ys[i-1]); } }
    return ys[ys.length-1];
  }
  function mmss(m){ var s=Math.round(m*60); return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2); }
  function profile(box){
    var s={fc:8.75,drop:10.5};
    box.innerHTML='<div class="u2-h">'+t('حدّد الكراك الأول والإسقاط','Set first crack and the drop')+'</div>'+
      '<div class="u2-ctl"><label>'+t('الكراك الأول (دقيقة)','First crack (minutes)')+'<input type="range" min="6" max="12" step="0.25" value="8.75" data-v="fc"></label>'+
      '<label>'+t('الإسقاط (دقيقة)','Drop (minutes)')+'<input type="range" min="6" max="20" step="0.25" value="10.5" data-v="drop"></label></div>'+
      '<svg class="u3-curve" viewBox="0 0 300 130" role="img" aria-label="'+t('منحنى تحميص توضيحي','Schematic roast curve')+'"></svg>'+
      '<div class="u2-read"></div><div class="u2-fb"></div>'+
      '<div class="u2-note">'+t('المنحنى توضيحي من غير مقياس حرارة. الـDTR محسوب بالمعادلة. الـAgtron والفاقد مقدّرين من بيانات دراسة واحدة (إثيوبي طبيعي، وصفة واحدة، مطحون، مقياس Gourmet) ومش بينطبقوا على ماكينتك. المنحنى متوصّف مش متقيّم.','The curve is schematic, with no temperature scale. DTR is calculated by the formula. Agtron and mass loss are estimated from one study (a natural Ethiopian, one recipe, ground, Gourmet scale) and do not apply to your machine. The curve is labelled, not scored.')+'</div>';
    var inFc=box.querySelector('[data-v=fc]'), inDr=box.querySelector('[data-v=drop]');
    function upd(){
      s.fc=Number(inFc.value); s.drop=Math.max(Number(inDr.value),s.fc);
      inDr.min=s.fc; if(Number(inDr.value)<s.fc) inDr.value=s.fc;
      var dev=s.drop-s.fc, dtr=s.drop>0? dev/s.drop*100:0;
      var max=Math.max(20,s.drop+1), X=function(m){return 14+m/max*272;};
      var pts=[[0,22],[1,98],[s.fc,38],[s.drop,24]];
      var path='M'+pts.map(function(p){return X(p[0]).toFixed(1)+','+p[1];}).join(' L');
      var svg=box.querySelector('.u3-curve');
      var labs=[['',0,22,t('شحن','charge')],['',1,98,t('انعطاف','turning point')],['',s.fc,38,t('كراك أول','first crack')],['',s.drop,24,t('إسقاط','drop')]];
      svg.innerHTML='<rect x="0" y="0" width="300" height="130" fill="none"/>'+
        '<line x1="14" y1="116" x2="290" y2="116" stroke="currentColor" opacity=".3"/>'+
        '<path d="'+path+'" fill="none" stroke="var(--accent,#b8912f)" stroke-width="2.5" stroke-linejoin="round"/>'+
        '<rect x="'+X(s.fc).toFixed(1)+'" y="30" width="'+Math.max(0,X(s.drop)-X(s.fc)).toFixed(1)+'" height="86" fill="var(--accent,#b8912f)" opacity=".13"/>'+
        labs.map(function(l,i){ var cx=X(l[1]).toFixed(1); var anchor=i===0?'start':(i===3?'end':'middle'); return '<circle cx="'+cx+'" cy="'+l[2]+'" r="4" fill="var(--accent,#b8912f)"/><text x="'+cx+'" y="'+(l[2]+(i===1?16:-8))+'" font-size="9" fill="currentColor" text-anchor="'+anchor+'">'+l[3]+'</text>'; }).join('')+
        '<text x="290" y="127" font-size="8" fill="currentColor" opacity=".6" text-anchor="end">'+t('الوقت ←','time →')+'</text>';
      var band = dtr>=15&&dtr<=25;
      box.querySelector('.u2-read').innerHTML='<span><b>'+t('وقت التطوير','Development')+'</b> '+mmss(dev)+'</span><span><b>'+t('الوقت الكلي','Total')+'</b> '+mmss(s.drop)+'</span><span><b>DTR</b> '+r2(dtr)+'%</span>';
      var ag=interp(dev,AG), ml=interp(dev,ML);
      box.querySelector('.u2-fb').innerHTML=
        '<div class="u2-line">'+(band? t('الـDTR جوّا النطاق 15–25% اللي بعض المحمصين بيستخدموه للفلتر. ده عُرف عندهم مش معيار.','DTR is inside the 15–25% band some roasters use for filter. That is house practice, not a standard.')
                                   : t('الـDTR برّا النطاق 15–25% اللي بعض المحمصين بيستخدموه للفلتر. مفيش معنى «غلط»: النطاق عُرف مش معيار.','DTR is outside the 15–25% band some roasters use for filter. That does not mean "wrong": the band is house practice, not a standard.'))+'</div>'+
        '<div class="u2-line"><b>'+t('تقدير من الدراسة','Estimate from the study')+':</b> Agtron ≈ '+Math.round(ag)+' · '+t('فاقد وزن','mass loss')+' ≈ '+r2(ml)+'%'+(dev>7? ' ('+t('برّا مدى الدراسة: 7 دقايق','beyond the study range: 7 min')+')':'')+'</div>';
    }
    inFc.oninput=upd; inDr.oninput=upd; upd();
  }

  /* ---------- 3.5 pre-shift checklist ---------- */
  var PRE=[
    ['مجمّع القشور (cyclone) اتفرّغ واتشاف','Chaff collector (cyclone) emptied and checked','Rao, CoffeeTec'],
    ['مفيش حبة بن منسية في الأسطوانة أو صينية التبريد','No stray bean left in the drum or the cooling tray','CoffeeTec'],
    ['مجرى العادم اتفحص حسب جدول المصنّع (بقايا زيت)','Exhaust ducting checked to the maker\'s schedule (oily residue)','CoffeeTec'],
    ['عارف مكان الطفاية وخط المياه وأقدر أوصله وانا بحمّص','I know where the extinguisher and water line are and can reach them while roasting','Rao, CoffeeTec'],
    ['إجراء الحريق من دليل المصنّع معلّق وكل اللي في الوردية قراه','The maker\'s fire procedure is posted and everyone on shift has read it','Rao, CoffeeTec'],
    ['عارف علامات الإنذار: دخان أتقل وحرارة بتطلع بعد قطع الغاز وقشر متوهج','I know the warning signs: heavier smoke, temperature climbing after cutting the gas, glowing chaff','CoffeeTec'],
    ['مش هفتح باب التفريغ وأفرّغ بن مشتعل','I will not open the discharge door and drop burning beans','Rao, CoffeeTec']
  ];
  function preshift(box){
    var on={};
    function draw(){
      var n=Object.keys(on).filter(function(k){return on[k];}).length;
      box.innerHTML='<div class="u2-h">'+t('قبل ما تبدأ الوردية','Before the shift starts')+'</div>';
      PRE.forEach(function(p,i){
        var row=el('<label class="u3-chk"><input type="checkbox"'+(on[i]?' checked':'')+'> <span>'+esc(t(p[0],p[1]))+' <em>('+p[2]+')</em></span></label>');
        row.querySelector('input').onchange=function(){ on[i]=this.checked; draw(); };
        box.appendChild(row);
      });
      box.appendChild(el('<div class="u2-line '+(n===PRE.length?'good':'done')+'">'+(n===PRE.length? t('✅ جاهز. ده مش بديل عن دليل ماكينتك.','✅ Ready. This is not a substitute for your machine\'s manual.') : n+' / '+PRE.length)+'</div>'));
    }
    draw();
  }

  /* ---------- 4.1 cost calculator ---------- */
  function cost(box){
    var F=[['bag',t('سعر كيس البن','Bag price'),'0.01'],['bagg',t('وزن الكيس (جرام)','Bag weight (g)'),'1'],['dose',t('جرعة الكوب (جرام)','Dose per cup (g)'),'0.1'],
      ['milkp',t('سعر لتر الحليب','Milk price per litre'),'0.01'],['milkml',t('حليب في الكوب (مل)','Milk per cup (ml)'),'1'],['cup',t('الكوب والغطاء','Cup and lid'),'0.01'],
      ['wage',t('أجر الساعة','Hourly wage'),'0.01'],['secs',t('ثواني تحضير الكوب','Seconds to make the cup'),'1'],['over',t('هدر وتكاليف ثابتة لكل كوب (اختياري)','Waste and fixed cost per cup (optional)'),'0.01']];
    box.innerHTML='<div class="u2-h">'+t('ادخل أرقامك انت (بأي عملة)','Enter your own numbers (any currency)')+'</div><div class="u2-ctl">'+
      F.map(function(f){ return '<label>'+f[1]+'<input type="number" min="0" step="'+f[2]+'" data-v="'+f[0]+'" inputmode="decimal"></label>'; }).join('')+
      '<label><span>'+t('الهامش على السعر','Margin on price')+': <b class="u4-m">50</b>%</span><input type="range" min="0" max="90" step="1" value="50" data-v="margin"></label></div><div class="u2-fb"></div>'+
      '<div class="u2-note">'+t('الصفحة مش بتعرض أي سعر أو أجر أو نسبة تكلفة من عندها. كل الأرقام لسه فاضية لحد ما تدخلها.','The page shows no price, wage or cost percentage of its own. Every field starts empty until you fill it.')+'</div>';
    function v(k){ return num(box.querySelector('[data-v='+k+']').value); }
    function upd(){
      var m=Number(box.querySelector('[data-v=margin]').value); box.querySelector('.u4-m').textContent=m;
      var need=[['bag',t('سعر الكيس','bag price')],['bagg',t('وزن الكيس','bag weight')],['dose',t('الجرعة','dose')],['cup',t('الكوب والغطاء','cup and lid')],['wage',t('الأجر','wage')],['secs',t('ثواني التحضير','seconds')],['milkp',t('سعر الحليب','milk price')],['milkml',t('كمية الحليب (اكتب 0 لو من غير حليب)','milk amount (enter 0 for none)')]];
      var miss=need.filter(function(n){ return v(n[0])===null; }).map(function(n){return n[1];});
      var fb=box.querySelector('.u2-fb');
      if(miss.length){ fb.innerHTML='<div class="u2-line bad">'+t('رقم ناقص: ','Missing: ')+esc(miss.join(' · '))+'</div>'; return; }
      if(v('bagg')===0){ fb.innerHTML='<div class="u2-line bad">'+t('وزن الكيس لازم يكون أكبر من صفر.','Bag weight must be above zero.')+'</div>'; return; }
      var dose=v('bag')/v('bagg')*v('dose'), milk=v('milkp')/1000*v('milkml'), lab=v('wage')/3600*v('secs'), cup=v('cup'), over=v('over');
      var total=dose+milk+cup+lab+(over||0);
      var price=total/(1-m/100);
      fb.innerHTML='<div class="u2-line"><b>'+t('الجرعة','Dose')+':</b> '+r2(dose)+' · <b>'+t('حليب','Milk')+':</b> '+r2(milk)+' · <b>'+t('كوب وغطاء','Cup and lid')+':</b> '+r2(cup)+' · <b>'+t('عمالة','Labour')+':</b> '+r2(lab)+(over!==null? ' · <b>'+t('هدر/ثابت','Waste/fixed')+':</b> '+r2(over):'')+'</div>'+
        '<div class="u2-line done"><b>'+t('التكلفة الكلية','Total cost')+':</b> '+r2(total)+' · <b>'+t('سعر التعادل','Break-even price')+':</b> '+r2(total)+'</div>'+
        '<div class="u2-line good"><b>'+t('السعر بالهامش ده','Price at this margin')+':</b> '+r2(price)+'</div>'+
        (over===null? '<div class="u2-line bad">'+t('النتيجة دي مش شاملة الهدر ولا نصيب الكوب من الإيجار والكهرباء.','This result does not include waste or the cup\'s share of rent and power.')+'</div>':'');
    }
    Array.prototype.forEach.call(box.querySelectorAll('input'),function(i){ i.oninput=upd; });
    upd();
  }

  /* ---------- 4.2 maintenance board ---------- */
  var MKEY='wha_u4_maint';
  function maint(box){
    var items=store(MKEY)||[];
    var sug=[[t('تنضيف رأس المجموعة','Group head clean'),'Group head clean'],[t('تغيير فلتر المياه','Water filter change'),'Water filter change'],[t('إزالة الترسبات (حسب المصنّع)','Descale (maker\'s schedule)'),'Descale'],[t('عصا البخار','Steam wand'),'Steam wand']];
    function today(){ return new Date(new Date().toISOString().slice(0,10)+'T00:00:00').getTime(); }
    function draw(){
      box.innerHTML='<div class="u2-h">'+t('لوحة الصيانة','Maintenance board')+'</div>'+
        '<div class="u2-chips">'+sug.map(function(s,i){return '<button type="button" class="u2-chip" data-s="'+i+'">'+esc(s[0])+'</button>';}).join('')+'</div>'+
        '<div class="u2-ctl"><label>'+t('اسم البند','Item name')+'<input type="text" class="u2-note-in" data-v="name"></label>'+
        '<label>'+t('كل كام يوم (من دليل الشركة)','Every how many days (from the maker)')+'<input type="number" min="1" step="1" data-v="int"></label>'+
        '<label>'+t('آخر مرة اتعمل','Last done')+'<input type="date" data-v="last"></label>'+
        '<button type="button" class="u2-chip sel" data-add>'+t('ضيف','Add')+'</button></div><div class="u2-fb"></div>'+
        '<div class="u2-note">'+t('بيتخزن على جهازك بس. الفواصل من عندك، الموقع مش بيقترح أي رقم.','Stored on your device only. The intervals are yours; the site suggests no number.')+'</div>';
      Array.prototype.forEach.call(box.querySelectorAll('[data-s]'),function(b){ b.onclick=function(){ box.querySelector('[data-v=name]').value=sug[Number(b.dataset.s)][isAr()?0:1]; }; });
      box.querySelector('[data-add]').onclick=function(){
        var n=box.querySelector('[data-v=name]').value.trim(), i=num(box.querySelector('[data-v=int]').value), l=box.querySelector('[data-v=last]').value;
        if(!n||!i||!l){ box.querySelector('.u2-fb').innerHTML='<div class="u2-line bad">'+t('الاسم والفاصل وآخر مرة كلهم لازم.','Name, interval and last-done date are all required.')+'</div>'; return; }
        items.push({n:n,i:i,l:l}); store(MKEY,items); draw();
      };
      var fb=box.querySelector('.u2-fb');
      items.forEach(function(it,idx){
        var due=new Date(it.l+'T00:00:00').getTime()+it.i*86400000;
        var days=Math.round((due-today())/86400000);
        var od=days<0;
        var row=el('<div class="u2-line u4-row '+(od?'bad u4-over':'good')+'"><b>'+esc(it.n)+'</b> — '+(od? t('متأخر '+(-days)+' يوم','overdue by '+(-days)+' d') : t('باقي '+days+' يوم','due in '+days+' d'))+' <button type="button" class="u2-chip" data-del="'+idx+'">✕</button></div>');
        row.querySelector('[data-del]').onclick=function(){ items.splice(idx,1); store(MKEY,items); draw(); };
        fb.appendChild(row);
      });
    }
    draw();
  }

  /* ---------- 4.3 bar layout ---------- */
  var ST=[['till','الكاشير','Till'],['grind','الطاحونة','Grinder'],['mach','ماكينة الإسبريسو','Espresso machine'],['milk','ثلاجة الحليب','Milk fridge'],['pass','منصة التسليم','Handoff']];
  var ROUTES={latte:['till','grind','mach','milk','mach','pass'],esp:['till','grind','mach','pass']};
  function bar(box){
    var order=['till','grind','mach','milk','pass'], sel=null, staff=1;
    function nm(k){ var s=ST.filter(function(x){return x[0]===k;})[0]; return t(s[1],s[2]); }
    function steps(r){ var n=0; for(var i=1;i<r.length;i++) n+=Math.abs(order.indexOf(r[i])-order.indexOf(r[i-1])); return n; }
    function draw(){
      box.innerHTML='<div class="u2-h">'+t('اضغط محطة وبعدين مكان تاني عشان تبدّلهم','Tap a station, then another slot to swap them')+'</div>';
      var row=el('<div class="u4-bar"></div>');
      order.forEach(function(k,i){
        var b=el('<button type="button" class="u4-slot'+(sel===i?' sel':'')+'"><small>'+(i+1)+'</small>'+esc(nm(k))+'</button>');
        b.onclick=function(){ if(sel===null){ sel=i; } else { var x=order[sel]; order[sel]=order[i]; order[i]=x; sel=null; } draw(); };
        row.appendChild(b);
      });
      box.appendChild(row);
      var sb=el('<div class="u2-chips"></div>');
      [1,2].forEach(function(n){ var b=el('<button type="button" class="u2-chip'+(staff===n?' sel':'')+'">'+n+' '+t(n===1?'باريستا':'باريستا','barista'+(n>1?'s':''))+'</button>'); b.onclick=function(){ staff=n; draw(); }; sb.appendChild(b); });
      box.appendChild(sb);
      var touch={}; ROUTES.latte.concat(ROUTES.esp).forEach(function(k){ touch[k]=(touch[k]||0)+1; });
      var top=Object.keys(touch).sort(function(a,b){return touch[b]-touch[a];})[0];
      var fb=el('<div class="u2-fb"></div>');
      fb.innerHTML='<div class="u2-line"><b>'+t('لاتيه','Latte')+':</b> '+steps(ROUTES.latte)+' '+t('خطوة محطات','station steps')+' · <b>'+t('إسبريسو','Espresso')+':</b> '+steps(ROUTES.esp)+'</div>'+
        '<div class="u2-line"><b>'+t('أكتر محطة بتتلمس في المنيو ده','Most-touched station on this menu')+':</b> '+esc(nm(top))+' ('+touch[top]+' '+t('مرة','touches')+')</div>'+
        (staff===2? '<div class="u2-line bad">'+t('تعارض: اتنين باريستا وطاحونة واحدة، الاتنين هيحتاجوها في نفس الوقت.','Collision: two baristas and one grinder, and both need it at the same time.')+'</div>'
                  : '<div class="u2-line done">'+t('باريستا واحد: مفيش تعارض على الطاحونة، لكن الطابور هيتكوّن عند المحطة الأكتر لمسًا.','One barista: no grinder collision, but the queue forms at the most-touched station.')+'</div>');
      box.appendChild(fb);
      box.appendChild(el('<div class="u2-note">'+t('الخطوات وحدات نسبية للتمرين، مش أمتار ولا ثواني. مفيش رقم إنتاج كمعيار.','Steps are relative units for the exercise, not metres or seconds. No throughput figure is offered as a standard.')+'</div>'));
    }
    draw();
  }

  /* ---------- 4.4 first-month board ---------- */
  var KKEY='wha_u4_month';
  function month(box){
    var data=store(KKEY)||{};
    var K=[['s',t('مبيعات','Sales')],['w',t('هدر','Waste')],['m',t('صيانة','Maint.')],['c',t('شكاوى','Complaints')]];
    function draw(){
      var full=0,part=0,none=0,missing=[];
      for(var d=1;d<=30;d++){ var r=data[d]||{}; var n=K.filter(function(k){return r[k[0]];}).length; if(n===4) full++; else if(n>0) part++; else none++; if(n<4) missing.push(d); }
      var h='<div class="u2-h">'+t('أول 30 يوم: اظلّل اللي سجّلته','First 30 days: tick what you recorded')+'</div><div class="u2-tablewrap u4-scroll"><table class="u2-table"><tr><th>'+t('يوم','Day')+'</th>'+K.map(function(k){return '<th>'+k[1]+'</th>';}).join('')+'</tr>';
      for(d=1;d<=30;d++){ h+='<tr><td>'+d+'</td>'+K.map(function(k){ return '<td><input type="checkbox" data-d="'+d+'" data-k="'+k[0]+'"'+((data[d]||{})[k[0]]?' checked':'')+'></td>'; }).join('')+'</tr>'; }
      h+='</table></div><div class="u2-fb"><div class="u2-line"><b>'+t('كاملة','Complete')+':</b> '+full+' · <b>'+t('ناقصة','Partial')+':</b> '+part+' · <b>'+t('فاضية','Empty')+':</b> '+none+'</div>'+
        '<div class="u2-line '+(missing.length?'bad':'good')+'">'+(missing.length? t('أيام فيها سجل ناقص: ','Days with a missing record: ')+missing.join(', ') : t('كل الأيام كاملة.','Every day is complete.'))+'</div></div>'+
        '<div class="u2-note">'+t('الصفحة بتعرض اللي دخّلته بس، ومش بتحسب متوسط ولا توقع. بيتخزن على جهازك بس.','The page shows only what you entered, with no average and no projection. Stored on your device only.')+'</div>';
      box.innerHTML=h;
      Array.prototype.forEach.call(box.querySelectorAll('input[type=checkbox]'),function(c){
        c.onchange=function(){ var d=c.dataset.d; data[d]=data[d]||{}; data[d][c.dataset.k]=c.checked; store(KKEY,data); var sc=box.querySelector('.u4-scroll').scrollTop; draw(); box.querySelector('.u4-scroll').scrollTop=sc; };
      });
    }
    draw();
  }

  var BUILD={tree:tree,origin:origin,process:process,profile:profile,preshift:preshift,cost:cost,maint:maint,bar:bar,month:month};
  function mount(root){
    var nodes=(root||document).querySelectorAll('.u2-lab[data-widget]');
    Array.prototype.forEach.call(nodes,function(n){
      if(n.dataset.mounted==='1') return;
      var f=BUILD[n.dataset.widget]; if(!f) return;
      n.dataset.mounted='1';
      try{ f(n); }catch(e){ n.textContent=''; }
    });
  }
  function boot(){
    mount(document);
    var mo=new MutationObserver(function(){ mount(document); });
    mo.observe(document.getElementById('root')||document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
