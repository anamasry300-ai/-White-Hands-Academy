/* content-gate.js — Phase 2 content-integrity gate (offline, no deps)
 *
 * Validates the academic-content registries in data/ against the real
 * application source (academy-script.js). Exits non-zero on any failure.
 *
 * Run: node content-gate.js
 */
const vm = require('vm');
const fs = require('fs');
const path = require('path');

const BASE = __dirname;
const SCRIPT = path.join(BASE, 'academy-script.js');
const DATA = path.join(BASE, 'data');

const failures = [];
let passed = 0;
function check(cond, msg) {
  if (cond) { passed++; }
  else { failures.push(msg); console.log('  FAIL ' + msg); }
}
function eq(a, b, msg) { check(a === b, msg + ' [' + JSON.stringify(a) + ' !== ' + JSON.stringify(b) + ']'); }

/* ---- 0. Load registries ---- */
function loadJson(name) {
  const p = path.join(DATA, name);
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); }
  catch (e) { failures.push('cannot parse ' + name + ': ' + e.message); return null; }
}
const sources = loadJson('academic-sources.json');
const claims = loadJson('academic-claims.json');
const objectives = loadJson('learning-objectives.json');
const enrichment = loadJson('question-enrichment.json');

/* ---- Load app source in stubbed browser ---- */
function createFakeElement(tag) {
  return {
    id: '', tagName: String(tag || 'div').toUpperCase(), innerHTML: '', textContent: '',
    style: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    appendChild(c) { return c; }, insertBefore(c) { return c; }, remove() {},
    insertAdjacentHTML() {},
    querySelector() { return null; }, querySelectorAll() { return []; },
    addEventListener() {}, focus() {},
    getContext() { return new Proxy({}, { get(t,k){ if(k in t) return t[k]; return ()=>{}; }, set(t,k,v){ t[k]=v; return true; } }); },
    width: 800, height: 600, value: '', disabled: false
  };
}
function createFakeDocument() {
  const body = createFakeElement('body');
  body.insertBefore = body.appendChild;
  return {
    body, documentElement: createFakeElement('html'), hidden: false,
    getElementById() { return createFakeElement('div'); },
    querySelector() { return null; }, querySelectorAll() { return []; },
    createElement(tag) { return createFakeElement(tag); },
    addEventListener() {}, removeEventListener() {}
  };
}
function createFakeLocalStorage() {
  const store = new Map();
  return { getItem(k){ return store.has(k)?store.get(k):null; }, setItem(k,v){ store.set(k,String(v)); }, removeItem(k){ store.delete(k); } };
}

function loadAcademy() {
  const code = fs.readFileSync(SCRIPT, 'utf8');
  const sandbox = {
    console, setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: (cb) => setTimeout(cb, 0), cancelAnimationFrame: () => {},
    addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    innerWidth: 800, innerHeight: 600, devicePixelRatio: 1,
    getComputedStyle: () => ({ getPropertyValue: () => '' }),
    document: createFakeDocument(),
    navigator: { language: 'ar' },
    localStorage: createFakeLocalStorage(),
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    IntersectionObserver: class {}, MutationObserver: class {}, Audio: class {}
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'academy-script.js' });
  return sandbox;
}

if (sources == null || claims == null || objectives == null || enrichment == null) {
  console.log('FAILED: registry load errors');
  process.exit(1);
}

const srcText = fs.readFileSync(SCRIPT, 'utf8');
let ctx;
try { ctx = loadAcademy(); check(true, 'academy-script.js loads in stub DOM'); }
catch (e) { check(false, 'academy-script.js loads in stub DOM -> ' + e.message); ctx = null; }

/* ---- Real content sets ---- */
let lessonKeys = [], lessonKeysNoOrphan = [], quizKeys = [], examRefs = [];
if (ctx) {
  lessonKeys = vm.runInContext('Object.keys(L).sort()', ctx);
  lessonKeysNoOrphan = lessonKeys.filter(k => k !== 'A0-0');
  quizKeys = vm.runInContext('Object.keys(Q).sort()', ctx);
  const ex = vm.runInContext('Object.keys(EX).map(k=>EX[k].map((q,i)=>k+"-"+i)).reduce((a,b)=>a.concat(b),[])', ctx);
  examRefs = ex;
}
const realQuestionIds = quizKeys.map(k => 'QZ-' + k).concat(examRefs.map(r => 'EX-' + r));
const realIdSet = new Set(realQuestionIds);

/* ================= A. Uniqueness ================= */
console.log('== A. Unique IDs ==');
function dupIds(arr, label) {
  const seen = new Set(), dups = new Set();
  arr.forEach(x => { if (seen.has(x.id)) dups.add(x.id); seen.add(x.id); });
  check(dups.size === 0, label + ' IDs unique' + (dups.size ? ' -> dups: ' + [...dups].join(',') : ''));
  return seen;
}
const srcIds = dupIds(sources, 'sources');
const clmIds = dupIds(claims, 'claims');
const objIds = dupIds(objectives, 'objectives');
const enrIds = dupIds(enrichment, 'enrichment');

/* ================= B. Sources / claims referential integrity ================= */
console.log('== B. Sources <-> claims ==');
const sourceIdSet = new Set(sources.map(s => s.id));
const claimIdSet = new Set(claims.map(c => c.id));
claims.forEach(c => {
  check(Array.isArray(c.sourceIds), 'claim ' + c.id + ' has sourceIds array');
  (c.sourceIds || []).forEach(sid => check(sourceIdSet.has(sid), 'claim ' + c.id + ' -> source exists ' + sid));
});
sources.forEach(s => {
  (s.supports || []).forEach(cid => check(claimIdSet.has(cid), 'source ' + s.id + ' -> claim exists ' + cid));
});

/* ================= C. Claim quality ================= */
console.log('== C. Claim quality ==');
claims.forEach(c => {
  check(typeof c.claim === 'string' && c.claim.length > 10, 'claim ' + c.id + ' has text');
  check(['verified', 'needs_review'].indexOf(c.verificationStatus) >= 0, 'claim ' + c.id + ' has valid status');
  if (c.verificationStatus === 'verified') {
    check((c.sourceIds || []).length > 0, 'verified claim ' + c.id + ' cites >= 1 source');
    (c.sourceIds || []).forEach(sid => {
      const s = sources.find(x => x.id === sid);
      check(s && s.verificationStatus === 'verified', 'verified claim ' + c.id + ' source ' + sid + ' is verified');
    });
  }
  if (c.value !== '' && c.value != null) {
    check(typeof c.unit === 'string' && c.unit.length > 0, 'numeric claim ' + c.id + ' has a unit');
    check(typeof c.conditions === 'string' && c.conditions.length > 0, 'numeric claim ' + c.id + ' has conditions');
  }
});

/* ================= D. Objectives <-> lessons ================= */
console.log('== D. Objectives <-> lessons (54) ==');
const objLessonSet = new Set(objectives.map(o => o.lessonId));
lessonKeysNoOrphan.forEach(k => check(objLessonSet.has(k), 'lesson ' + k + ' has >= 1 objective'));
objectives.forEach(o => {
  check(lessonKeys.indexOf(o.lessonId) >= 0, 'objective ' + o.id + ' references existing lesson ' + o.lessonId);
  check(o.objective && o.objective.ar && o.objective.en, 'objective ' + o.id + ' has AR+EN text');
  (o.assessmentQuestionIds || []).forEach(qid => check(enrIds.has(qid), 'objective ' + o.id + ' -> question exists ' + qid));
});
eq(objectives.length, lessonKeysNoOrphan.length, 'objective count == non-orphan lesson count');

/* ================= E. Enrichment <-> real questions ================= */
console.log('== E. Enrichment <-> real questions ==');
const enrByQid = new Map(enrichment.map(e => [e.id, e]));
enrichment.forEach(e => {
  check(realIdSet.has(e.id), 'enrichment ' + e.id + ' matches a real quiz/exam question');
  check(objIds.has(e.objectiveId), 'enrichment ' + e.id + ' -> objective exists ' + e.objectiveId);
  if (e.claimId) check(clmIds.has(e.claimId), 'enrichment ' + e.id + ' -> claim exists ' + e.claimId);
  if (e.sourceId) check(sourceIdSet.has(e.sourceId), 'enrichment ' + e.id + ' -> source exists ' + e.sourceId);
  check(e.explanation && e.explanation.ar && e.explanation.en, 'enrichment ' + e.id + ' has AR+EN explanation');
  if (e.reviewStatus === 'verified') check(!!e.sourceId, 'verified enrichment ' + e.id + ' has a source');
});
realQuestionIds.forEach(qid => check(enrByQid.has(qid), 'every real question is enriched: ' + qid));

/* ================= F. Question <-> objective back-link ================= */
console.log('== F. Question/objective cross-links ==');
const objById = new Map(objectives.map(o => [o.id, o]));
enrichment.forEach(e => {
  const o = objById.get(e.objectiveId);
  if (o) check((o.assessmentQuestionIds || []).indexOf(e.id) >= 0, 'objective ' + o.id + ' lists question ' + e.id);
});

/* ================= G. Accreditation phrase guard ================= */
console.log('== G. Accreditation phrase guard ==');
const bannedPhrases = [
  /SCA Certified/i, /SCA-certified/i, /SCA-aligned/i, /Aligned with SCA/i,
  /Official completion certificates/i, /internationally certified/i,
  /معتمد دولي/, /شهادات إتمام معتمدة/, /تدريب معتمد وفق معايير SCA/,
  /شهادة\s*SCA/, /معتمد(ة)?\s*من\s*SCA/
];
bannedPhrases.forEach(re => check(!re.test(srcText), 'banned accreditation phrase absent: ' + re));

/* ================= H. TDS / unit conflation guard ================= */
console.log('== H. TDS unit-conflation guard ==');
// Brew strength must use the SCA Golden Cup range (not the old 1.2-1.5% figure).
check(!/1\.2-1\.5%\s*TDS/.test(srcText), 'no brew-strength mislabeled as "1.2-1.5% TDS"');
check(!/TDS\s*1\.2-1\.5%/.test(srcText), 'no "TDS 1.2-1.5%" phrasing');
check(!/1\.2-1\.5%\s*للقهوة المقطرة/.test(srcText), 'no "1.2-1.5% للقهوة المقطرة" phrasing');
check(/1\.15-1\.35%/.test(srcText), 'brew strength uses SCA Golden Cup 1.15-1.35%');
// Water TDS must be described as 150 target / 75-250 range, never 100-150 as the SCA value.
check(!/100-150ppm|100-150 ppm/.test(srcText), 'water TDS no longer 100-150 ppm');
check(/75-250/.test(srcText), 'water TDS range 75-250 present');
// The old 150-175 ppm value must no longer be taught as a recommendation/target
// (it may still appear as a wrong-answer exam distractor, which is correct).
check(!/reach TDS 150-175|TDS 150-175 ppm\.</.test(srcText), 'old 150-175 ppm recommendation removed from lessons');

/* ================= Report ================= */
console.log('');
console.log('registries: sources=' + sources.length + ' claims=' + claims.length +
  ' objectives=' + objectives.length + ' enrichment=' + enrichment.length);
console.log('real questions: quiz=' + quizKeys.length + ' exam=' + examRefs.length);
const needsReview = {
  claims: claims.filter(c => c.verificationStatus === 'needs_review').map(c => c.id),
  enrichment: enrichment.filter(e => e.reviewStatus === 'needs_review').length
};
console.log('needs_review claims (' + needsReview.claims.length + '): ' + needsReview.claims.join(', '));
console.log('needs_review enrichment entries: ' + needsReview.enrichment);
if (ctx && lessonKeys.indexOf('A0-0') >= 0) console.log('NOTE: orphan lesson key A0-0 (no module) excluded from objective coverage.');

console.log('');
if (failures.length) {
  console.log('CONTENT GATE FAILED: ' + failures.length + ' issue(s), ' + passed + ' passed');
  failures.forEach(f => console.log('  - ' + f));
  process.exit(1);
} else {
  console.log('CONTENT GATE PASSED (' + passed + ' checks)');
  process.exit(0);
}
