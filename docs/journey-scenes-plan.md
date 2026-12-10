# Journey rebuild: ~30 scenes, suspense first

Rule for every scene: it ends on a hook. An open question, a danger, a decision,
or a surprise. The reader taps Next because they cannot leave it there. Vary the
rhythm: a tense scene followed by a calm one, a question followed by an answer.
People get names and roles. Sources stay behind the Source toggle.

Rail: grouped into chapters so 30 stops never look crowded.
Chapters: Kafa, Yemen, Mecca-Cairo, Istanbul, Europe, New World, Today.

## First five scenes (preview milestone)

### 1. Kafa, the goats (legend)
AR: في هضبة إثيوبية، راعٍ صغير رأى ماعزه تنطّ بعد حبّات حمراء. توقّف ينظر... ثم لاحظ شيئًا آخر: الماعز لم تنم تلك الليلة.
EN: On an Ethiopian slope a young goatherd watched his goats leap after red berries. He stopped to look, then noticed something else: the goats did not sleep that night.
Hook: why would a herd stay awake?
Image: goats at dusk, goatherd in frame, one goat staring at the viewer.

### 2. The monastery (legend)
AR: حمل الحبّات إلى رهبان الدير. قالوا له: لا نعرفها. لكن الراهب الأكبر كان يعرف شيئًا عن السهر، وأخذه aside.
EN: He carried the berries to the monks. They did not know them. But the eldest monk knew something about staying awake, and took him aside.
Hook: what did the monk want with a boy and a handful of berries?
Image: monastery door, the elder monk's hand on the boy's shoulder, faces readable.

### 3. The fire (legend)
AR: رموها في النار لتختفي. فخرج عبير لم يشمّه أحد قبل ذلك. وفي الصباح، كان في الرماد شيء أسود ما زال يشمّ.
EN: They threw them into the fire to make them disappear. A scent rose that no one had smelled before. In the morning, something black in the ashes still smelled of it.
Hook: nobody dared touch it. Except one.
Image: embers, blackened beans in the ash, a hand reaching.

### 4. The first cup (legend)
AR: سحقوها، وصبّوا عليها الماء في إناء طين، وشربوا. لم يعرفوا ماذا يسمّونه. لكن الحكاية نفسها لم تُكتب إلا سنة ١٦٧١ — فمن رواها كل هذه القرون؟
EN: They crushed it, poured water over it in a clay pot, and drank. They had no name for it. The tale itself was not written down until 1671, so who carried it for all those centuries?
Hook: the story has no author, and that is the strangest part.
Image: clay pot, steam, two hands, first cup.

### 5. Yemen, the night that changed everything
AR: في ليل اليمن، احتاج أناس إلى أن يبقوا مستيقظين حتى الفجر. وجدوا شرابًا يفعل ذلك. وبعد سنوات قليلة، صار في المدينة مكان اسمه المقهى — وهناك بدأ الخطر.
EN: In a Yemeni night, people needed to stay awake until dawn. They found a drink that did it. A few years later the city had a place called the coffeehouse, and that is where the danger started.
Hook: a drink that keeps you awake is a drink that lets you talk all night.
Image: night gathering, oil lamp, faces in conversation.

## Remaining stations to script
Mocha (the port that named the bean), Mecca 1511 (the ban), Cairo (the argument reaches
the capital), Istanbul 1554 (coffeehouses as public opinion), Venice (the first cafés,
sources disagree), London 1652-1675 (penny universities, the royal ban), Vienna 1683
(the siege and the legend), Java 1696, Brazil 1727, Bezzera 1901, Gaggia 1948,
third wave, today. Each needs a hook, not a date.

## Episodes (YouTube): 3-4 adjacent scenes per episode

The channel is @luccaacademy. Every scene carries an `ep` field (episode number)
and every episode needs a title, a complete arc (open with the hook, close on a
turn), and a 60-90 second runtime. Scene data therefore groups like this:

| Episode | Scenes | Arc |
|---|---|---|
| 1. A goat, a boy, a fire | 1-4 (Kafa) | discovery -> the first cup |
| 2. The night that changed a city | 5-8 (Yemen, Mocha) | the drink that keeps you awake -> the port |
| 3. Coffee becomes a crime | 9-12 (Mecca, Cairo) | the ban -> the argument that travels |
| 4. The house of talk | 13-16 (Istanbul) | coffeehouses as public opinion |
| 5. Europe opens a door | 17-20 (Venice, London) | the first cafes -> the royal ban |
| 6. Sacks after the siege | 21-24 (Vienna, Java) | legend versus record -> the colony crop |
| 7. The machine | 25-28 (Brazil, Bezzera, Gaggia) | the crop -> pressure -> crema |
| 8. Today | 29-30 (third wave, now) | the cup you are holding |

For each episode the deliverables are:
1. `journey.html` scenes (image, one line, hook, source, ep number).
2. An Arabic voice-over script: 60-90 seconds, written to the scenes, one
   paragraph per scene, marked where the cut falls on a pause.
3. A shot list for the edit: per scene, camera move (slow zoom in / pan left /
   hold), transition (dissolve 0.6s), and the music cue.

Ahmed records the voice-over; the edit is assembled from the scene images with
slow Ken Burns moves, so the scenes must be full-bleed and high resolution.
