# Phase 2 — Academic Content Audit

**Project:** White Hands Academy (أكاديمية الأيادي البيضاء)
**Scope:** Academic content integrity, sources, learning objectives, question references
**Date:** 2026-10-17
**Method:** Static extraction of the shipped application source (`academy-script.js`) into an isolated VM sandbox (read-only), cross-checked against web-verified primary standards. No application behavior was changed for extraction.

> This document records **what was extracted**, **what was verified against a real document**, and **what remains for human review**. Nothing here is a claim of accreditation.

---

## 1. Content inventory (extracted, authoritative)

| Content type | Count | Source of truth in app |
|---|---|---|
| Levels (`LV`) | 3 (A/B/C) | `academy-script.js` |
| Modules (`CM`) | 9 | `academy-script.js` |
| Lessons (module entries) | 54 | `CM` → `L` |
| Lesson content blocks (`L`) | 55 keys | 54 real + orphan `A0-0` |
| Quiz items (`Q`) | 22 | `qz(...)` |
| Stories (`STORIES`) | 9 | `academy-script.js` |
| Drinks (`DRINKS`) | 19 | `academy-script.js` |
| Exam questions (`EX`) | 30 | A:10, B:10, C:10 |
| XP levels (`XP_LEVELS`) | present | `academy-script.js` |
| Badges (`BADGE_DEFS`) | present | `academy-script.js` |
| AI knowledge entries (`AI.kb`) | 20 | `academy-script.js` |

**Known orphan:** the lesson key `A0-0` exists in `L` but is not referenced by any module in `CM`. It is deliberately excluded from learning-objective coverage (see §5).

---

## 2. Source registry (`data/academic-sources.json`)

15 sources. Every source carries a URL, type, access date, the claims it supports, and a verification status.

| ID | Organization | Type | Status |
|---|---|---|---|
| `SRC-SCAA-WATER` | SCA / formerly SCAA | official_standard | verified |
| `SRC-SCA-GOLDEN-CUP` | SCA | official_standard | verified |
| `SRC-SCA-STD-310` | SCA | official_standard | verified |
| `SRC-SCA-CUPPING` | SCA | official_standard | verified |
| `SRC-SCA-CVA` | SCA | official_standard | verified |
| `SRC-SCA-ESPRESSO-DEF` | SCA (25 Magazine reprint) | technical_document | verified |
| `SRC-ILLY-ESPRESSO` | illycaffè | technical_document | verified |
| `SRC-EXPERTCAFE-ESPRESSO` | Expert Cafe | educational_reference | verified |
| `SRC-ROEST-FIRSTCRACK` | ROEST | educational_reference | verified |
| `SRC-EXPERTCAFE-FIRSTCRACK` | Expert Cafe | educational_reference | verified |
| `SRC-SONGER-ROAST` | Songer / Tasting Coffee | technical_document | verified |
| `SRC-FEBVAY-ROAST` | Febvay & This (2021) | scientific_paper | verified |
| `SRC-FDA-CAFFEINE` | U.S. FDA | official_standard | verified |
| `SRC-MAYO-CAFFEINE` | Mayo Clinic | educational_reference | verified |
| `SRC-TANDF-ARABICA-CAFFEINE` | J. Env. Sci. Health B (2022) | scientific_paper | verified |

---

## 3. Claims registry (`data/academic-claims.json`)

32 claims. **24 verified**, **8 `needs_review`**.

### 3.1 Verified (source-backed)

Brewing water (SCA water standard): TDS target 150 / range 75–250 mg/L; calcium hardness target 68 / range 17–85; alkalinity ~40; pH target 7.0 / range 6.5–7.5; chlorine 0; sodium ~10.

Extraction / strength: Golden Cup extraction yield 18–22%; brew strength 1.15–1.35% (11.5–13.5 g/L); ratio 55 g/L ±10%; SCA Std 310-2021 strength 1.15–1.55% (filter brewers).

Espresso: ~9 bar; water 90.5–96 °C (practice 92–96 °C); 25–30 s; 1:2 ratio; single dose 7–9 g.

Caffeine: ≤400 mg/day safe for most healthy adults (FDA/EFSA); 30 ml espresso ≈ 63 mg (Mayo).

Roasting: first crack ~196–205 °C; drying stage ends ~160 °C; roast range ~160–250 °C; second crack ~230 °C; DTR ~20% common target.

Sensory: SCA cupping attributes and 100-point scoring; Specialty Grade = Final Score ≥ 80.

### 3.2 `needs_review` (kept as taught, not deleted)

| Claim ID | Value as taught | Why flagged |
|---|---|---|
| `CLM-ESP-GRIND` | espresso grind 200–350 µm | widely taught; no single standardized SCA numeric value located |
| `CLM-CAFE-ARABICA` | arabica caffeine 1.2–1.5% | band is commonly cited but not pinned to one document |
| `CLM-CAFE-ROBUSTA` | robusta caffeine 2.2–2.7% | robusta > arabica is verified, exact band not pinned |
| `CLM-CUPPING-TIME` | wait 8–15 min | SCA breaks the crust ~4 min; this is a teaching simplification |
| `CLM-MILK-TEMP` | 55–65 °C | industry practice; no single SCA numeric standard located |
| `CLM-CAPP-RATIO` | cappuccino 1:1:1 | traditional convention varies (1:1:1 vs 1:2:1) |
| `CLM-FIRST-COFFEEHOUSE` | Mecca, early 16th c. | historically contested (Mecca / Cairo / Damascus / Constantinople 1554) |
| `CLM-SPECIES-SHARE` | arabica 60–70% / robusta 30–40% | broadly accepted; exact year-specific share not verified against ICO |

---

## 4. Question enrichment (`data/question-enrichment.json`)

An **independent, ID-linked layer** — it does not duplicate or replace the in-app questions, so there is a single source of truth for question text/answers.

- 52 entries = 22 quiz (`QZ-<key>`) + 30 exam (`EX-<level>-<index>`).
- Each entry links to a learning objective, an optional claim/source, and carries a bilingual explanation.
- **6 verified** (answers backed by a source): `QZ-A2-0`, `QZ-B2-0`, `QZ-C1-2`, `EX-A-2`, `EX-B-2`, `EX-C-1`.
- **46 `needs_review`** (conceptual/teaching answers that are reasonable but not independently standardized).

---

## 5. Learning objectives (`data/learning-objectives.json`)

- **54 objectives**, one per real lesson (`A1-0` … `C3-4`); IDs are `LO-<lessonId>`.
- Each objective has AR + EN text, an assessment linkage (quiz/exam question IDs), and a `needs_review` status by default.
- Coverage is enforced by `content-gate.js`: every non-orphan lesson has ≥1 objective, and every listed question ID exists.

---

## 6. Conflicts found and resolved

### 6.1 TDS conflation (water ppm vs brew strength %)

The app used `1.2-1.5%` both as a **brewing-water TDS-like figure** and as **brew strength**, and stated water TDS in three inconsistent ways.

**Resolved (source-backed edits to `academy-script.js`):**

| Location | Before | After |
|---|---|---|
| `L['A2-2']` AR/EN | `TDS 1.2-1.5% للقهوة المقطرة` / `1.2-1.5% TDS for drip coffee` | `قوة استخلاص 1.15-1.35%` / `1.15-1.35% brew strength` |
| `L['B2-1']` AR/EN | `1.2-1.5%` | `قوة الاستخلاص … 1.15-1.35%` |
| `L['B3-1']` AR/EN | `قهوة مقطرة: 1.2-1.5% TDS` | `قهوة مقطرة: 1.15-1.35% TDS` |
| `L['B2-2']` AR/EN | `TDS 150-175 ppm` | `TDS قريب من 150 ppm` |
| `AI.kb` water entry | `TDS مثالي: 100-150ppm` | `TDS مثالي: 150ppm (المدى المقبول 75-250ppm)` |

These edits are guarded by `content-gate.js` section H.

### 6.2 Not changed (documented for human review)

- `L['B2-0']` states hardness **60–120 ppm** and alkalinity **40–80 ppm**. The verified SCAA chart gives hardness target 68 / range 17–85 and alkalinity ~40. Because the app value may reflect a legitimate practical range and Phase 2 forbids science changes without certainty, it was **left as-is** and flagged here (`needs_review`). See §7.
- Per-method water tables in `L['B2-3']` / `L['B2-4']` / `L['B2-5']` are practical recommendations and were left unchanged.
- The app teaches the legacy SCA **2004** cupping protocol; SCA adopted the **CVA** standards in 2024. Flagged for future update (source `SRC-SCA-CVA`).

---

## 7. Items requiring human decision

1. **Water hardness/alkalinity wording** (`L['B2-0']`) — align to the SCAA chart (68 / 17–85; ~40) or keep the practical 60–120 / 40–80 and label it explicitly as a practical recommendation?
2. **Cupping protocol version** — migrate lessons to SCA CVA (2024) or keep the legacy 2004 form and note it?
3. **`needs_review` claims above** — keep as taught (recommended, since they are common industry teaching), or soften/mark them in the UI?
4. **Orphan lesson `A0-0`** — dead content key; remove in a later cleanup or map to a module?
5. **Exam/pass threshold** — currently 7/10 passes a level while `true_master` needs 10/10; confirm this is intended pedagogy.

---

## 8. Methodology & limitations

- **Extracted** values come directly from the shipped source via a VM sandbox (read-only).
- **Verified** values were checked against the actual documents listed in §2 this session.
- **Assumed**: engine-generated objectives/explanations and any `needs_review` item are *not* evidence of scientific correctness.
- Automated checks validate **structure and consistency**, never scientific truth. Passing tests ≠ correct science.
