# Sources, licences and credits / المصادر والتراخيص

Last updated / آخر تحديث: 2026-12-05

This file records where every image, font and dataset on the site comes from, so the
academy can answer a licence question without guessing. Anything marked **unverified**
must be confirmed or replaced before the site is used commercially.

هذا الملف يسجّل مصدر كل صورة وخط وبيانات على الموقع. أي بند مكتوب عليه **غير متحقق**
لازم يتأكد أو يتغيّر قبل الاستخدام التجاري.

---

## 1. Photographs / الصور

### 1.1 Photographs in `images/` (83 files) — the owner's own generated images
These are the academy owner's own AI-generated photographs. He confirmed this on
2026-12-05 ("حط كل الصور واستخدمها صح"). They are his own work, not scraped stock, so
there is no third-party licence to clear for them.

- Served from `images/opt/`, a compressed copy of each file (max 800px wide, quality 66,
  progressive JPEG) so a phone does not download 15 MB of originals. The originals in
  `images/` stay in the repository untouched.
- Placement is recorded in `photo-map.js`: which photograph goes on which lesson header,
  module card and drinks header, and which ones appear as the inline photo strip inside a
  lesson, each with its caption in Arabic and English.
- Where no photograph fits a slot, the original SVG art in `lesson-art.js` fills it, so no
  slot is empty and nothing third-party is loaded.

### 1.2 Unsplash — no longer loaded
The site used to fall back to one Unsplash image by URL. It no longer does: every image
slot is either one of the owner's photographs or the original SVG art. No request goes to
`images.unsplash.com` at runtime.

## 2. Fonts / الخطوط

| Font | Used for | Source | Licence |
|---|---|---|---|
| Cairo | Arabic body and display | Google Fonts (`fonts.googleapis.com`) | SIL Open Font License 1.1 |
| Inter | Latin body text | Google Fonts (`fonts.googleapis.com`) | SIL Open Font License 1.1 |

Both are loaded from Google's CDN. Self-hosting them removes the third-party request
and is the recommended next step.

---

## 3. Data and generated assets / البيانات والملفات المولّدة

| Asset | Origin | Licence |
|---|---|---|
| World map on the Coffee Odyssey (`journey-map.js`) | [Natural Earth](https://www.naturalearthdata.com/) 1:110m land, projected and simplified by `build/build-journey-map.mjs` | Public domain |
| Ambient cafe sound (`toggleAmbient`) | Generated in the browser with the Web Audio API. No audio file is downloaded. | None needed (original) |
| Coffee Odyssey text and sources | Written for this project from the 40 sources listed in `journey-data.js` (object `S`) | Project content |

### 3.4 Lesson header illustrations / رسومات رؤوس الدروس

Every lesson header is an original vector illustration drawn in code in `lesson-art.js`:
no photograph, no stock art, no third-party asset. Each lesson key (for example `A1-1`)
maps deterministically to its own composition of hand-drawn SVG props — cup, portafilter,
machine, roaster drum, dripper, cupping bowl, flavour wheel, chart, coins, pitcher, sack,
leaf, route — so the same lesson always shows the same picture and two lessons never
look alike. Licence: none needed (original work in this repository). The credit line
"رسم أصلي · أكاديمية الأيادي البيضاء" is rendered inside each header.

Photographs are now the default: lesson headers, module cards, drinks headers and the
inline photo strip inside a lesson all use the owner's own images, chosen per lesson in
`photo-map.js`. The SVG art stays in the site as the fallback for any slot that has no
fitting photograph, and it still draws the Coffee Journey scenes and the story page.

---

## 4. Third-party requests the site makes / الطلبات الخارجية

1. `fonts.googleapis.com` + `fonts.gstatic.com` — fonts (section 2).

Nothing else. There is no analytics, no tracker, no ad script, and no third-party
JavaScript library. The Content-Security-Policy in `index.html` enforces this list.
