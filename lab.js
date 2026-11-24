/* ===== Practice Lab (hands-on tools) =====
   Self-contained. Uses globals from academy-script.js: __(), lang.
   Numbers match data/academic-claims.json (verified) except milk temp,
   which the registry marks as "taught practice" (CLM-MILK-TEMP). */
var LAB_KEY = 'wha_lab_v1';
function labLoad(){ try { return JSON.parse(localStorage.getItem(LAB_KEY) || '{}'); } catch(e){ return {}; } }
function labSave(o){ try { localStorage.setItem(LAB_KEY, JSON.stringify(o)); } catch(e){} }
function labT(ar, en){ return __({ar:ar, en:en}); }

var LAB_METHODS = {
  espresso: {ar:'إسبريسو', en:'Espresso', ratio:2,  dose:18, note:{ar:'النسبة المعتادة 1:2 (مثلاً 18 جم بن → 36 جم مشروب) خلال 25–30 ثانية.', en:'Typical 1:2 (e.g. 18 g in → 36 g out) in 25–30 seconds.'}},
  v60:      {ar:'V60 / فلتر', en:'V60 / Filter', ratio:16, dose:15, note:{ar:'نقطة بداية 1:16 تقريباً. SCA Golden Cup: حوالي 55 جم/لتر ±10%.', en:'Starting point about 1:16. SCA Golden Cup: about 55 g/L ±10%.'}},
  press:    {ar:'فرنش برس', en:'French press', ratio:15, dose:30, note:{ar:'غمر كامل، ابدأ من 1:15 وعدّل حسب الذوق.', en:'Full immersion; start at 1:15 and adjust to taste.'}},
  cold:     {ar:'كولد برو (مركز)', en:'Cold brew (concentrate)', ratio:8, dose:100, note:{ar:'مركّز 1:8 يُخفّف عند التقديم. نقطة بداية فقط.', en:'1:8 concentrate, diluted when served. A starting point only.'}}
};

var LAB_FIX = [
  {sym:{ar:'حامض / حاد / مالح', en:'Sour / sharp / salty'}, why:{ar:'استخلاص ناقص (Under-extracted)', en:'Under-extracted'}, fix:{ar:['اطحن أنعم','زِد وقت الاستخلاص','ارفع حرارة الماء قليلاً (داخل 90.5–96°م)','قلّل سرعة الصب'], en:['Grind finer','Increase contact time','Raise water temperature slightly (within 90.5–96 °C)','Pour more slowly']}},
  {sym:{ar:'مرّ / جاف / قابض', en:'Bitter / dry / astringent'}, why:{ar:'استخلاص زائد (Over-extracted)', en:'Over-extracted'}, fix:{ar:['اطحن أخشن','قلّل وقت الاستخلاص','خفّض الحرارة قليلاً','تأكد من نظافة الجرايندر والماكينة'], en:['Grind coarser','Shorten contact time','Lower the temperature slightly','Check the grinder and machine are clean']}},
  {sym:{ar:'ضعيف / مائي', en:'Weak / watery'}, why:{ar:'تركيز منخفض', en:'Low strength'}, fix:{ar:['زِد جرعة البن أو قلّل الماء','جرّب نسبة أضيق (مثلاً 1:15 بدل 1:17)','اطحن أنعم قليلاً'], en:['Increase the dose or reduce water','Try a tighter ratio (e.g. 1:15 instead of 1:17)','Grind slightly finer']}},
  {sym:{ar:'الإسبريسو ينزل بسرعة (أقل من 20 ث)', en:'Espresso runs fast (under 20 s)'}, why:{ar:'طحنة خشنة أو جرعة قليلة أو ضغط تعبئة ضعيف', en:'Grind too coarse, dose too low or weak tamp'}, fix:{ar:['اطحن أنعم بخطوة واحدة','تأكد من الجرعة بالميزان','عبّئ بالتساوي'], en:['Grind one step finer','Weigh the dose','Distribute and tamp evenly']}},
  {sym:{ar:'الإسبريسو بطيء أو يقطر (أكثر من 35 ث)', en:'Espresso runs slow (over 35 s)'}, why:{ar:'طحنة ناعمة جداً أو جرعة زائدة', en:'Grind too fine or dose too high'}, fix:{ar:['اطحن أخشن بخطوة واحدة','قلّل الجرعة جراماً','غيّر شيئاً واحداً في كل تجربة'], en:['Grind one step coarser','Drop the dose by 1 g','Change only one variable per shot']}}
];

var LAB_PLAN = [
  {w:{ar:'الأسبوع 1', en:'Week 1'}, t:{ar:'الأساسيات والنظافة', en:'Basics and hygiene'}, items:{ar:['تعرّف على أجزاء الماكينة والجرايندر','نظّف البورتافلتر والجروب هيد','ذُق قهوة واحدة بدون سكر وسجّل ملاحظتك'], en:['Learn the machine and grinder parts','Clean the portafilter and group head','Taste one coffee with no sugar and write notes']}},
  {w:{ar:'الأسبوع 2', en:'Week 2'}, t:{ar:'الوزن والنسبة', en:'Weight and ratio'}, items:{ar:['حضّر 5 فناجين فلتر بنسبة 1:16 بالميزان','سجّل الوقت لكل تحضير','قارن بين نسبتين مختلفتين'], en:['Brew 5 filter cups at 1:16 using a scale','Time each brew','Compare two different ratios']}},
  {w:{ar:'الأسبوع 3', en:'Week 3'}, t:{ar:'الإسبريسو: ضبط الطحنة (Dial-in)', en:'Espresso: dialing in'}, items:{ar:['اضبط 18 جم → 36 جم في 25–30 ث','غيّر الطحن فقط وسجّل النتيجة','اشرح الفرق بين الحامض والمرّ بصوتك'], en:['Dial 18 g → 36 g in 25–30 s','Change only the grind and log the result','Explain sour vs bitter out loud']}},
  {w:{ar:'الأسبوع 4', en:'Week 4'}, t:{ar:'الحليب', en:'Milk'}, items:{ar:['بخّ الحليب لحرارة تقارب 55–65°م','اصنع 10 محاولات وجرّب القوام','حضّر لاتيه وكابتشينو'], en:['Steam milk to about 55–65 °C','Do 10 attempts and judge the texture','Make a latte and a cappuccino']}},
  {w:{ar:'الأسبوع 5', en:'Week 5'}, t:{ar:'التذوق الحسي', en:'Sensory tasting'}, items:{ar:['اعمل كابينج لقهوتين','قيّم الحموضة والجسم والحلاوة','تدرّب على وصف النكهات'], en:['Cup two coffees side by side','Score acidity, body and sweetness','Practice describing flavors']}},
  {w:{ar:'الأسبوع 6', en:'Week 6'}, t:{ar:'السرعة والاتساق', en:'Speed and consistency'}, items:{ar:['حضّر 3 مشروبات متتالية بنفس الجودة','حافظ على نظافة المحطة أثناء الشغل','اطلب رأي شخص تثق في ذوقه'], en:['Make 3 drinks in a row at the same quality','Keep the station clean while working','Get feedback from someone with a good palate']}}
];

function labCalc(){
  var m = LAB_METHODS[(document.getElementById('lab-method')||{}).value] || LAB_METHODS.espresso;
  var dose = parseFloat((document.getElementById('lab-dose')||{}).value);
  var out = document.getElementById('lab-calc-out');
  if(!out) return;
  if(!(dose > 0) || dose > 2000){ out.textContent = labT('اكتب وزن البن بالجرام','Enter coffee weight in grams'); return; }
  var water = Math.round(dose * m.ratio * 10) / 10;
  out.textContent = labT('الماء/المشروب: ','Water/yield: ') + water + ' g  ·  ' + labT('النسبة ','ratio ') + '1:' + m.ratio;
}
function labMethodChange(){
  var m = LAB_METHODS[document.getElementById('lab-method').value];
  document.getElementById('lab-dose').value = m.dose;
  document.getElementById('lab-note').textContent = __(m.note);
  labCalc();
}

var labTimerId = null, labTimerStart = 0, labTimerElapsed = 0;
function labFmt(ms){ var s = ms/1000; return Math.floor(s/60) + ':' + ('0' + (s%60).toFixed(1)).slice(-4); }
function labTick(){
  var el = document.getElementById('lab-timer');
  if(!el){ labTimerStop(); return; }
  var ms = labTimerElapsed + (Date.now() - labTimerStart);
  el.textContent = labFmt(ms);
  var s = ms/1000;
  el.className = 'lab-timer' + (s >= 25 && s <= 30 ? ' lab-ok' : '');
}
function labTimerStop(){ if(labTimerId){ clearInterval(labTimerId); labTimerId = null; } }
function labTimerToggle(){
  if(labTimerId){ labTimerElapsed += Date.now() - labTimerStart; labTimerStop(); }
  else { labTimerStart = Date.now(); labTimerId = setInterval(labTick, 100); }
  var b = document.getElementById('lab-timer-btn');
  if(b) b.textContent = labTimerId ? labT('إيقاف','Stop') : labT('ابدأ','Start');
}
function labTimerReset(){
  labTimerStop(); labTimerElapsed = 0;
  var el = document.getElementById('lab-timer'); if(el){ el.textContent = '0:00.0'; el.className = 'lab-timer'; }
  var b = document.getElementById('lab-timer-btn'); if(b) b.textContent = labT('ابدأ','Start');
}

function labToggle(w, i){
  var d = labLoad(); d.done = d.done || {};
  var k = w + '-' + i; d.done[k] = !d.done[k]; labSave(d);
  var p = document.getElementById('lab-prog'); if(p) p.textContent = labProgress();
}
function labProgress(){
  var d = labLoad(), n = 0, t = 0;
  LAB_PLAN.forEach(function(w, wi){ w.items.en.forEach(function(_, i){ t++; if(d.done && d.done[wi+'-'+i]) n++; }); });
  return n + ' / ' + t;
}
function labSaveLog(){
  var ta = document.getElementById('lab-log'); if(!ta) return;
  var d = labLoad(); d.log = ta.value.slice(0, 5000); labSave(d);
}

function sLab(){
  var d = labLoad();
  var h = '<h2 class="sec-title">' + labT('🧪 المختبر العملي','🧪 Practice Lab') + '</h2>';
  h += '<p class="sec-sub">' + labT('أدوات تساعدك تتدرب فعلياً: حاسبة، مؤقت، حل المشاكل، وخطة 6 أسابيع.','Tools to practice for real: calculator, timer, troubleshooting and a 6-week plan.') + '</p>';
  h += '<div class="lab-grid">';
  // calculator
  h += '<div class="lab-card"><h3>⚖️ ' + labT('حاسبة النسبة','Ratio calculator') + '</h3><label>' + labT('الطريقة','Method') + '<select id="lab-method" onchange="labMethodChange()">';
  Object.keys(LAB_METHODS).forEach(function(k){ h += '<option value="' + k + '">' + labT(LAB_METHODS[k].ar, LAB_METHODS[k].en) + '</option>'; });
  h += '</select></label><label>' + labT('وزن البن (جم)','Coffee (g)') + '<input id="lab-dose" type="number" min="1" max="2000" step="0.5" value="18" oninput="labCalc()"></label>';
  h += '<div class="lab-out" id="lab-calc-out" aria-live="polite"></div><p class="lab-note" id="lab-note"></p></div>';
  // timer
  h += '<div class="lab-card"><h3>⏱️ ' + labT('مؤقت الاستخلاص','Shot timer') + '</h3><div class="lab-timer" id="lab-timer" aria-live="off">0:00.0</div>';
  h += '<div class="lab-row"><button class="btn" id="lab-timer-btn" onclick="labTimerToggle()">' + labT('ابدأ','Start') + '</button><button class="btn btn-sec" onclick="labTimerReset()">' + labT('تصفير','Reset') + '</button></div>';
  h += '<p class="lab-note">' + labT('يتحول للأخضر بين 25 و30 ثانية (نطاق الإسبريسو المعتاد).','Turns green between 25 and 30 s (typical espresso range).') + '</p></div>';
  h += '</div>';
  // troubleshooting
  h += '<h3 class="lab-h">' + labT('🔧 حل مشاكل الطعم','🔧 Taste troubleshooting') + '</h3><div class="lab-fix">';
  LAB_FIX.forEach(function(f){
    h += '<details class="lab-card"><summary><strong>' + __(f.sym) + '</strong></summary><p>' + labT('السبب المحتمل: ','Likely cause: ') + __(f.why) + '</p><ul>';
    __(f.fix).forEach(function(x){ h += '<li>' + x + '</li>'; });
    h += '</ul></details>';
  });
  h += '<p class="lab-note">' + labT('قاعدة ذهبية: غيّر متغيراً واحداً في كل مرة وسجّل النتيجة.','Golden rule: change one variable at a time and write the result down.') + '</p></div>';
  // plan
  h += '<h3 class="lab-h">' + labT('📅 خطة التدريب 6 أسابيع','📅 6-week practice plan') + ' <span class="lab-prog" id="lab-prog">' + labProgress() + '</span></h3><div class="lab-plan">';
  LAB_PLAN.forEach(function(w, wi){
    h += '<div class="lab-card"><h4>' + __(w.w) + ' — ' + __(w.t) + '</h4>';
    __(w.items).forEach(function(it, i){
      var chk = d.done && d.done[wi + '-' + i] ? ' checked' : '';
      h += '<label class="lab-chk"><input type="checkbox"' + chk + ' onchange="labToggle(' + wi + ',' + i + ')"> ' + it + '</label>';
    });
    h += '</div>';
  });
  h += '</div>';
  // log
  h += '<h3 class="lab-h">' + labT('📓 دفتر التذوق','📓 Tasting log') + '</h3><textarea id="lab-log" class="lab-log" rows="5" maxlength="5000" placeholder="' + labT('التاريخ، البن، الطحنة، الجرعة، الوقت، الطعم…','Date, bean, grind, dose, time, taste…') + '" onchange="labSaveLog()">' + (d.log || '').replace(/&/g,'&amp;').replace(/</g,'&lt;') + '</textarea>';
  h += '<p class="lab-note">' + labT('يُحفظ على جهازك فقط.','Saved on this device only.') + '</p>';
  return h;
}
function labInit(){ if(document.getElementById('lab-method')) labMethodChange(); }
