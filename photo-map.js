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
    "processing_methods"
  ],
  "C2-4": [
    "beans"
  ],
  "C2-6": [
    "espresso",
    "espresso_success"
  ],
  "C3-1": [
    "A0",
    "map"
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
