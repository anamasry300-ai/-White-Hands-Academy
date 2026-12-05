# Sources, licences and credits / المصادر والتراخيص

Last updated / آخر تحديث: 2026-12-05

This file records where every image, font and dataset on the site comes from, so the
academy can answer a licence question without guessing. Anything marked **unverified**
must be confirmed or replaced before the site is used commercially.

هذا الملف يسجّل مصدر كل صورة وخط وبيانات على الموقع. أي بند مكتوب عليه **غير متحقق**
لازم يتأكد أو يتغيّر قبل الاستخدام التجاري.

---

## 1. Photographs / الصور

### 1.1 Local files in `images/` (83 files) — **unverified, not displayed anywhere in the app**
No source, photographer or licence is recorded anywhere in the repository for these
files. They were added before this record existed.

- **Action needed from the owner:** either supply the original source (Unsplash /
  Pexels / paid stock receipt / his own camera), or replace them.
- Until then they are listed here as **unverified** and should not be presented as
  licensed material.

### 1.2 Unsplash (loaded by URL, 1 image) — **verified licence**
`photo-1509042239860-f550ce710b93` is loaded from `images.unsplash.com` as the fallback
image for lesson covers and as the social-preview image.

- Licence: [Unsplash License](https://unsplash.com/license) — free to use, including
  commercially, no permission needed. Attribution appreciated, not required.
- Note: the site hotlinks Unsplash. If the site must work offline or without third-party
  requests, download the file and record it here.

---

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

Inline figures inside lesson bodies used to load `images/*.jpg`. They are now drawn by the
same art system: every inline figure is an original SVG data-URI built by `lesson-art.js`,
and nothing in the app requests an image file at runtime. Verified by watching network
requests on the home, curriculum, module and lesson screens: zero requests to `images/`
or to any stock photo host. The 83 files in `images/` still sit in the repository and are
still **unverified** for licence, but no screen displays them; see section 1.

---

## 4. Third-party requests the site makes / الطلبات الخارجية

1. `fonts.googleapis.com` + `fonts.gstatic.com` — fonts (section 2).
2. `images.unsplash.com` — one fallback image (section 1.2).

Nothing else. There is no analytics, no tracker, no ad script, and no third-party
JavaScript library. The Content-Security-Policy in `index.html` enforces this list.
