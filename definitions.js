/* Lucca Academy — Definitions (bilingual glossary). One source per term. */
const DEF_TERMS = [
  {g:"measure", ar:"الجرعة", en:"Dose",
   def:{ar:"وزن البن المطحون الجاف في السلّة، بالجرام، ومتقاس قبل الكبس.", en:"The mass of dry ground coffee in the basket, in grams, weighed before tamping."},
   more:{ar:"الجرعة أول رقم في أي وصفة إسبريسو. الإسبريسو الإيطالي المعتمد: \u2066٧ ± ٠٫٥\u2069 جم لكوب \u2066٢٥ ± ٢٫٥\u2069 مل في \u2066٢٥ ± ٢٫٥\u2069 ثانية عند \u2066٩ ± ١\u2069 بار.", en:"Dose is the first number of any espresso recipe. Certified Italian Espresso: 7 ± 0.5 g for a 25 ± 2.5 ml cup in 25 ± 2.5 s at 9 ± 1 bar."},
   conf:{ar:"مع وزن المشروب. الجرعة داخلة، والمشروب خارج.", en:"Beverage mass. Dose goes in, beverage comes out."},
   hook:{ar:"«لو الجرعة مش متوزنة، كل رقم بعدها كذبة» — وزن، توزيع، وبعدها اتكلم.", en:"\"If the dose is not weighed, every number after it is a lie\" — weigh, distribute, then talk."},
   src:["Coffearium — Espresso recipes and ratios","https://coffearium.org/entries/espresso-recipes-and-ratios/"]},
  {g:"measure", ar:"وزن المشروب (الناتج)", en:"Beverage mass (yield)",
   def:{ar:"وزن الإسبريسو في الكوب بالجرام. في المحلات بيتسمى «الناتج» أو yield.", en:"The weight of espresso in the cup, in grams. Cafés call it the yield."},
   more:{ar:"٢٠ جم جرعة تطلع ٤٠ جم مشروب = نسبة ١:٢. في دراسة ٢٠٢٣، وزن المشروب غيّر الكوب أكتر بكتير من معدّل التدفّق أو الطحنة أو الحرارة.", en:"A 20 g dose giving 40 g of espresso is 1:2. In a 2023 study, beverage mass changed the cup far more than flow rate, grind or temperature did."},
   conf:{ar:"مع نسبة الاستخلاص. «الناتج» وزن في الكوب، ونسبة الاستخلاص نسبة من الجرعة دابت.", en:"Extraction yield. \"Yield\" here is a weight in the cup; extraction yield is the share of the dose that dissolved."},
   hook:{ar:"«الناتج مش نسبة استخلاص» — الفرق اللي بيوقف جدل البارستا.", en:"\"Yield is not extraction yield\" — the distinction that ends most barista arguments."},
   src:["Coffearium — Espresso recipes and ratios","https://coffearium.org/entries/espresso-recipes-and-ratios/"]},
  {g:"measure", ar:"نسبة المشروب", en:"Beverage ratio",
   def:{ar:"وزن المشروب ÷ الجرعة، وبتتكتب من الجرعة للمشروب: ١:٢.", en:"Beverage mass divided by dose, written dose-to-beverage: 1:2."},
   more:{ar:"في دراسة ٢٠٢٣: ريستريتو وإسبريسو ولونجو ≈ ١:١ و١:٢ و١:٣ من الجرعة للمشروب.", en:"In a 2023 study: ristretto, espresso and lungo were about 1:1, 1:2 and 1:3, dose to beverage."},
   conf:{ar:"مع نسبة التحضير، اللي بتقيس الميّة مش المشروب.", en:"Brew ratio, which measures water, not the cup."},
   hook:{ar:"«١:٢ معناه إيه بالظبط؟» — الرقم اللي لازم يتقال قبل أي كلام عن الطعم.", en:"\"What does 1:2 actually mean?\" — the number to fix before anyone talks about taste."},
   src:["Coffearium — Espresso recipes and ratios","https://coffearium.org/entries/espresso-recipes-and-ratios/"]},
  {g:"measure", ar:"نسبة التحضير", en:"Brew ratio",
   def:{ar:"وزن الميّة ÷ وزن البن. SCA بيختبر ماكينات البيت على ٥٥ جم بن لكل كيلو ميّة.", en:"Water mass divided by coffee mass. The SCA tests home brewers at 55 g of coffee per kilogram of water."},
   more:{ar:"«1:16» لوحدها غامضة: ممكن بن لميّة، أو بن لمشروب. لازم تحدد أي واحد بتقصد.", en:"\"1:16\" alone is ambiguous: coffee to water, or coffee to beverage. Say which one you mean."},
   conf:null,
   hook:{ar:"«نسبة واحدة مش كفاية» — ليه لازم تقول ميّة ولا مشروب.", en:"\"One ratio is not enough\" — why you must say water or beverage."},
   src:["Coffearium — Brew ratio and strength","https://coffearium.org/entries/brew-ratio-and-strength/"]},
  {g:"measure", ar:"المواد الصلبة الذائبة الكلية (TDS)", en:"Total dissolved solids (TDS)",
   def:{ar:"نسبة وزن المشروب اللي قهوة ذائبة. ١٠٠ جم مشروب عند ١٠٪ TDS فيهم ١٠ جم قهوة ذايبة.", en:"The share of the beverage mass that is dissolved coffee. 100 g of brew at 10% TDS holds 10 g of dissolved coffee."},
   more:{ar:"فلتر نموذجي ١٫٣٠٪، وإسبريسو ٩–١٠٪. القياس بريفراكتوميتر، والمعامل بتفلتر العيّنة عند ٠٫٤٥ ميكرون قبل القياس.", en:"Typical filter brew 1.30%; espresso 9-10%. Measured with a coffee refractometer; labs filter the sample through 0.45 µm first."},
   conf:{ar:"مع نسبة الاستخلاص: TDS قوة الكوب، ونسبة الاستخلاص قد إيه من البن داب.", en:"Extraction yield: TDS is strength, extraction yield is how much of the coffee dissolved."},
   hook:{ar:"«قوي مش معناها مستخلص» — الفرق بين القوة والاستخلاص في ٣٠ ثانية.", en:"\"Strong is not the same as extracted\" — strength versus extraction in 30 seconds."},
   src:["Coffearium — Extraction yield and TDS","https://coffearium.org/entries/extraction-yield-and-tds/"]},
  {g:"extract", ar:"الاستخلاص", en:"Extraction",
   def:{ar:"نقل المادة من البن للميّة.", en:"The transfer of material from ground coffee into water."},
   more:{ar:"مش كل حاجة بتدوب: في نموذج ٢٠٢١ حوالي ٣٠٪ بس من وزن البن المحمّص قابل للذوبان. والمركبات بتخرج بمعدلات مختلفة: الحلو والحامض بدرّي، والمرّي والقابض بيفضل يخرج لآخر الشوت.", en:"Not all of it dissolves: a 2021 model puts the soluble share at about 30% of roasted coffee. Compounds also leave at different rates, the sweet and acidic early, the bitter and astringent throughout."},
   conf:{ar:"مع نسبة الاستخلاص. الاستخلاص العملية، والنسبة رقمها.", en:"Extraction yield. Extraction is the process; yield is its number."},
   hook:{ar:"«تلت البن بس بيدوب» — ليه كيس القهوة مش بيختفي في الكوب.", en:"\"Only a third of the coffee dissolves\" — why the bag never empties into the cup."},
   src:["Coffearium — What extraction is","https://coffearium.org/entries/what-extraction-is/"]},
  {g:"measure", ar:"نسبة الاستخلاص", en:"Extraction yield",
   def:{ar:"نسبة اللي داب من الجرعة. EY = TDS × وزن المشروب ÷ الجرعة.", en:"The share of the dose that dissolved. EY = TDS × beverage mass ÷ dose."},
   more:{ar:"إسبريسو نموذجي ~٢٠٪. وفي الفلتر، معيار SCA القديم ١٨–٢٢٪ عند TDS ١٫١٥–١٫٣٥٪.", en:"A typical espresso dissolves about 20%. For filter, the classic SCA standard is 18-22% at 1.15-1.35% TDS."},
   conf:{ar:"مع وزن المشروب. الاتنين بيتقال عليهم «ناتج» في المحلات، وده مصدر اللبس.", en:"Beverage mass. Both get called \"yield\" in cafés, which is where the confusion starts."},
   hook:{ar:"«معادلة واحدة تحسب استخلاصك» — TDS × مشروب ÷ جرعة، بمثال محلّي.", en:"\"One equation for your extraction\" — TDS × beverage ÷ dose, worked on a real shot."},
   src:["Coffearium — Extraction yield and TDS","https://coffearium.org/entries/extraction-yield-and-tds/"]},
  {g:"puck", ar:"القرص", en:"Puck",
   def:{ar:"طبقة البن المكبوسة في السلّة، وهي المقاومة الأساسية في النظام: نفاذيتها بتحدد الضغط والتدفّق.", en:"The compact bed of ground coffee in the basket. It is the main resistance in the system: its permeability sets the pressure and the flow."},
   more:{ar:"زيادة كثافة الحشو من ٣٦٠ لـ٤٨٠ كجم/م³ قلّلت نفاذية القرص ٣–٤ مرات في دراسة.", en:"In one study, packing more coffee into the same chamber (360 to 480 kg/m³) cut bed permeability about three- to fourfold."},
   conf:null,
   hook:{ar:"«القرص هو الماكينة الحقيقية» — كل حاجة بعد الطحنة بتبدأ من هنا.", en:"\"The puck is the real machine\" — everything after the grinder starts here."},
   src:["Coffearium — Puck preparation","https://coffearium.org/entries/puck-preparation/"]},
  {g:"puck", ar:"النفاذية", en:"Permeability",
   def:{ar:"سهولة مرور الميّة في القرص.", en:"How easily water passes through the puck."},
   more:{ar:"الطحنة هي المقبض الأساسي فيها. نفاذية أقل = ضغط أعلى وتدفّق أقل وشوت أطول.", en:"Grind is the main lever on it. Lower permeability means higher pressure, lower flow and a longer shot."},
   conf:{ar:"مع الضغط. الضغط نتيجة، والنفاذية هي اللي بتحدده.", en:"Pressure. Pressure is the result; permeability is what sets it."},
   hook:{ar:"«الضغط مش بتظبطه، بتظبط النفاذية» — سبب إن الشوت بيتغير لوحده.", en:"\"You do not set pressure, you set permeability\" — why shots drift on their own."},
   src:["Coffearium — Puck preparation","https://coffearium.org/entries/puck-preparation/"]},
  {g:"puck", ar:"القنوات", en:"Channeling",
   def:{ar:"التدفّق يتركّز في مسار أو كام مسار بدل ما يعدّي في القرص كله.", en:"Flow focused in one or a few paths instead of through the whole bed."},
   more:{ar:"بينزّل نسبة الاستخلاص والتكرارية: جزء من القرص بيتفرط استخلاصه وجزء بيفضل ناشف.", en:"It lowers extraction yield and reproducibility: part of the bed over-extracts while part stays dry."},
   conf:{ar:"مع التسريب من الجناب. التسريب عرض، والقناة سبب.", en:"Edge leaks. The leak is the symptom; the channel is the cause."},
   hook:{ar:"«الشوت بيقطّر من الجناب ليه؟» — القناة اللي مش بتشوفها.", en:"\"Why does the shot run down the side?\" — the channel you cannot see."},
   src:["Coffearium — Puck preparation","https://coffearium.org/entries/puck-preparation/"]},
  {g:"puck", ar:"الكبس", en:"Tamping",
   def:{ar:"ضغط البن في السلّة بعد التوزيع.", en:"Compressing the coffee in the basket after distribution."},
   more:{ar:"في دراسة ٢٠١٧، ضغط الكبس مالوش تأثير ملحوظ على استخلاص الكافيين والتريجونيلين؛ الطحنة هي اللي أثرت.", en:"In a 2017 espresso study, tamping pressure had no detectable effect on the extraction of caffeine and trigonelline; grind size did."},
   conf:{ar:"مع التوزيع. الكبس بيسوّي السطح، والتوزيع بيسوّي الكثافة.", en:"Distribution. Tamping levels the surface; distribution evens the density."},
   hook:{ar:"«بتكبس جامد ليه؟» — اللي الكبس بيعمله واللي مش بيعمله.", en:"\"Why are you tamping so hard?\" — what tamping does and does not do."},
   src:["Coffearium — Puck preparation","https://coffearium.org/entries/puck-preparation/"]},
  {g:"puck", ar:"الفاينز", en:"Fines",
   def:{ar:"حبيبات أقل من ١٠٠ ميكرون، أجزاء من جدر الخلايا، وذروتها ٢٥–٥٠ ميكرون.", en:"Particles below 100 µm: cell fragments, peaking around 25-50 µm."},
   more:{ar:"زيادة نسبة الفاينز بتقلل نفاذية القرص، فالتدفّق يقل والشوت يطول، وأثرها على كفاءة الاستخلاص طفيف.", en:"A larger share of fines lowers bed permeability, slowing flow and lengthening the shot; its effect on extraction efficiency appears marginal."},
   conf:{ar:"مع الطحنة الناعمة. الفاينز موجودة في كل طحنة، والنعومة إعداد.", en:"A finer setting. Fines exist at every setting; the setting is a choice."},
   hook:{ar:"«الفاينز مش عيب، هي جزء من الطحنة» — ليه الشوت بيطول من غير ما تستخلص أكتر.", en:"\"Fines are not a defect, they are part of the grind\" — why a longer shot is not a stronger one."},
   src:["Coffearium — Particle size and fines","https://coffearium.org/entries/particle-size-and-fines/"]},
  {g:"puck", ar:"توزيع أحجام الحبيبات (PSD)", en:"Particle size distribution (PSD)",
   def:{ar:"الطحن مش حجم واحد: توزيع بقمتين، قمة فاينز وقمة عند الحجم المتوسط.", en:"A grind is not one size: a distribution with two peaks, one of fines and one near the average particle size."},
   more:{ar:"تغيير الطحنة بيحرّك القمة الكبيرة، وقمة الفاينز بتفضل مكانها. القياس بالنخل أو الحيود بالليزر أو تحليل الصور.", en:"A coarser setting moves the main peak while the fines peak stays put. Measured by sieving, laser diffraction or image analysis."},
   conf:null,
   hook:{ar:"«طحنة واحدة، أحجام كتير» — ليه نفس الإعداد بيدّي شوتين مختلفين.", en:"\"One setting, many sizes\" — why the same setting gives two different shots."},
   src:["Coffearium — Particle size and fines","https://coffearium.org/entries/particle-size-and-fines/"]},
  {g:"brew", ar:"الترطيب الأولي", en:"Pre-infusion",
   def:{ar:"أول مرة الميّة تقابل البن، قبل الضغط الكامل.", en:"The first time water meets the coffee, before full pressure."},
   more:{ar:"الترطيب مش تسخين: القرص فيه بن وميّة وهوا لسه بيخرج، والجبهة الرطبة بتنزل لتحت. في دراسة ٢٠٢٦ الميّة خدت ٥–١٠ ثواني تنقع وتنفخ القرص الناشف بعد ما المضخة تبدأ.", en:"Pre-infusion is not pre-heating: the bed holds coffee, water and air still leaving, and the wetting front moves down. In a 2026 study water took about 5-10 s to soak and swell the dry bed after the pump started."},
   conf:{ar:"مع التسخين. التسخين حرارة، والترطيب ميّة بتشرب قرص ناشف.", en:"Pre-heating. That is temperature; this is a dry bed taking on water."},
   hook:{ar:"«الترطيب مش تسخين» — أول ١٠ ثواني اللي بتحدد الشوت كله.", en:"\"Pre-infusion is not pre-heating\" — the first ten seconds that decide the shot."},
   src:["درس الإسبريسو في الأكاديمية — Physics of Fluids 37(1) 2025 · Gagné 2021","https://anamasry300-ai.github.io/-White-Hands-Academy/espresso-why.html"]},
  {g:"brew", ar:"أول قطرة", en:"First drop",
   def:{ar:"أول ميّة توصل تحت القرص، وأول رقم حقيقي في الشوت.", en:"The first water to reach the bottom of the puck, and the first real number in the shot."},
   more:{ar:"في إعداد جاني: أول قطرة عند ١١–١٢ ثانية، والتشبّع الكامل ~١٧ ثانية. وفي دراسة ٢٠٢٦، أول القطرات كانت ~٢٥٪ TDS، وبعد ~٢٠ ثانية التركيز بينزل بسرعة.", en:"In Gagné's setup the first drops fall at 11-12 s and the bed is fully saturated near 17 s. In a 2026 study the first drops held about 25% TDS, and after about 20 s the concentration fell fast."},
   conf:{ar:"مع زمن الشوت. أول قطرة بداية القياس، وزمن الشوت نهايته.", en:"Shot time. The first drop opens the measurement; shot time closes it."},
   hook:{ar:"«أول قطرة عند كام؟» — الرقم اللي بيقولك الطحنة ماشية صح ولا لأ.", en:"\"When did the first drop land?\" — the number that tells you if the grind is right."},
   src:["Coffearium — Reading a shot","https://coffearium.org/entries/reading-a-shot/"]},
  {g:"brew", ar:"الضغط", en:"Pressure",
   def:{ar:"الضغط اللي المضخة بتدفع بيه الميّة في القرص.", en:"The pressure the pump pushes water into the puck with."},
   more:{ar:"الإسبريسو الإيطالي المعتمد \u2066٩ ± ١\u2069 بار. التدفّق مش بيكبر مع الضغط بنفس النسبة، لأن القرص بيتضغط ومسامه بتضيق وانت شغّال.", en:"Certified Italian Espresso runs at 9 ± 1 bar. Flow does not scale with pressure in step, because the bed compresses and its pores narrow while you pull."},
   conf:{ar:"مع المقاومة. الضغط اللي بتقراه عدّاد الماكينة نتيجة لمقاومة القرص.", en:"Resistance. The gauge reads a result of the puck, not a setting you own."},
   hook:{ar:"«٩ بار مش سحر» — ليه الزيادة لـ١١ بار مش بتدّي شوت أقوى.", en:"\"9 bar is not magic\" — why 11 bar does not give a stronger shot."},
   src:["درس الإسبريسو في الأكاديمية — Physics of Fluids 37(1) 2025 · Gagné 2021","https://anamasry300-ai.github.io/-White-Hands-Academy/espresso-why.html"]},
  {g:"brew", ar:"الانتفاخ (البلوم)", en:"Bloom",
   def:{ar:"خروج ثاني أكسيد الكربون بسرعة لما الميّة السخنة تقابل البن.", en:"The fast release of carbon dioxide when hot water meets the grounds."},
   more:{ar:"البن الطازج شايل ١–٢٪ من وزنه غاز، ولحد ٧٥٪ منه بيخرج وقت الطحن وبعده. والحبيبات بتنتفخ في الميّة حوالي ١٥٪، والانتفاخ بيكمل خلال ٤ دقايق.", en:"Freshly roasted beans hold 1-2% of their weight as trapped gas, and up to 75% of it escapes during and just after grinding. Particles swell by about 15% in water, and the swelling completes within 4 minutes."},
   conf:null,
   hook:{ar:"«البلوم مش عرض، هو غاز» — ليه القهوة الطازجة بتتصرف غير القديمة.", en:"\"The bloom is not a show, it is gas\" — why fresh coffee behaves differently."},
   src:["Coffearium — CO2 and the bloom","https://coffearium.org/entries/co2-and-the-bloom/"]},
  {g:"cup", ar:"الكريما", en:"Crema",
   def:{ar:"الرغوة اللي بتتكوّن فوق الشوت، ومصدرها ثاني أكسيد الكربون في البن.", en:"The foam that forms on top of the shot, made from the carbon dioxide in the coffee."},
   more:{ar:"في مراجعة ٢٠١١، الحكم على الشوت بلون الكريما مبني على التجربة والخطأ، مش على قياس موضوعي متكرر.", en:"A 2011 review found that judging a shot by crema colour rests on trial and error, not on objective, reproducible measurement."},
   conf:null,
   hook:{ar:"«لون الكريما مش مقياس» — إيه اللي بيتقاس فعلاً في الشوت.", en:"\"Crema colour is not a measurement\" — what actually gets measured in a shot."},
   src:["Coffearium — Reading a shot","https://coffearium.org/entries/reading-a-shot/"]},
  {g:"cup", ar:"ريستريتو وإسبريسو ولونجو", en:"Ristretto, espresso, lungo",
   def:{ar:"تلات نسب مشروب من نفس الجرعة: أقصر، ومتوسط، وأطول.", en:"Three beverage ratios from the same dose: shorter, standard, longer."},
   more:{ar:"في دراسة ٢٠٢٣ بجرعة ٢٠ جم: ≈ ١:١ و١:٢ و١:٣ من الجرعة للمشروب. ونفس الدراسة: وزن المشروب غيّر الكوب أكتر من التدفّق والطحنة والحرارة.", en:"In a 2023 study with a 20 g dose: about 1:1, 1:2 and 1:3, dose to beverage. The same study found beverage mass changed the cup more than flow rate, grind or temperature."},
   conf:null,
   hook:{ar:"«الاسم مش وصفة» — ريستريتو وإسبريسو ولونجو بالأرقام.", en:"\"The name is not the recipe\" — ristretto, espresso and lungo in numbers."},
   src:["Coffearium — Espresso recipes and ratios","https://coffearium.org/entries/espresso-recipes-and-ratios/"]},
];

const DEF_GROUPS = [{"id": "measure", "ar": "القياس", "en": "Measurement"}, {"id": "extract", "ar": "الاستخلاص", "en": "Extraction"}, {"id": "puck", "ar": "القرص والطحن", "en": "Puck and grind"}, {"id": "brew", "ar": "التحضير", "en": "Brewing"}, {"id": "cup", "ar": "الكوب", "en": "The cup"}];


window.sDefinitions = function(){
  let n = 0;
  let html = '<section class="def-hero">'+
    '<h1>'+__({ar:'تعريفات',en:'Definitions'})+'</h1>'+
    '<p class="def-sub">'+__({ar:'كل مصطلح بتعريفه الدقيق، بمصدر، وبالفرق بينه وبين اللي بيتلخبط معه. وكل تعريف جاهز يتحوّل سكريبت فيديو ٣٠ ثانية.',en:'Every term with its precise definition, a source, and the difference from the term it gets confused with. Each one is ready to become a 30-second video script.'})+'</p>'+
    '<p class="def-count">'+__({ar:'عدد المصطلحات في الصفحة',en:'Terms on this page'})+': '+(lang==='ar'?String(DEF_TERMS.length).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]}):DEF_TERMS.length)+'</p>'+
    '</section>';

  DEF_GROUPS.forEach(function(g){
    const items = DEF_TERMS.filter(function(t){ return t.g === g.id; });
    if(!items.length) return;
    html += '<h2 class="def-group">'+__(g)+'</h2><div class="def-list">';
    items.forEach(function(t){
      n++;
      html += '<article class="def-card">'+
        '<div class="def-top"><span class="def-num">'+(n<10?'0'+n:''+n)+'</span><h3 class="def-term">'+__(t)+'</h3></div>'+
        '<p class="def-line">'+__(t.def)+'</p>'+
        '<p class="def-more">'+__(t.more)+'</p>'+
        (t.conf ? '<p class="def-conf"><b>'+__({ar:'بيتلخبط مع',en:'Confused with'})+':</b> '+__(t.conf)+'</p>' : '')+
        '<p class="def-hook">🎬 <b>'+__({ar:'سكريبت ٣٠ ثانية',en:'30-second script'})+':</b> '+__(t.hook)+'</p>'+
        '<p class="def-src">'+__({ar:'المصدر',en:'Source'})+': <a href="'+t.src[1]+'" target="_blank" rel="noopener">'+t.src[0]+'</a></p>'+
        '</article>';
    });
    html += '</div>';
  });

  html += '<p class="def-note">'+__({ar:'المصطلحات اللي هنا كلها عن الإسبريسو والكوب. مصطلحات الحبّة والتحميص والتصنيع جاية في دفعة تانية بنفس الشكل.',en:'These terms cover espresso and the cup. Bean, roast and processing terms follow in a second batch, in the same format.'})+'</p>';
  return html;
};
