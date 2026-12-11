# الحلقة الأولى: ستوري بورد للتوليد في Flow

الستايل: كرتون مسطح 2D (flat cartoon)، خطوط واضحة وتلوين مسطح، باليت كريمي/ذهبي/بني قهوة.
الراعي في الورقة عمره ١٥–١٦ سنة (طويل، كتف عريض، ملامح أنضج، وشه حالق نضيف من غير شنب). المرجع الوحيد لأي مشهد فيه الراعي: `sheet-herder-v3.png`. وللراهب: `sheet-monk-cartoon.png`.
كل لقطة تُولَّد بـ Ingredients والصورتين كمرجع، ١٦:٩، ٨ ثواني، Veo 3.1 Lite.

المجموع: ٦ لقطات × ٦–٨ ثواني = ٤١ ثانية (داخل حدود ٣٥–٤٥).

---

## لقطة ١ — الماعز بتقفز (٧ ثواني)

**الصورة:** `shot1-goats-v3.png`
**الكاميرا:** تتبع يمين مع جري الولد، سرعة متوسطة.
**الصوت:** «الماعز جرت، والولد جري وراها.»

**Flow prompt:**
> Flat 2D cartoon animation, bold clean outlines, flat colour fills. The Ethiopian boy from the reference runs downhill at golden dusk chasing three goats that leap and buck through a wild coffee shrub, red cherries scattering, dust puffing from his bare feet, terraced hills and low mist behind. Camera tracks right with the boy. Characters keep exactly the reference face, dark brown skin, cream shawl with red stripe, wooden staff. No text.

## لقطة ٢ — بيقطف الحبّات (٦ ثواني)

**الصورة:** `shot2-cherries-v3.png`
**الكاميرا:** زوم داخل بطيء (push-in) على إيده ووشه.
**الصوت:** «لقى حبّات حمرا… والماعز بتاكلها.»

**Flow prompt:**
> Flat 2D cartoon animation. Close on the boy from the reference kneeling beside a wild coffee shrub, holding a handful of red cherries up to his face with wide curious eyes, a goat pushing its head into the shrub and eating the cherries beside him. Slow push-in. Same face, dark brown skin, cream shawl with red stripe. No text.

## لقطة ٣ — جري للدير (٧ ثواني)

**الصورة:** `shot3-road-v4.png`
**الكاميرا:** رفع/كرين لأعلى مع الجري، الدير بيظهر في التلة.
**الصوت:** «شالها وجري للدير.»

**Flow prompt:**
> Flat 2D cartoon animation. The boy from the reference runs barefoot up a stone mountain path with a few red cherries in his fist, a stone monastery with a cross on the ridge above him, dawn light, mist in the valley, birds crossing the sky. Camera cranes up and follows him. Same face, dark brown skin, cream shawl with red stripe, wooden staff, bare feet. No text.

## لقطة ٤ — باب الدير (٧ ثواني)

**الصورة:** `shot4-monk-v3.png`
**الكاميرا:** ثابتة، ضوء القنديل بيرفّ، زوم بسيط جدًا داخل.
**الصوت:** «الراهب شاف الحبّة في إيده، وسحبه لجوه.»

**Flow prompt:**
> Flat 2D cartoon animation. Night at a monastery door: the boy from the reference holds out a handful of red cherries to the elderly monk from the monk reference, who leans down with a clay oil lamp between them, the flame flickering on both faces, then the monk's hand closes on the boy's shoulder and draws him inside. Very slow push-in. Same faces, dark brown skin, monk's white beard and black robe. No text.

## لقطة ٥ — الرهبان والحوار (٧ ثواني)

**الصورة:** `shot5-monks-v2.png`
**الكاميرا:** بان أفقي على الوشوش، يقف على اللي بيرمي الحبّات.
**الصوت:** «الرهبان اختلفوا… وفي واحد رمى الحبّات في النار.»

**Flow prompt:**
> Flat 2D cartoon animation. Inside a stone monastery room at night, four monks in black robes argue around a low table with a clay lamp, the boy from the reference stands small at the edge; one monk snatches the cherries and throws them into the fire, sparks rising. Camera pans across the faces and stops on the fire. Same characters as the reference sheets. No text.

## لقطة ٦ — الرماد وأول شرب (٧ ثواني)

**الصورة:** `shot6-ashes-v2.png`
**الكاميرا:** دولي داخل بطيء على الفنجان، ويقف على عين الراهب.
**الصوت:** «الصبح، لقوا في الرماد حاجة سودا. سحقوها، صبّوا عليها مية… وشربوا. وعين الراهب فتحت.»

**Flow prompt:**
> Flat 2D cartoon animation. Morning light in a stone room: the boy from the reference pulls dark roasted beans out of the ashes with a stick, the monk crushes them in a clay bowl and pours water over them into a small clay cup, steam rises, the monk drinks and his eyes open wide in astonishment. Slow dolly in on the cup, cut to the monk's face. Same characters as the reference sheets. No text.

---

## ملاحظات تنفيذية

- كل لقطة ٨ ثواني في Flow، والقص في المونتاج عند ٦–٧ ثواني حسب السكتة في الصوت.
- ممنوع أي نص أو لوجو داخل اللقطات.
- لو Flow غيّر لون البشرة أو الهدوم: أعد التوليد بنفس الـIngredients مع إضافة «keep the exact face and skin tone of the reference» في أول البرومبت.
- الوش في كل اللقطات حالق نضيف، من غير شنب ولا دقن، زي ورقة الشخصية.
