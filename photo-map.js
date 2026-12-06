/* Photo placement for White Hands Academy.
   Every photograph here is the owner's own generated image, stored in images/opt/
   as a compressed copy for phones. Hero images are photographs; infographic images
   (charts, maps, timelines) are shown inline at full width where their text is readable. */
(function(){
  var GALLERY={
  "A1-1": [
    "coffee_story",
    "coffee_timeline",
    "kaldy_monk"
  ],
  "A1-3": [
    "coffee_map",
    "j0",
    "j4",
    "j5",
    "j6",
    "journey",
    "brazil_smuggle"
  ],
  "A1-5": [
    "mecca_cafe",
    "turkish",
    "turkish_cup",
    "turkish_delight",
    "ottoman_cafe",
    "vienna_siege"
  ],
  "A2-1": [
    "j7",
    "j8"
  ],
  "A2-3": [
    "comparison"
  ],
  "A2-4": [
    "j9",
    "j10"
  ],
  "A3-3": [
    "mocha_drink"
  ],
  "A3-4": [
    "affogato",
    "flatwhite",
    "cortado"
  ],
  "A3-6": [
    "gaggia_lever",
    "bezzera_patent"
  ],
  "B1-1": [
    "j2",
    "j3"
  ],
  "B1-7": [
    "farm"
  ],
  "B1-8": [
    "aerial"
  ],
  "C1-6": [
    "processing_methods",
    "gen_defects"
  ],
  "C2-4": [
    "beans"
  ],
  "C2-6": [
    "espresso",
    "espresso_success",
    "gen_process_flavor"
  ],
  "C3-1": [
    "A0",
    "map",
    "gen_cafe_plan"
  ],
  "A3-5": [
    "gen_latte_art"
  ],
  "B1-5": [
    "gen_roaster_drum"
  ],
  "B2-1": [
    "gen_water_lab"
  ],
  "B2-3": [
    "gen_water_filter"
  ],
  "B2-4": [
    "gen_water_recipe"
  ],
  "B2-5": [
    "gen_hardness"
  ],
  "B2-6": [
    "gen_brew_water"
  ],
  "B3-5": [
    "gen_burrs"
  ],
  "B3-6": [
    "gen_dialin"
  ],
  "C1-3": [
    "gen_cupping_row"
  ],
  "C1-4": [
    "gen_defects"
  ],
  "C1-5": [
    "gen_sensory"
  ],
  "C2-1": [
    "gen_natural_beds"
  ],
  "C3-2": [
    "gen_costs"
  ],
  "C3-5": [
    "gen_marketing"
  ],
  "B4-1": [
    "filter",
    "v60",
    "chemex"
  ],
  "B4-2": [
    "brew",
    "gen_dialin"
  ],
  "B4-3": [
    "aroma",
    "gen_sensory"
  ],
  "B4-4": [
    "gen_cupping_row",
    "cupping"
  ],
  "B4-5": [
    "gen_water_filter",
    "gen_water_lab"
  ],
  "B5-1": [
    "u3_robusta_cherries",
    "cherry",
    "beans_tree"
  ],
  "B5-2": [
    "farm",
    "harvest",
    "coffee_map"
  ],
  "B5-3": [
    "gen_natural_beds",
    "processing"
  ],
  "B5-4": [
    "u3_roast_stages",
    "roast",
    "fresh_roast"
  ],
  "B5-5": [
    "roastery",
    "gen_roaster_drum"
  ],
  "B6-1": [
    "gen_costs",
    "team"
  ],
  "B6-2": [
    "barista_work"
  ],
  "B6-3": [
    "gen_cafe_plan",
    "coffee_shop"
  ],
  "B6-4": [
    "cafe",
    "barista"
  ]
};
  var CAP={
  "coffee_story": {
    "ar": "ملصق: رحلة القهوة عبر التاريخ",
    "en": "Poster: coffee across history"
  },
  "coffee_timeline": {
    "ar": "خط زمني لأهم محطات القهوة",
    "en": "A timeline of coffee milestones"
  },
  "kaldy_monk": {
    "ar": "كلد عند الدير",
    "en": "Kaldi at the monastery"
  },
  "coffee_map": {
    "ar": "خريطة الدول المنتجة للقهوة",
    "en": "Map of coffee-producing countries"
  },
  "j0": {
    "ar": "مرتفعات إثيوبيا",
    "en": "The Ethiopian highlands"
  },
  "j4": {
    "ar": "أول مقاهٍ في أوروبا",
    "en": "The first coffee houses in Europe"
  },
  "j5": {
    "ar": "آلة الإسبريسو الأولى",
    "en": "The first espresso machines"
  },
  "j6": {
    "ar": "التحميص الحديث",
    "en": "Modern roasting"
  },
  "journey": {
    "ar": "أدوات الإسبريسو على حبوب محمصة",
    "en": "Espresso tools on roasted beans"
  },
  "brazil_smuggle": {
    "ar": "وصول البن إلى البرازيل",
    "en": "Coffee arrives in Brazil"
  },
  "mecca_cafe": {
    "ar": "مقاهي مكة",
    "en": "The coffee houses of Mecca"
  },
  "turkish": {
    "ar": "القهوة على الرمل الساخن",
    "en": "Coffee on hot sand"
  },
  "turkish_cup": {
    "ar": "فنجان قهوة مزخرف",
    "en": "An ornate coffee cup"
  },
  "turkish_delight": {
    "ar": "قهوة تركية مع الحلويات",
    "en": "Turkish coffee with sweets"
  },
  "ottoman_cafe": {
    "ar": "واجهة مقهى عثماني",
    "en": "The front of an Ottoman coffee house"
  },
  "vienna_siege": {
    "ar": "حصار فيينا وأول المقاهي",
    "en": "The siege of Vienna and the first cafes"
  },
  "j7": {
    "ar": "أدوات حديثة",
    "en": "Modern gear"
  },
  "j8": {
    "ar": "تحضير اليوم",
    "en": "Brewing today"
  },
  "comparison": {
    "ar": "أرابيكا مقابل روبوستا",
    "en": "Arabica against Robusta"
  },
  "j9": {
    "ar": "التحضير اليدوي",
    "en": "Pour-over brewing"
  },
  "j10": {
    "ar": "من المزرعة إلى الفنجان",
    "en": "From farm to cup"
  },
  "mocha_drink": {
    "ar": "الموكا بالكريمة",
    "en": "Mocha with cream"
  },
  "affogato": {
    "ar": "الأفوجاتو",
    "en": "Affogato"
  },
  "flatwhite": {
    "ar": "الفات وايت",
    "en": "Flat white"
  },
  "cortado": {
    "ar": "الكورتادو",
    "en": "Cortado"
  },
  "gaggia_lever": {
    "ar": "آلة بذراع جاجيا",
    "en": "The Gaggia lever machine"
  },
  "bezzera_patent": {
    "ar": "ورشة بزيرا",
    "en": "The Bezzera workshop"
  },
  "j2": {
    "ar": "التحميص على النار",
    "en": "Roasting over fire"
  },
  "j3": {
    "ar": "أول أكواب القهوة",
    "en": "The first coffee cups"
  },
  "farm": {
    "ar": "مزرعة قهوة في الجبال",
    "en": "A coffee farm in the hills"
  },
  "aerial": {
    "ar": "مزارع القهوة من الأعلى",
    "en": "Coffee fields from above"
  },
  "processing_methods": {
    "ar": "طرق المعالجة",
    "en": "Processing methods"
  },
  "beans": {
    "ar": "كيس قهوة محمصة",
    "en": "A bag of roasted coffee"
  },
  "espresso": {
    "ar": "لوحة الإسبريسو",
    "en": "The espresso chart"
  },
  "espresso_success": {
    "ar": "مفاتيح الإسبريسو الناجح",
    "en": "Keys to a good espresso"
  },
  "A0": {
    "ar": "أكواب الأكاديمية",
    "en": "The academy cups"
  },
  "map": {
    "ar": "تخطيط العمل",
    "en": "Planning the work"
  },
  "gen_water_lab": {
    "ar": "معمل قياس جودة الماء",
    "en": "Bench for testing water quality"
  },
  "gen_water_filter": {
    "ar": "فلتر ومعالجة مياه خلف البار",
    "en": "Water filter and softener behind the bar"
  },
  "gen_water_recipe": {
    "ar": "خلط وصفة ماء بالمعادن",
    "en": "Mixing a mineral water recipe"
  },
  "gen_hardness": {
    "ar": "ترسبات الكلس داخل الغلاية",
    "en": "Limescale inside a kettle"
  },
  "gen_brew_water": {
    "ar": "صبّ الماء على دريبر V60",
    "en": "Pouring water over a V60"
  },
  "gen_roaster_drum": {
    "ar": "اسطوانة التحميص وعينة بن أخضر",
    "en": "Roast drum with a green-bean sample"
  },
  "gen_burrs": {
    "ar": "أقراص الطاحونة مفكوكة",
    "en": "Grinder burrs taken apart"
  },
  "gen_dialin": {
    "ar": "وزن الشوت أثناء الضبط",
    "en": "Weighing a shot while dialing in"
  },
  "gen_cupping_row": {
    "ar": "صف كاسات الكابينج",
    "en": "A row of cupping bowls"
  },
  "gen_defects": {
    "ar": "عيوب في البن الأخضر",
    "en": "Defects in green coffee"
  },
  "gen_sensory": {
    "ar": "ملعقة كابينج ترفع البن المطحون",
    "en": "Cupping spoon lifting wet grounds"
  },
  "gen_latte_art": {
    "ar": "روزيتا على فلات وايت",
    "en": "Rosetta on a flat white"
  },
  "gen_natural_beds": {
    "ar": "تجفيف الكرز على أسِرّة مرتفعة",
    "en": "Cherries drying on raised beds"
  },
  "gen_process_flavor": {
    "ar": "بن أخضر بجانب بن محمص",
    "en": "Green beans next to roasted beans"
  },
  "gen_cafe_plan": {
    "ar": "مساحة المقهى قبل الافتتاح",
    "en": "Cafe space before opening"
  },
  "gen_costs": {
    "ar": "دفتر التكاليف على الكاونتر",
    "en": "Cost notebook on the counter"
  },
  "gen_marketing": {
    "ar": "مدخل المقهى ولوحة فارغة",
    "en": "Cafe entrance with a blank board"
  },
  "filter": {
    "ar": "تحضير بالفلتر — صبّ على الطبقة",
    "en": "Pour-over brewing — pouring onto the bed"
  },
  "v60": {
    "ar": "V60 — ترشيح بطبقة واحدة",
    "en": "V60 — single-pass percolation"
  },
  "chemex": {
    "ar": "كيمكس — فلتر تقيل وطبقة أسمك",
    "en": "Chemex — a thick filter and a deeper bed"
  },
  "brew": {
    "ar": "أدوات تحضير على البار",
    "en": "Brewing tools on the bar"
  },
  "aroma": {
    "ar": "تقدير الرائحة قبل التذوّق",
    "en": "Reading the aroma before tasting"
  },
  "u3_robusta_cherries": {
    "ar": "ثمار قهوة بين اليدين — صورة مولّدة بالذكاء الاصطناعي",
    "en": "Coffee cherries in the hands — an AI-generated illustration"
  },
  "u3_arabica_branch": {
    "ar": "فرع أرابيكا بثماره — صورة مولّدة بالذكاء الاصطناعي",
    "en": "An arabica branch with cherries — an AI-generated illustration"
  },
  "u3_origin_bag": {
    "ar": "كيس بن أخضر بتاج فاضي — صورة مولّدة",
    "en": "A sack of green coffee with a blank tag — generated illustration"
  },
  "u3_washed_channels": {
    "ar": "محطة معالجة مغسولة — صورة مولّدة",
    "en": "A washed-process station — generated illustration"
  },
  "u3_roast_stages": {
    "ar": "البن من الأخضر للفاتح والمتوسط والغامق — صورة مولّدة",
    "en": "Beans from green to light, medium and dark — generated illustration"
  },
  "u3_fluidbed_roaster": {
    "ar": "محمصة عيّنات صغيرة — صورة مولّدة",
    "en": "A small sample roaster — generated illustration"
  },
  "u3_roastery_safety": {
    "ar": "محمصة نضيفة ومنطقة شغل آمنة — صورة مولّدة",
    "en": "A clean roastery and safe working area — generated illustration"
  },
  "u4_cost_flatlay": {
    "ar": "أدوات حساب تكلفة الكوب — صورة مولّدة",
    "en": "Tools for costing a cup — generated illustration"
  },
  "u4_bar_layout": {
    "ar": "بار مرتّب حسب مسار الشغل — صورة مولّدة",
    "en": "A bar laid out along the work flow — generated illustration"
  },
  "u4_machine_log": {
    "ar": "تنضيف رأس المجموعة وسجل صيانة — صورة مولّدة",
    "en": "Cleaning a group head, with a maintenance log — generated illustration"
  },
  "u4_first_month": {
    "ar": "مراجعة سجلات اليوم — صورة مولّدة",
    "en": "Reviewing the day's records — generated illustration"
  },
  "cherry": {
    "ar": "ثمار قهوة على الفرع",
    "en": "Coffee cherries on the branch"
  },
  "beans_tree": {
    "ar": "أغصان قهوة بثمار خضراء",
    "en": "Coffee branches with green cherries"
  },
  "harvest": {
    "ar": "قطف الثمار باليد",
    "en": "Picking cherries by hand"
  },
  "processing": {
    "ar": "فرز الثمار باليد بعد القطف",
    "en": "Sorting cherries by hand after harvest"
  },
  "roast": {
    "ar": "تفريغ البن المحمّص في صينية التبريد",
    "en": "Roasted beans pouring into the cooling tray"
  },
  "fresh_roast": {
    "ar": "بن محمّص طازج",
    "en": "Freshly roasted beans"
  },
  "roastery": {
    "ar": "محمصة بأسطوانة",
    "en": "A roastery with a drum roaster"
  },
  "coffee_shop": {
    "ar": "مقهى من الداخل",
    "en": "Inside a cafe"
  },
  "barista_work": {
    "ar": "الباريستا بيرصّ البن بالتامبر",
    "en": "A barista tamping a portafilter"
  },
  "barista": {
    "ar": "مقهى بحديقة داخلية",
    "en": "A cafe with an indoor garden"
  },
  "team": {
    "ar": "ميزان ودورق صب قبل الجرعة",
    "en": "A scale and a pouring kettle before the dose"
  },
  "cafe": {
    "ar": "باريستا على بار فلتر",
    "en": "A barista at a filter bar"
  }
};
  window.galleryFor=function(key,lang){
    var list=GALLERY[key]; if(!list||!list.length) return '';
    var L=(lang==='ar')?'ar':'en';
    return '<div class="ls-gallery" aria-label="'+(L==='ar'?'صور الدرس':'Lesson photos')+'">'+
      list.map(function(k){
        var c=CAP[k]||{ar:'',en:''};
        return '<figure><img src="images/opt/'+k+'.jpg" alt="'+c[L]+'" loading="lazy" decoding="async">'+
          '<figcaption>'+c[L]+'</figcaption></figure>';
      }).join('')+'</div>';
  };
})();
