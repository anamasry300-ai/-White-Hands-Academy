/* Unit 4 — Cafe management (module B6). Method lessons: the numbers come from the learner's own cafe,
   never from us. A source link appears only where a source was read; everything else says so. */
(function(){
  var U={
    ILLY:['https://www.illy.com/content/dam/channels/website/professional/usa/professional-standtogether/Espresso-Preparation-Guide-Beans_5-2020.pdf','illy — Espresso Preparation Guide (professional, 2020)']
  };
  function src(keys,ar){
    return '<div class="u2-src"><b>'+(ar?'📖 المصدر:':'📖 Source:')+'</b> '+keys.map(function(k){
      return '<a href="'+U[k][0]+'" target="_blank" rel="noopener noreferrer">'+U[k][1]+'</a>';
    }).join(' · ')+'</div>';
  }
  function tag(kind,txt){ return '<div class="u2-tag u2-tag-'+kind+'">'+txt+'</div>'; }
  function img(key,cap){ return '<div class="img-c"><img src="'+photo(key)+'" alt="" loading="lazy"><div class="cap">'+cap+'</div></div>'; }
  function lab(w){ return '<div class="u2-lab" data-widget="'+w+'"></div>'; }

  /* ================= 4.1 Costing a drink ================= */
  L['B6-0']={
    ar:
'<h3>🧮 تكلفة الكوب من أرقامك انت</h3>'+
'<p>سعر الكوب بيتبني من تكلفته، والتكلفة بتتحسب من <strong>أربع مدخلات</strong>: <strong>تكلفة الجرعة</strong> (سعر كيس البن ÷ وزنه × جرعة الكوب)، و<strong>الحليب</strong> (سعر اللتر × كمية الكوب)، و<strong>الكوب والغطاء</strong>، و<strong>وقت العمالة</strong> (أجر الساعة ÷ 3600 × ثواني تحضير الكوب).</p>'+
img('u4_cost_flatlay','🧾 ميزان وجرعة وحليب وأكواب ودفتر وآلة حاسبة — الصورة مولّدة بالذكاء الاصطناعي')+
'<h3>🚫 مفيش «نسبة تكلفة نموذجية» هنا</h3>'+
'<p>الدرس ده مش بينشر سعر بن ولا أجر ولا إيجار، لأن كلهم محليين وبيتغيروا. الأرقام كلها بتدخلها انت من فواتيرك وعروض الموردين. ومفيش رقم «طبيعي» لنسبة التكلفة بنقدمه كمعيار.</p>'+
tag('def','منهج حساب، مش أرقام سوق')+
'<h3>📐 هامش الربح ≠ نسبة الزيادة</h3>'+
'<p>لو التكلفة 10 والسعر 20، الهامش على السعر <strong>50%</strong> (الربح ÷ السعر) لكن الزيادة على التكلفة <strong>100%</strong>. اتفق مع نفسك على أنهي واحد بتستخدم. الآلة تحت بتستخدم <strong>الهامش على السعر</strong>: السعر = التكلفة ÷ (1 − الهامش). و<strong>سعر التعادل</strong> هو التكلفة نفسها: تحته بتخسر على كل كوب.</p>'+
'<h3>⚠️ اللي مش بتحسبه بيتحسب عليك</h3>'+
'<p>الحاسبة تحت بتحذّرك لو رقم ناقص. وفيه خانة «هدر وتكاليف ثابتة لكل كوب» عشان تدخل نصيب الكوب من الإيجار والكهرباء والهدر لو عايز. لو سبتها فاضية، الحاسبة تقولك إن النتيجة دي <strong>مش شاملة</strong> التكاليف دي.</p>'+
lab('cost'),
    en:
'<h3>🧮 Cost per cup, from your own numbers</h3>'+
'<p>A cup\'s price is built from its cost, and the cost comes from <strong>four inputs</strong>: <strong>the dose</strong> (bag price ÷ bag weight × dose per cup), <strong>milk</strong> (price per litre × amount per cup), <strong>cup and lid</strong>, and <strong>labour time</strong> (hourly wage ÷ 3600 × seconds to make the cup).</p>'+
img('u4_cost_flatlay','🧾 A scale, a dose, milk, cups, a notebook and a calculator — an AI-generated illustration')+
'<h3>🚫 No "typical cost percentage" here</h3>'+
'<p>This lesson publishes no bean price, wage or rent, because all of them are local and change. You enter every number from your own invoices and supplier quotes. We offer no "normal" cost percentage as a standard.</p>'+
tag('def','A method of calculation, not market numbers')+
'<h3>📐 Margin is not markup</h3>'+
'<p>If the cost is 10 and the price is 20, the margin on price is <strong>50%</strong> (profit ÷ price) but the markup on cost is <strong>100%</strong>. Decide which one you use. The calculator below uses <strong>margin on price</strong>: price = cost ÷ (1 − margin). The <strong>break-even price</strong> is the cost itself: below it you lose on every cup.</p>'+
'<h3>⚠️ What you do not count gets counted against you</h3>'+
'<p>The calculator warns you when a number is missing. It also has a field for "waste and fixed cost per cup", so you can enter a cup\'s share of rent, power and waste if you want. If you leave it empty, the calculator tells you the result <strong>does not include</strong> those costs.</p>'+
lab('cost')
  };

  /* ================= 4.2 Equipment and maintenance ================= */
  L['B6-1']={
    ar:
'<h3>🔧 سجل ماكينة يقبله الفني</h3>'+
'<p>الماكينة بتتصلّح بالسجل، مش بالذاكرة. لما الفني يسأل «آخر مرة اتغيّر إيه؟» وعندك تاريخ، وفّرت ساعة. السجل بيكون <strong>بنود</strong> كل واحد ليه: اسمه، وكل كام يوم، وآخر مرة اتعمل.</p>'+
img('u4_machine_log','🧽 تنظيف رأس المجموعة بالفرشاة وسجل صيانة معلّق — الصورة مولّدة بالذكاء الاصطناعي')+
'<h3>🧼 العادات اللي بتتعمل مع كل شوت</h3>'+
'<p>دليل illy المهني بيحدد عادات بتتكرر مع التحضير: <strong>تفريغ الماء من الجروب 1–2 ثانية</strong> قبل إدخال البورتافلتر، <strong>تنضيف حافة البورتافلتر بالفرشاة</strong>، <strong>التخلص من البن المستهلك فورًا</strong> ومسح البقايا، <strong>إبريق نضيف وحليب بارد طازج</strong>، وبعد التبخير <strong>تفريغ وتنضيف عصا البخار بقماشة معقّمة مخصصة</strong> للغرض ده بس. دي عادات تشغيل، مش جدول صيانة.</p>'+
src(['ILLY'],true)+
'<h3>🗓️ مواعيد الصيانة؟ من الشركة المصنّعة</h3>'+
'<p>مواعيد التنظيف العميق وإزالة الترسبات (descale) وتغيير الفلتر بتختلف من ماكينة لماكينة. الدرس مش بيقول رقم عام. اقرأ جدول <strong>شركة ماكينتك</strong>، اكتبه في السجل تحت كأنه بندك، وسجّل لما تتعمل.</p>'+
tag('pending','مستني مصدر — متى يتدخل الفني بدل الباريستا (descale) ومواعيد الخدمة')+
'<p>لحد ما نقرأ دليل خدمة مصنّع، ما بنقولش إيه اللي الباريستا يعمله بنفسه وإيه اللي للفني.</p>'+
'<h3>🟥 لوحة صيانة بتحمرّ لما يفوتك بند</h3>'+
'<p>ضيف بند، اكتب الفاصل بالأيام (من دليل الشركة)، وآخر مرة اتعمل. اللوحة بتحمرّ لما يعدّي الميعاد. السجل بيتخزن على جهازك بس.</p>'+
lab('maint'),
    en:
'<h3>🔧 A machine log a technician would accept</h3>'+
'<p>A machine gets fixed by its log, not by memory. When the technician asks "what was last changed?" and you have a date, you have saved an hour. A log is a set of <strong>items</strong>, each with a name, how many days between, and when it was last done.</p>'+
img('u4_machine_log','🧽 Brushing a group head, with a maintenance log hanging beside — an AI-generated illustration')+
'<h3>🧼 Habits that repeat with every shot</h3>'+
'<p>illy\'s professional guide sets out habits that repeat with preparation: <strong>purge water through the group 1–2 seconds</strong> before inserting the filterholder, <strong>wipe the filterholder rim with a brush</strong>, <strong>discard spent grounds immediately</strong> and wipe out residue, <strong>a clean pitcher and fresh cold milk</strong>, and after steaming <strong>purge and wipe the wand with a dedicated sanitised cloth</strong> used only for that. These are working habits, not a maintenance schedule.</p>'+
src(['ILLY'],false)+
'<h3>🗓️ Service intervals? From the maker</h3>'+
'<p>Deep-cleaning, descaling and filter-change intervals differ from machine to machine. This lesson states no general number. Read <strong>your machine maker\'s</strong> schedule, write it into the log below as your own item, and record when it is done.</p>'+
tag('pending','Waiting for a source — when a technician, not the barista, does a descale, and service intervals')+
'<p>Until we read a maker\'s service manual, we do not say what the barista does and what is the technician\'s job.</p>'+
'<h3>🟥 A board that turns red when an item is overdue</h3>'+
'<p>Add an item, enter the interval in days (from the maker\'s guide) and when it was last done. The board turns red once it is overdue. The log is stored on your device only.</p>'+
lab('maint')
  };

  /* ================= 4.3 Menu and workflow ================= */
  L['B6-2']={
    ar:
'<h3>🍽️ منيو البار يقدر يطلّعه وقت الذروة</h3>'+
'<p>المنيو الطويل بيتكسب على الورق وبيتخسر على البار. السؤال مش «عدد المشروبات»، السؤال <strong>كام محطة بيعدّي عليها كل مشروب</strong> (طاحونة، ماكينة، ثلاجة حليب، منصة التسليم)، وفين <strong>المحطة اللي الكل رايح عليها</strong>. المحطة دي هي اللي هيتكوّن عندها الطابور.</p>'+
img('u4_bar_layout','🗺️ بار مرتّب حسب مسار الشغل — الصورة مولّدة بالذكاء الاصطناعي')+
'<h3>✂️ إيه اللي تقطعه</h3>'+
'<p>قاعدة عملية: مشروب بيضيف محطة جديدة أو بيعدّي على المحطة المزدحمة من غير ما يزوّد قيمة واضحة للمنيو، هو أول مرشّح للحذف. الدرس بيعلّمك تحدد الاختناق، مش بيعطيك رقم.</p>'+
tag('def','منهج، مش أرقام إنتاجية')+
'<p>ملاحظة ربطناها بدروس سابقة في الموقع: نسب الحليب ودرجات الحرارة نقطة بداية شائعة وبتختلف من مقهى لمقهى. مفيش هنا «عدد كباية في الساعة» كمعيار.</p>'+
'<h3>🧩 جرّب ترتيب البار</h3>'+
'<p>حط المحطات الخمس في الصف، واختار عدد الباريستا. الصفحة بتحسب <strong>خطوات المحطات</strong> لمشروب لاتيه ومشروب فلتر، وبتنبّهك لو فيه تعارض عند الطاحونة.</p>'+
lab('bar'),
    en:
'<h3>🍽️ A menu the bar can actually deliver at peak</h3>'+
'<p>A long menu wins on paper and loses on the bar. The question is not "how many drinks", it is <strong>how many stations each drink touches</strong> (grinder, machine, milk fridge, handoff), and where <strong>the station everyone needs</strong> is. That station is where the queue forms.</p>'+
img('u4_bar_layout','🗺️ A bar laid out along the work flow — an AI-generated illustration')+
'<h3>✂️ What to cut</h3>'+
'<p>A working rule: a drink that adds a new station, or goes through the crowded one, without adding clear value to the menu is the first candidate to cut. The lesson teaches you to find the bottleneck, not to hand you a number.</p>'+
tag('def','A method, not throughput numbers')+
'<p>A note tied to earlier lessons on this site: milk ratios and temperatures are a common starting point and vary by cafe. There is no "cups per hour" standard here.</p>'+
'<h3>🧩 Try a bar layout</h3>'+
'<p>Put the five stations in the row, and choose the number of baristas. The page counts <strong>station steps</strong> for a latte and a filter drink, and flags a collision at the grinder.</p>'+
lab('bar')
  };

  /* ================= 4.4 Records, staff and the first month ================= */
  L['B6-3']={
    ar:
'<h3>🗂️ افتح بورق، مش بإحساس</h3>'+
'<p>أول شهر في مقهى جديد أهم حاجة فيه مش الربح، هي <strong>الورق</strong>. اللي بتسجّله يوميًا: <strong>المبيعات حسب المشروب</strong>، و<strong>الهدر</strong>، و<strong>الصيانة</strong>، و<strong>الشكاوى</strong>. وكل أسبوع: راجع الأربعة دول مع بعض.</p>'+
img('u4_first_month','📋 مالك مقهى بيراجع سجلات اليوم — الصورة مولّدة بالذكاء الاصطناعي')+
'<h3>🤝 تسليم الوردية</h3>'+
'<p>ورقة تسليم الوردية بتجاوب على أربعة أسئلة: إيه اللي اتعمل؟ إيه اللي ناقص؟ إيه اللي اتعطّل؟ وإيه اللي لازم الوردية الجاية تعرفه؟ مفيش نموذج رسمي بنفرضه، الشكل شكلك.</p>'+
tag('def','منهج، مفيش أرقام ولا توقعات')+
'<h3>🚫 مفيش توقعات هنا</h3>'+
'<p>لوحة أول شهر تحت <strong>بتلخّص اللي دخّلته بس</strong>. لو يوم ناقص هتشوفه فاضي، ومش هتحسب متوسط وتحطه مكانه.</p>'+
'<h3>🟩 لوحة أول شهر</h3>'+
'<p>ظلّل كل يوم بالسجلات الأربعة. الصفحة تعرض الأيام الناقصة. البيانات في جهازك بس.</p>'+
lab('month'),
    en:
'<h3>🗂️ Open with a paper trail, not a feeling</h3>'+
'<p>In the first month of a new cafe the most important thing is not profit, it is <strong>the records</strong>. What to record daily: <strong>sales by drink</strong>, <strong>waste</strong>, <strong>maintenance</strong> and <strong>complaints</strong>. Every week: review those four together.</p>'+
img('u4_first_month','📋 A cafe owner reviewing the day\'s records — an AI-generated illustration')+
'<h3>🤝 Shift handover</h3>'+
'<p>A handover note answers four questions: what was done, what is short, what broke, and what the next shift must know. We impose no official form. The format is yours.</p>'+
tag('def','A method, with no figures or projections')+
'<h3>🚫 No projections here</h3>'+
'<p>The first-month board below <strong>only summarises what you enter</strong>. A missing day shows as empty, and the page does not fill it with an average.</p>'+
'<h3>🟩 The first-month board</h3>'+
'<p>Tick each day with the four records. The page shows the days with missing records. The data stays on your device.</p>'+
lab('month')
  };

  Q['B6-0']={ar:'ليه الهامش على السعر مش هو نسبة الزيادة على التكلفة؟',en:'Why is margin on price not the same as markup on cost?'};
  Q['B6-1']={ar:'إيه اللي بتكتبه في سجل الصيانة، ومنين بتجيب الفاصل الزمني؟',en:'What goes into a maintenance log, and where does the interval come from?'};
  Q['B6-2']={ar:'إزاي تعرف إن مشروب بيعمل اختناق على البار؟',en:'How do you tell a drink is creating a bottleneck at the bar?'};
  Q['B6-3']={ar:'إيه الأربع سجلات اللي بتتسجل كل يوم؟',en:'Which four records are kept every day?'};

  str('B6',
'<div class="story-box"><h4>📜 ليه الوحدة دي مفيهاش أرقام سوق</h4><p>الأجر والإيجار وسعر البن بيختلفوا من مدينة لمدينة ومن شهر لشهر. أي رقم ننشره هنا هيبقى غلط على مقهى حد. فبدل الرقم بنديك الطريقة، وانت تحط أرقامك.</p></div>',
'<div class="story-box"><h4>📜 Why this unit carries no market numbers</h4><p>Wages, rent and the price of coffee differ from city to city and month to month. Any figure we published here would be wrong for someone\'s cafe. So instead of a number, we give you the method, and you put in yours.</p></div>');
})();
