/* Unit 3 — The bean, processing, roasting (module B5). Bodies, quiz prompts and the module story.
   Same rule as Unit 2: every factual claim carries a source link in .u2-src, or the visible
   "waiting for a source" tag. Numbers appear only with the source and the conditions they came from. */
(function(){
  var U={
    NG:['https://www.nature.com/articles/s41588-024-01695-w','Nature Genetics (2024) — the Coffea arabica genome'],
    ICO:['https://www.comunicaffe.com/ico-sees-2023-24-world-production-at-178-million-bags-up-5-8-on-year/','ICO 2023/24 outlook (via Comunicaffe)'],
    KAFA:['https://www.unesco.org/en/mab/kafa','UNESCO — Kafa Biosphere Reserve'],
    COF:['https://coffearium.org/entries/where-coffee-comes-from-legends-and-evidence/','Coffearium — Where coffee comes from: legends and evidence'],
    DRW:['https://drwakefield.com/news-and-views/the-birth-of-the-washed-coffee-process/','DRWakefield — The Birth of the Washed Coffee Process'],
    PAT:['https://patents.google.com/patent/US44704A/en','Google Patents — US 44,704, Jabez Burns, Coffee-Roaster (1864)'],
    RP:['https://kahve.turanli.uk/en/roasting/roast-profiles/','Coffee Science — Roast Profiles (summarises Rao, Lindsey et al. 2024, Münchow et al.)'],
    RAO:['https://www.scottrao.com/blog/fire','Scott Rao — The Most Important Thing Few Roasters Bother to Do'],
    CTF:['https://coffeetec.com/blogs/guide/coffee-roaster-fire-handle','CoffeeTec — Coffee Roaster Fire: What to Do, Suppression & Prevention'],
    CTD:['https://coffeetec.com/blogs/guide/drum-vs-air-roaster','CoffeeTec — Drum Roaster vs Air Roaster'],
    BM:['https://www.baristamagazine.com/roasting-machines-explained-hot-air-roasters-part-one/','Barista Magazine — Roasting Machines Explained: Hot Air Roasters']
  };
  function src(keys,ar){
    return '<div class="u2-src"><b>'+(ar?'📖 المصادر:':'📖 Sources:')+'</b> '+keys.map(function(k){
      return '<a href="'+U[k][0]+'" target="_blank" rel="noopener noreferrer">'+U[k][1]+'</a>';
    }).join(' · ')+'</div>';
  }
  function tag(kind,txt){ return '<div class="u2-tag u2-tag-'+kind+'">'+txt+'</div>'; }
  function img(key,cap){ return '<div class="img-c"><img src="'+photo(key)+'" alt="" loading="lazy"><div class="cap">'+cap+'</div></div>'; }
  function lab(w){ return '<div class="u2-lab" data-widget="'+w+'"></div>'; }

  /* ================= 3.1 Species and varieties ================= */
  L['B5-0']={
    ar:
'<h3>🌳 نوعين تجاريين، قصتين مختلفتين</h3>'+
'<p>معظم القهوة في العالم من نوعين: <strong>أرابيكا (Coffea arabica)</strong> و<strong>روبستا (Coffea canephora)</strong>. وفق تقدير المنظمة الدولية للقهوة (ICO) لموسم 2023/24، الإنتاج العالمي المتوقع <strong>178.0 مليون شوال</strong> (بزيادة 5.8% عن السنة اللي قبلها)، منها <strong>102.2 مليون أرابيكا</strong> و<strong>75.8 مليون روبستا</strong>. الأرقام دي توقّع لسنة محددة، مش ثابت.</p>'+
img('u3_arabica_branch','🌿 فرع أرابيكا بثماره — الصورة مولّدة بالذكاء الاصطناعي للتوضيح')+
src(['ICO'],true)+
'<h3>🧬 أرابيكا هجين</h3>'+
'<p>دراسة الجينوم المنشورة في <em>Nature Genetics</em> سنة 2024 بتقول إن الأرابيكا <strong>هجين رباعي المجموعة الكروموسومية (allotetraploid)</strong> بين <em>Coffea eugenioides</em> و<em>Coffea canephora</em>، وإنها مصدر حوالي <strong>60%</strong> من منتجات القهوة في العالم. الدراسة قدّرت إن الحدث اللي أسّس الأرابيكا حصل من <strong>350,000 لـ 610,000 سنة</strong>، وإن الانفصال بين المجموعات البرية وأصول الأصناف المزروعة حصل من حوالي <strong>30.5 ألف سنة</strong>. وبعدها مرّت بـ«اختناقات» سكانية خلّت التنوع الوراثي ضيق.</p>'+
'<p>معنى كلامه للباريستا والمحمّص: الأرابيكا اللي في الكوب قاعدة وراثية ضيقة نسبيًا، وده سبب اهتمام المربّين بالمقاومة للأمراض.</p>'+
tag('def','تعريف من دراسة منشورة')+
src(['NG'],true)+
'<h3>🏷️ لازم تعرف خطّين: Typica وBourbon</h3>'+
'<p>نفس الدراسة بتقول إن أغلب الأرابيكا المزروعة حاليًا من سلالتين: <strong>Typica</strong> (الهولنديون زرعوا الأرابيكا في جنوب شرق آسيا وأسسوا مجموعة Typica) و<strong>Bourbon</strong> (الفرنسيون زرعوها في جزيرة بوربون، رينيون حاليًا، ونسل نبتة واحدة نجت بحلول 1720 هو مجموعة Bourbon). فيه كمان أصناف «اتهجّنت تاريخيًا» مع الروبستا، زي هجين تيمور.</p>'+
tag('pending','مستني مصدر — وصف نكهة كل صنف')+
'<p>مفيش هنا وصف طعم لأي صنف. وصف الطعم محتاج مصدر حسي مقروء، ولسه ما اتقراش. اللي بنقوله إن اسم الصنف معلومة نسب، مش ضمان طعم.</p>'+
'<h3>🌱 جرّب شجرة العيلة</h3>'+
'<p>افتح كل فرع واقرأ سطر واحد عن كل عقدة. الأسطر كلها من المصدرين فوق.</p>'+
lab('tree'),
    en:
'<h3>🌳 Two commercial species, two different stories</h3>'+
'<p>Most of the world\'s coffee comes from two species: <strong>arabica (Coffea arabica)</strong> and <strong>robusta (Coffea canephora)</strong>. For coffee year 2023/24 the International Coffee Organization expected world production of <strong>178.0 million bags</strong> (up 5.8% on the year), of which <strong>102.2 million were arabica</strong> and <strong>75.8 million robusta</strong>. These are a forecast for one year, not a constant.</p>'+
img('u3_arabica_branch','🌿 An arabica branch with cherries — an AI-generated illustration')+
src(['ICO'],false)+
'<h3>🧬 Arabica is a hybrid</h3>'+
'<p>The 2024 genome study in <em>Nature Genetics</em> describes arabica as an <strong>allotetraploid hybrid</strong> of <em>Coffea eugenioides</em> and <em>Coffea canephora</em>, and as the source of about <strong>60%</strong> of coffee products worldwide. It dates the founding polyploidy event to <strong>350,000–610,000 years ago</strong> and a split between wild accessions and cultivar progenitors to about <strong>30.5 thousand years ago</strong>, followed by population bottlenecks that left narrow genetic variation.</p>'+
'<p>What that means for a barista or roaster: the arabica in the cup rests on a fairly narrow genetic base, which is why breeders care about disease resistance.</p>'+
tag('def','Definition from a published study')+
src(['NG'],false)+
'<h3>🏷️ Two lineages to know: Typica and Bourbon</h3>'+
'<p>The same paper says most cultivated arabica today descends from two lineages: <strong>Typica</strong> (the Dutch cultivated arabica in Southeast Asia and founded the Typica group) and <strong>Bourbon</strong> (the French grew it on the island of Bourbon, today Réunion, and the descendants of a single plant that survived by 1720 form the Bourbon group). Other varieties were historically crossed with robusta, such as the Timor hybrid.</p>'+
tag('pending','Waiting for a source — flavour of each variety')+
'<p>No variety is given a taste description here. A flavour claim needs a sensory source we have read, and none has been read yet. A variety name tells you about ancestry, not a guaranteed taste.</p>'+
'<h3>🌱 Try the family tree</h3>'+
'<p>Open each branch and read one line per node. Every line comes from the two sources above.</p>'+
lab('tree')
  };

  /* ================= 3.2 Origin and the name on the bag ================= */
  L['B5-1']={
    ar:
'<h3>🗺️ الاسم على الكيس ادّعاء</h3>'+
'<p>اسم منطقة على كيس قهوة بيقول للمشتري «دي جاية من هنا». ده ادّعاء عن المكان. وأحيانًا الاسم بيتحوّل لقصة جميلة بتبيع. شغلتك كخبير إنك تفرّق بين تلات أنواع أدلة، زي ما بيقسّمها Coffearium: <strong>أسطورة</strong> (حكاية اتكتبت بعد الحدث بمدة طويلة)، و<strong>وثيقة</strong> (نص كتبه ناس قريبين من الأحداث)، و<strong>دليل بيولوجي</strong> (اللي بتقوله النباتات والـDNA).</p>'+
img('u3_origin_bag','🧺 كيس بن أخضر بتاج فاضي — الصورة مولّدة بالذكاء الاصطناعي، من غير أي اسم حقيقي')+
src(['COF'],true)+
'<h3>🐐 مثال: حكاية كلدي</h3>'+
'<p>أشهر نسخة مطبوعة اتلاقت في كتاب لاتيني نُشر في روما سنة <strong>1671</strong> لأنطونيو فاوستو نايروني، والراعي فيها <strong>من غير اسم</strong> والحكاية في اليمن مش إثيوبيا. اسم «كلدي» ظهر في نص فرنسي سنة <strong>1882</strong>. المصدر نفسه بيقول إنه مفيش مصدر اتفحص بيثبت راعي حقيقي، لا في اليمن ولا في إثيوبيا. يعني دي أسطورة، ومينفعش تتحط على كيس كأنها حقيقة.</p>'+
tag('def','الأسطورة والوثيقة والبيولوجيا ثلاث حاجات مختلفة')+
'<h3>📜 اللي الوثائق بتقوله</h3>'+
'<p>أقدم شاربين موثّقين للقهوة هم جماعات صوفية في <strong>اليمن في القرن الخامس عشر</strong>، حسب مؤرخي المصادر العربية. المصادر المعاصرة قليلة، فالتواريخ دي مش مضبوطة لليوم. ودراسة جينية سنة 2022 بتحدد إن أول زراعة للأرابيكا كانت في اليمن من بذور جاية من إثيوبيا، في القرن 15 أو 16.</p>'+
'<h3>🌲 اللي البيولوجيا بتقوله ومعنى التصنيف الرسمي</h3>'+
'<p>الأرابيكا البرية بتنمو في غابات جنوب غرب إثيوبيا ومنطقة صغيرة في جنوب السودان على هضبة بوما. محمية <strong>كافا (Kafa) للمحيط الحيوي</strong> عند اليونسكو في إثيوبيا: على بعد حوالي 460 كم جنوب غرب أديس أبابا، ومساحتها <strong>760,144 هكتار</strong>، رُشّحت سنة 2010، وبتحتوي أكتر من <strong>50%</strong> من الغابات الجبلية المتبقية في إثيوبيا، واليونسكو بتسمّيها «مركز الأصل والتنوع الوراثي للأرابيكا البرية».</p>'+
'<p>الاسم الرسمي ده بيحدّد <strong>المكان وحمايته</strong>، مش جودة الكوب. مفيش مصدر قرأناه بيربط التصنيف بجودة فنجان معيّن.</p>'+
tag('def','تصنيف مكان، مش ضمان جودة')+
src(['KAFA','COF'],true)+
'<h3>🧭 جرّب: أسطورة ولا وثيقة ولا بيولوجيا؟</h3>'+
lab('origin'),
    en:
'<h3>🗺️ The name on the bag is a claim</h3>'+
'<p>A region name on a bag of coffee tells the buyer "this came from here". That is a claim about place, and sometimes the name turns into a lovely story that sells. Your job as the expert is to tell three kinds of evidence apart, as Coffearium groups them: a <strong>legend</strong> (a story printed long after the events), a <strong>document</strong> (a text written by people close to events), and <strong>biological evidence</strong> (what plant collections and DNA show).</p>'+
img('u3_origin_bag','🧺 A sack of green coffee with a blank tag — an AI-generated illustration, with no real name on it')+
src(['COF'],false)+
'<h3>🐐 An example: the Kaldi story</h3>'+
'<p>The earliest printed goat story consulted by Coffearium is in a Latin treatise printed in Rome in <strong>1671</strong> by Antonio Fausto Naironi. The herder in it has <strong>no name</strong> and the story is set in Yemen, not Ethiopia. The name "Kaldi" turns up in a French text of <strong>1882</strong>. The same source says no source consulted documents a historical goatherd, in Yemen or in Ethiopia. It is a legend, and it does not belong on a bag as if it were fact.</p>'+
tag('def','Legend, document and biology are three different things')+
'<h3>📜 What the documents say</h3>'+
'<p>The earliest documented coffee drinkers are Sufi communities in <strong>Yemen in the 15th century</strong>, according to historians of the Arabic sources. Contemporary sources are scarce, so those dates are not exact to the year. A 2022 genetic study places the first cultivation of arabica in Yemen, from seed that came from Ethiopia, in the 15th or 16th century.</p>'+
'<h3>🌲 What biology says, and what a designation covers</h3>'+
'<p>Wild arabica grows in the forests of south-western Ethiopia, with a small wild area on the Boma Plateau in South Sudan. The <strong>Kafa Biosphere Reserve</strong> (UNESCO) in Ethiopia lies about 460 km south-west of Addis Ababa, covers <strong>760,144 ha</strong>, was nominated in 2010, holds more than <strong>50%</strong> of Ethiopia\'s remaining montane forests, and is called by UNESCO "the centre of origin and genetic diversity of wild Coffea arabica".</p>'+
'<p>That designation defines <strong>a place and its protection</strong>, not cup quality. We read no source that ties the designation to the quality of any particular cup.</p>'+
tag('def','A designation of a place, not a quality guarantee')+
src(['KAFA','COF'],false)+
'<h3>🧭 Try it: legend, document or biology?</h3>'+
lab('origin')
  };

  /* ================= 3.3 Processing ================= */
  L['B5-2']={
    ar:
'<h3>🍒 من الثمرة للبن الأخضر</h3>'+
'<p>الثمرة لازم تتحوّل لبن أخضر جاف. فيه طريقتين أساسيتين. <strong>الطبيعية (natural):</strong> تقطف، تفرد الثمار، تجفّف. <strong>المغسولة (washed):</strong> تقشّر الثمرة (pulping)، تتخمّر، تتشطف، وبعدين تجفيف متحكَّم فيه. الخطوات دي زي ما وصفها DRWakefield.</p>'+
img('u3_washed_channels','💧 محطة معالجة مغسولة: أحواض وقنوات مياه — الصورة مولّدة بالذكاء الاصطناعي')+
src(['DRW'],true)+
'<h3>📚 مين اخترع المغسولة؟ السجل الوثائقي</h3>'+
'<p>أقدم سجل وثائقي للمعالجة المغسولة اتلاقى في كتاب <em>The Coffee Planter of Saint Domingo</em> للفرنسي <strong>بيير جوزيف لابوري</strong>، نُشر في لندن سنة <strong>1798</strong>، وفيه <strong>22 لوحة محفورة</strong> لماكينات تقشير واستخراج البن. الهولنديون لما نقلوا القهوة لجاوة في أوائل القرن الثامن عشر استخدموا التجفيف الطبيعي على أرفف مرفوعة (barbecoas) حسب الروايات.</p>'+
'<p>فيه رواية تانية بتنسب المغسولة لجامايكا، لكن التاريخ اللي بتتحدد بيه حوالي <strong>1850</strong>، وبراءة اختراع جيمس ميكوك في إنجلترا كانت سنة <strong>1845</strong> لماكينة تقشير وفرز. كاتب المقال بيقول إن البراءة <strong>تسجيل</strong> مش دليل اختراع، لأن فرنسا ماكانش عندها نظام براءات مماثل.</p>'+
tag('def','ده رأي كاتب المقال ومبني على سجل وثائقي، مش حقيقة مغلقة')+
'<p>خلّي بالك: ده مقال تحليلي منشور على موقع شركة تجارة بن، والاستنتاج بتاعه بيرتكز على غياب سجلات مقابلة. إحنا بننقل الأقدم <em>في السجل</em>، مش الأقدم في الواقع.</p>'+
'<h3>👅 النكهة؟ هنا مفيش حكم</h3>'+
'<p>مفيش هنا «المغسول أنظف» ولا «الطبيعي أحلى». لغة النكهة في الوحدة التانية هي اللي بنستخدمها، والحكم بيجي من الكاسة مش من العنوان.</p>'+
tag('pending','مستني مصدر — أثر كل معالجة على الطعم')+
'<h3>🔀 جرّب: رتّب الخطوات</h3>'+
lab('process'),
    en:
'<h3>🍒 From cherry to green coffee</h3>'+
'<p>The cherry has to become dry green coffee. There are two main routes. <strong>Natural:</strong> harvest, lay out the cherries, dry. <strong>Washed:</strong> pulp the cherry, ferment, rinse, then controlled drying. The steps are as DRWakefield describes them.</p>'+
img('u3_washed_channels','💧 A washed-process station: tanks and water channels — an AI-generated illustration')+
src(['DRW'],false)+
'<h3>📚 Who invented washed coffee? The documentary record</h3>'+
'<p>The oldest documentary record of washed processing is a book, <em>The Coffee Planter of Saint Domingo</em> by the Frenchman <strong>Pierre Joseph Laborie</strong>, published in London in <strong>1798</strong>, with <strong>22 engraved plates</strong> of machinery for pulping and extracting coffee. When the Dutch took coffee to Java in the early 1700s they used natural drying on raised hurdles (barbecoas), according to accounts.</p>'+
'<p>Another account credits Jamaica, but that claim is dated to around <strong>1850</strong>, and James Meacock\'s English patent for a pulping and sorting machine was in <strong>1845</strong>. The article\'s author argues a patent is <strong>registration</strong>, not proof of invention, since France had no equivalent patent system.</p>'+
tag('def','This is the article\'s argument from a documentary record, not a closed fact')+
'<p>Mind the source: it is an analytical piece on a coffee-trading company\'s site, and its conclusion rests on the absence of matching records. We pass on the oldest record <em>on file</em>, not the oldest in reality.</p>'+
'<h3>👅 Flavour? No verdict here</h3>'+
'<p>There is no "washed is cleaner" or "natural is sweeter" here. We use the tasting vocabulary from Unit 2, and the verdict comes from the cupping table, not the label.</p>'+
tag('pending','Waiting for a source — what each process does to taste')+
'<h3>🔀 Try it: order the steps</h3>'+
lab('process')
  };

  /* ================= 3.4 Roasting ================= */
  L['B5-3']={
    ar:
'<h3>🛢️ من النار للأسطوانة: براءة 1864</h3>'+
'<p>براءة الاختراع الأمريكية رقم <strong>44,704</strong> لـ<strong>جابيز بيرنز</strong> (نيويورك)، اتمنحت يوم <strong>18 أكتوبر 1864</strong>. وصفها بيقول إن الاختراع أسطوانة تدور على عجلات احتكاك، ليها <strong>صندوق تغذية ثابت</strong> من طرف و<strong>فتحة بوابة دوّارة</strong> من الطرف التاني، بحيث البن يدخل ويطلع <strong>من غير ما الأسطوانة توقف</strong>. جوّاها <strong>شفرات حلزونية مزدوجة</strong> بتحرك البن ذهابًا وإيابًا.</p>'+
img('gen_roaster_drum','🔥 محمصة أسطوانية — الصورة مولّدة بالذكاء الاصطناعي')+
src(['PAT'],true)+
'<h3>📈 البروفايل: خريطة الحرارة مقابل الوقت</h3>'+
'<p>بروفايل التحميص هو سجل <strong>حرارة البن مقابل الوقت</strong> من لحظة الشحن لحد الإسقاط. بتشوف عادةً منحنيين: حرارة البن (BT) وحرارة الهواء أو العادم (ET). لما بتشحن بن بارد في أسطوانة سخنة، قراءة البن بتنزل وبعدين تطلع، وأقل نقطة اسمها <strong>نقطة الانعطاف (turning point)</strong>. أهم رقم مشتق هو <strong>معدل الارتفاع (RoR)</strong>: كام درجة في الدقيقة.</p>'+
'<p>التحميص بيتقسم عرفيًا لتلات مراحل: <strong>تجفيف</strong>، و<strong>تحمير (مَيّارد)</strong> لحد الكراك الأول، و<strong>تطوير (development)</strong> من الكراك الأول للإسقاط. <strong>نسبة وقت التطوير (DTR)</strong> = وقت التطوير ÷ الوقت الكلي × 100. مثال من المصدر: كراك أول عند 8:45 وإسقاط عند 10:30 → 105 ثانية ÷ 630 ثانية ≈ <strong>16.7%</strong>.</p>'+
tag('def','نطاق 15–25% للفلتر ممارسة عند بعض المحمصين، مش معيار')+
'<h3>🎨 اللون: مقياس Agtron</h3>'+
'<p>درجة التحميص بتتقاس باللون، والمرجع في السبيشيالتي مقياس <strong>Agtron</strong>: رقم أعلى يعني تحميص أفتح. بروتوكول SCA للكابينج بيحدد هدف تحميص <strong>63.0 ±1</strong> على مقياس Gourmet للبن المطحون. والبن الكامل بيقرأ أغمق من نفس البن مطحون.</p>'+
'<p>الدراسة اللي المصدر بيعرضها (Lindsey وزملاؤه 2024، إثيوبي طبيعي بوصفة واحدة): لما تأخّر الإسقاط 0 و1 و3 و5 و7 دقايق بعد الكراك الأول، الـAgtron للمطحون نزل من <strong>95 إلى 73 إلى 50 إلى 36 إلى 30</strong>، والفاقد في الوزن من <strong>12.2% إلى 20.0%</strong>. الأرقام دي لقهوة واحدة ووصفة واحدة، مش قانون.</p>'+
'<p>كلمات فاتح ومتوسط وغامق <strong>ملهاش حدود رسمية</strong>. وده كمان ينطبق على أسماء زي City وFull City وVienna وFrench.</p>'+
src(['RP'],true)+
tag('pending','مستني مصدر أولي — كيمياء التحميص (ميلارد، إلخ)')+
'<p>المصدر اللي فوق ملخّص بيستند على أبحاث وعلى ممارسة محمصين، وبيقول بنفسه إن جزء من المفردات من الممارسة مش من أبحاث محكّمة. لحد ما نقرأ دراسة أولية في كيمياء التحميص، الدرس بيقف عند المفردات والمعدات.</p>'+
'<h3>🧪 جرّب الـDTR واللون</h3>'+
lab('profile'),
    en:
'<h3>🛢️ From fire to drum: the 1864 patent</h3>'+
'<p>US patent number <strong>44,704</strong>, to <strong>Jabez Burns</strong> of New York, was granted on <strong>18 October 1864</strong>. Its specification describes a cylinder that rotates on friction wheels, with a <strong>stationary feed-box</strong> at one end and a <strong>rotary slide gate</strong> at the other, so coffee can be put in and discharged <strong>without stopping the cylinder</strong>. Inside are <strong>double spiral flanges</strong> that move the beans back and forth.</p>'+
img('gen_roaster_drum','🔥 A drum roaster — an AI-generated illustration')+
src(['PAT'],false)+
'<h3>📈 The profile: temperature against time</h3>'+
'<p>A roast profile is the record of <strong>bean temperature against time</strong> from charge to drop. A roasting screen usually shows two lines: bean temperature (BT) and environment or exhaust temperature (ET). When cold beans go into a hot drum the bean reading falls, then climbs, and the lowest point is the <strong>turning point</strong>. The most useful derived number is the <strong>rate of rise (RoR)</strong>: degrees per minute.</p>'+
'<p>A roast is conventionally split into three phases: <strong>drying</strong>, <strong>browning (Maillard)</strong> up to first crack, and <strong>development</strong> from first crack to drop. The <strong>development time ratio (DTR)</strong> = development time ÷ total time × 100. The source\'s example: first crack at 8:45 and drop at 10:30 gives 105 s ÷ 630 s ≈ <strong>16.7%</strong>.</p>'+
tag('def','A 15–25% band for filter is house practice at some roasters, not a standard')+
'<h3>🎨 Colour: the Agtron scale</h3>'+
'<p>Roast degree is measured by colour, and the specialty reference is the <strong>Agtron</strong> scale: a higher number means a lighter roast. The SCA cupping protocol sets a target roast of <strong>63.0 ±1</strong> on the Gourmet scale, measured on ground coffee. Whole beans read darker than the same coffee ground.</p>'+
'<p>In the study the source presents (Lindsey et al. 2024, one natural Ethiopian coffee, one recipe), dropping the batch 0, 1, 3, 5 and 7 minutes after first crack took ground Agtron from <strong>95 to 73 to 50 to 36 to 30</strong>, and mass loss from <strong>12.2% to 20.0%</strong>. Those numbers belong to one coffee and one recipe, not a law.</p>'+
'<p>The words light, medium and dark have <strong>no official boundaries</strong>, and the same goes for City, Full City, Vienna and French.</p>'+
src(['RP'],false)+
tag('pending','Waiting for a primary source — roast chemistry (Maillard and the rest)')+
'<p>The source above is a summary built on research and on roasters\' practice, and it says itself that part of the vocabulary comes from practice, not peer-reviewed studies. Until we read a primary study on roast chemistry, this lesson stops at vocabulary and equipment.</p>'+
'<h3>🧪 Try DTR and colour</h3>'+
lab('profile')
  };

  /* ================= 3.5 Roasting equipment and safety ================= */
  L['B5-4']={
    ar:
'<h3>⚙️ نوعين من الآلات، فرق واحد أساسي</h3>'+
'<p><strong>محمصة الأسطوانة (drum):</strong> البن بيتقلّب جوّا أسطوانة معدنية سخنة، فالحرارة بتوصله بالاحتكاك (conduction) والهواء الساخن (convection). <strong>محمصة الهواء (air / fluid bed):</strong> البن بيتحرك في تيار هواء ساخن، والحرارة بتوصل تقريبًا كلها بالـconvection. المصدر بيقول إن المحمصة اللي اتصممت على فكرة <em>مايكل سيفيتز</em> ظهرت في السبعينيات.</p>'+
img('u3_fluidbed_roaster','🔬 محمصة عيّنات صغيرة بغرفة زجاجية — الصورة مولّدة بالذكاء الاصطناعي، مش دليل على نوع بعينه')+
src(['CTD','BM'],true)+
'<p>الكلام عن «الأسطوانة بتدّي جسم أكتر» و«الهواء أكتر اتساقًا» رأي محمصين في المصدر، مش قياس. اتحط كرأي.</p>'+
tag('pending','مستني مصدر — ماكينات العيّنات (sample roasters) وسعاتها وأسعارها')+
'<h3>🔥 النار مش من الماكينة</h3>'+
'<p>المصدرين بيتفقوا إن الحريقة الأساسية مش في المعدن، هي في <strong>البن والقشرة الفضية (chaff) والغبار والزيوت</strong> اللي بتتراكم. وبيتفقوا إن <strong>مجمّع القشور (cyclone)</strong> هو المكان اللي أغلب الحرائق بتبدأ منه. المصدر التاني بيضيف: <strong>مجاري العادم</strong> بيتراكم عليها زيت بيتحوّل لطبقة قابلة للاشتعال، وحبة بن واحدة نسيت تطلع ممكن تتحمّص تاني لحد ما تبقى جمرة.</p>'+
img('u3_roastery_safety','🧯 محمصة نضيفة ومنطقة شغل آمنة — الصورة مولّدة بالذكاء الاصطناعي')+
'<h3>⚠️ المصادر مش متفقة على كل حاجة</h3>'+
'<p><strong>سكوت راو</strong> بيقول: كل محمصة لازم يكون فيها <strong>خط مياه مثبّت</strong> على اللوحة الأمامية وعلى الـcyclone، وبيحكي إن موظفه فتح باب التفريغ وانسكب اللهب في صينية التبريد، وبيقول «متعملش كده». <strong>CoffeeTec</strong> بيقول: اقطع الحرارة، <strong>سيب الباب مقفول</strong> ومتفرّغش الدفعة، وتصرّف حسب دليل الشركة المصنّعة ومسؤول الإطفاء. الاتنين متفقين على حاجتين: <strong>متفتحش وتفرّغ البن المشتعل</strong>، و<strong>جهّز خطة قبل أول حريقة</strong>.</p>'+
'<p>أي إجراء إطفاء بتكتبه في محمصتك لازم يطلع من <strong>دليل الماكينة</strong> ومن جهة الإطفاء المحلية، مش من الدرس ده.</p>'+
tag('def','الدرس مش بديل عن دليل المصنّع')+
src(['RAO','CTF'],true)+
'<h3>✅ قائمة ما قبل الوردية</h3>'+
'<p>كل بند فيها مأخوذ من المصدرين. اكمّلها كلها وهتشوف علامة الجاهزية.</p>'+
lab('preshift'),
    en:
'<h3>⚙️ Two kinds of machine, one core difference</h3>'+
'<p><strong>Drum roaster:</strong> beans tumble inside a hot metal drum, so heat reaches them by contact (conduction) and hot air (convection). <strong>Air / fluid-bed roaster:</strong> beans move in a stream of hot air, and the heat arrives almost entirely by convection. The source says the design that air roasters descend from was <em>Michael Sivetz</em>\'s, developed in the 1970s.</p>'+
img('u3_fluidbed_roaster','🔬 A small sample roaster with a glass chamber — an AI-generated illustration, not a claim about any one type')+
src(['CTD','BM'],false)+
'<p>The talk of "drums give more body" and "air is more consistent" is roasters\' opinion in the source, not a measurement. It is presented as opinion.</p>'+
tag('pending','Waiting for a source — sample roasters, capacity and price')+
'<h3>🔥 The machine is not what burns</h3>'+
'<p>Both sources agree the fuel is not the metal. It is <strong>the beans, the chaff, dust and oils</strong> that collect. They agree the <strong>chaff collector (cyclone)</strong> is where most fires begin. The second source adds: <strong>exhaust ducting</strong> builds up an oily layer that can burn, and a single bean that failed to eject can be roasted again until it becomes an ember.</p>'+
img('u3_roastery_safety','🧯 A clean roastery with a clear working area — an AI-generated illustration')+
'<h3>⚠️ The sources do not agree on everything</h3>'+
'<p><strong>Scott Rao</strong> says every roaster should have a <strong>hard-plumbed water line</strong> at the faceplate and at the cyclone, and tells how his employee opened the discharge door and spilled flame into the cooling tray ("please don\'t do that"). <strong>CoffeeTec</strong> says cut the heat, <strong>keep the door closed</strong>, do not drop the batch, and follow the maker\'s manual and your fire marshal. They agree on two things: <strong>do not open up and discharge burning beans</strong>, and <strong>have a plan before the first fire</strong>.</p>'+
'<p>Any fire procedure you write for your roaster has to come from <strong>the machine\'s manual</strong> and your local fire authority, not from this lesson.</p>'+
tag('def','This lesson is not a substitute for the maker\'s manual')+
src(['RAO','CTF'],false)+
'<h3>✅ The pre-shift checklist</h3>'+
'<p>Every item comes from the two sources. Tick them all and you will see the ready mark.</p>'+
lab('preshift')
  };

  /* ---------- quiz prompts ---------- */
  Q['B5-0']={ar:'سؤال سريع: الأرابيكا نوع نقي ولا هجين؟',en:'Quick check: is arabica a pure species or a hybrid?'};
  Q['B5-1']={ar:'التصنيف الرسمي لمكان بيضمن جودة الكوب؟',en:'Does an official designation of a place guarantee cup quality?'};
  Q['B5-2']={ar:'أقدم سجل وثائقي للمعالجة المغسولة منين؟ وليه مش بنقول «أقدم في الواقع»؟',en:'What is the oldest documentary record of washed processing, and why do we not say "oldest in reality"?'};
  Q['B5-3']={ar:'إيه الفرق بين الكراك الأول والإسقاط في حساب الـDTR؟',en:'In the DTR, what separates first crack from the drop?'};
  Q['B5-4']={ar:'فين أغلب حرائق المحمصة بتبدأ؟ وإيه اللي الاتنين متفقين عليه؟',en:'Where do most roaster fires start, and what do both sources agree on?'};

  /* ---------- module story ---------- */
  str('B5',
'<div class="story-box"><h4>📜 ليه بنفرّق بين الأسطورة والوثيقة</h4><p>حكاية كلدي حلوة، لكن أقدم نسخة مطبوعة اتلاقت من روما سنة 1671 والراعي من غير اسم، واسم «كلدي» ظهر سنة 1882. الدرس هنا إننا نحط على الشاشة اللي ثبت، ونقول بوضوح اللي لسه مستني مصدر.</p></div>',
'<div class="story-box"><h4>📜 Why we separate the legend from the document</h4><p>The Kaldi story is lovely, but the earliest printed version found is from Rome in 1671 and the herder has no name, while the name "Kaldi" turns up in 1882. The point here is to show what is established, and to say plainly what still waits for a source.</p></div>');
})();
