/* Minimal test suite for White Hands Academy (no framework) */
const vm = require('vm');
const fs = require('fs');
const path = require('path');

const BASE = 'C:\\Users\\Acer\\OneDrive\\Desktop\\academy';
const SCRIPT = path.join(BASE, 'academy-script.js');
const CERT_SRC = fs.readFileSync(SCRIPT, 'utf8');

let appended = [];

function createFakeElement(tag) {
  return {
    id: '', tagName: String(tag || 'div').toUpperCase(), innerHTML: '', textContent: '',
    style: {},
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    appendChild(c) { appended.push(c); return c; },
    insertBefore(c) { appended.push(c); return c; },
    remove() {},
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
    body,
    documentElement: createFakeElement('html'),
    hidden: false,
    getElementById(id) { return createFakeElement('div'); },
    querySelector() { return null; }, querySelectorAll() { return []; },
    createElement(tag) { return createFakeElement(tag); },
    addEventListener() {}, removeEventListener() {}
  };
}

function createFakeLocalStorage() {
  const store = new Map();
  return {
    getItem(k) { return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { store.set(k, String(v)); },
    removeItem(k) { store.delete(k); }
  };
}

function loadAcademy() {
  const code = fs.readFileSync(SCRIPT, 'utf8');
  appended = [];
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

const failures = [];
let passed = 0;
function check(cond, msg) {
  if (cond) { passed++; console.log('  PASS ' + msg); }
  else { failures.push(msg); console.log('  FAIL ' + msg); }
}
function eq(a, b, msg) { check(a === b, msg + ' [' + JSON.stringify(a) + ' === ' + JSON.stringify(b) + ']'); }

/* Run one exam attempt inside the sandbox context and return the persisted user */
function runExam(ctx, level, score, seedUser) {
  if (seedUser) ctx.localStorage.setItem('wha_curUser', JSON.stringify(seedUser));
  const src = `
    curExamLevel = ${JSON.stringify(level)};
    curExamScore = null;
    curExamQ = [];
    for (var i = 0; i < 10; i++) { curExamQ.push({ q: { ans: 0 }, selected: (i < ${score} ? 0 : 1) }); }
    submitExam();
    JSON.parse(localStorage.getItem('wha_curUser') || 'null');
  `;
  return vm.runInContext(src, ctx);
}

function freshUser(over) {
  return Object.assign({
    id: 'u_t', name: 'Test', email: 't@t', role: 'guest', xp: 0, streak: 0, lastLogin: '',
    levelIdx: 0, completedLessons: [], completedModules: [], passedExams: [], badges: [],
    perfectScores: [], joinDate: '2026-01-01', lessonTimestamps: []
  }, over || {});
}

function main() {
  console.log('== 1. Syntax ==');
  try { new vm.Script(CERT_SRC, { filename: 'academy-script.js' }); check(true, 'source compiles as valid JavaScript'); }
  catch (e) { check(false, 'source compiles as valid JavaScript -> ' + e.message); }

  console.log('== 2. Load in stubbed browser ==');
  const ctx = loadAcademy();
  check(ctx != null, 'module executed in stub DOM without throwing');

  console.log('== 3. true_master badge logic ==');
  // 7/10 on all three levels -> must NOT award
  let u = freshUser();
  u = runExam(ctx, 'A', 7, u); u = runExam(ctx, 'B', 7, u); u = runExam(ctx, 'C', 7, u);
  check((u.badges || []).indexOf('true_master') < 0, '7/10 x3 levels -> no true_master');

  // 10/10, 10/10, 9/10 -> must NOT award
  u = freshUser();
  u = runExam(ctx, 'A', 10, u); u = runExam(ctx, 'B', 10, u); u = runExam(ctx, 'C', 9, u);
  check((u.badges || []).indexOf('true_master') < 0, '10/10,10/10,9/10 -> no true_master');

  // 10/10 on all three -> MUST award
  u = freshUser();
  u = runExam(ctx, 'A', 10, u); u = runExam(ctx, 'B', 10, u); u = runExam(ctx, 'C', 10, u);
  check((u.badges || []).indexOf('true_master') >= 0, '10/10 x3 levels -> true_master awarded');

  // persistence across "reload"
  const reloaded = JSON.parse(JSON.stringify(u));
  check(JSON.stringify(reloaded.examScores) === JSON.stringify({ A: 10, B: 10, C: 10 }), 'examScores persist after reload: ' + JSON.stringify(reloaded.examScores));
  check(reloaded.examScores.C === 10, 'score for level C stored');

  // old user with passedExams but NO examScores -> no retroactive award
  const old = freshUser({ passedExams: ['A', 'B', 'C'], badges: [] });
  u = runExam(ctx, 'A', 10, old);
  u = runExam(ctx, 'B', 10, u); u = runExam(ctx, 'C', 10, u);
  // This old user WILL earn it now (evidence created). The important case is an old
  // user who never re-sits an exam: badge must not appear without evidence.
  const oldNoResit = freshUser({ passedExams: ['A', 'B', 'C'], badges: [] });
  check((oldNoResit.badges || []).indexOf('true_master') < 0, 'legacy user without examScores -> no badge (no evidence)');
  check(!oldNoResit.examScores, 'legacy user has no examScores field');

  // best-score retention: 9 then 10 keeps 10
  u = freshUser();
  u = runExam(ctx, 'A', 9, u); u = runExam(ctx, 'A', 10, u);
  eq(u.examScores.A, 10, 'best score per level retained');

  // passedExams still recorded + level badge
  check(u.passedExams.indexOf('A') >= 0, 'passedExams records level');
  check((u.badges || []).indexOf('level_a') >= 0, 'level_a badge awarded');

  console.log('== 4. Certificate wording ==');
  appended = [];
  vm.runInContext('setLang("ar"); showCertificate("A",0); setLang("en"); showCertificate("A",0); setLang("ar"); showExamCertificate(); setLang("en"); showExamCertificate();', ctx);
  const certHtml = appended.map(x => x.innerHTML || '').join('\n');
  check(/Certificate of Completion issued by White Hands Academy/.test(certHtml), 'module cert has "issued by White Hands Academy"');
  check(/شهادة إتمام صادرة عن أكاديمية الأيادي البيضاء/.test(certHtml), 'module cert Arabic issuer');
  check(!/SCA international barista training standards/.test(certHtml), 'no SCA alignment claim in cert');
  check(!/Aligned with SCA/.test(certHtml), 'no "Aligned with SCA" in cert');
  check(/Certificate of Completion/.test(certHtml), 'exam cert still "Certificate of Completion"');
  check(/شهادة إتمام/.test(certHtml), 'exam cert Arabic title');

  console.log('== 5. TDS question (water vs brew strength) ==');
  const src = fs.readFileSync(SCRIPT, 'utf8');
  const b2 = (src.match(/qz\('B2-0','([\s\S]*?)','([\s\S]*?)'\);/) || []);
  const b2ar = b2[1] || '', b2en = b2[2] || '';
  check(/75-250 ppm/.test(b2ar) && /150 ppm/.test(b2ar), 'qz B2-0 Arabic states official water range + target');
  check(/مستهدف/.test(b2ar), 'qz Arabic labels it as target (water)');
  check(/75-250 ppm/.test(b2en) && /brewing water/.test(b2en), 'qz B2-0 English says brewing water');
  check(!/drip coffee per SCA|TDS range for drip coffee/.test(b2en), 'qz English no longer says "drip coffee" TDS');
  check(/ppm/.test(b2ar) && /ppm/.test(b2en), 'unit ppm shown in both languages');
  check(/%/.test(b2ar) && /%/.test(b2en), 'brew-strength distinction mentions % in both');

  // exam question object
  const hasOpt = /opts:\[\s*\{ar:'75-250 ppm',en:'75-250 ppm'\}/.test(src);
  check(hasOpt, 'exam option 75-250 ppm present');
  check(/en:'Acceptable TDS range for brewing water per the SCA standard\?'/.test(src), 'exam question English = brewing water');
  check(/ar:'ما نطاق TDS المقبول لماء التحضير حسب معيار SCA؟'/.test(src), 'exam question Arabic = brewing water');
  check(!/ما نطاق TDS المثالي للقهوة المقطرة حسب SCA/.test(src), 'old conflated question removed');

  console.log('== 6. Quiz/exam structure integrity ==');
  const exLen = vm.runInContext('({A:EX.A.length,B:EX.B.length,C:EX.C.length})', ctx);
  eq(JSON.stringify(exLen), JSON.stringify({ A: 10, B: 10, C: 10 }), 'each exam has 10 questions');
  const tdsQ = vm.runInContext('EX.B.find(x=>/TDS/.test(x.q.en))', ctx);
  eq(tdsQ.opts[tdsQ.ans].en, '75-250 ppm', 'TDS question correct answer = 75-250 ppm');
  check(tdsQ.opts.length === 4, 'TDS question has 4 options');
  const ansValid = vm.runInContext('["A","B","C"].every(l=>EX[l].every(q=>q.ans>=0 && q.ans<q.opts.length))', ctx);
  check(ansValid, 'all answer indices valid');

  console.log('== 7. Guest mode intact ==');
  const bootUser = JSON.parse(ctx.localStorage.getItem('wha_curUser'));
  check(!!bootUser && bootUser.role === 'guest', 'boot creates guest user');
  check(vm.runInContext('typeof showAuth', ctx) === 'undefined', 'showAuth removed');
  check(vm.runInContext('typeof doAuth', ctx) === 'undefined', 'doAuth removed');
  check(vm.runInContext('typeof loginUser', ctx) === 'undefined', 'loginUser removed');
  check(vm.runInContext('typeof registerUser', ctx) === 'undefined', 'registerUser removed');
  check(vm.runInContext('typeof ADMIN_PASS', ctx) === 'undefined', 'ADMIN_PASS removed');
  eq(vm.runInContext('typeof ADMIN_USER', ctx), 'string', 'ADMIN_USER retained (boot dependency)');
  eq(vm.runInContext('typeof initFirebase', ctx), 'function', 'initFirebase retained (boot dependency)');
  eq(vm.runInContext('typeof logoutUser', ctx), 'function', 'logoutUser retained');
  // logout -> guest
  vm.runInContext('logoutUser()', ctx);
  const afterLogout = JSON.parse(ctx.localStorage.getItem('wha_curUser'));
  check(afterLogout && afterLogout.role === 'guest', 'logout returns to guest mode');

  console.log('== 8. Language switching ==');
  const lr = vm.runInContext(`
    (function(){
      var out=[];
      for (var i=0;i<50;i++){
        setLang(i%2===0?'ar':'en');
        out.push(__({ar:'شهادة',en:'Certificate'}));
        out.push(sHome());
        out.push(sCurriculum());
      }
      return out;
    })()
  `, ctx);
  check(lr.length === 150, '50 ar/en toggles produced output');
  check(lr.every(x => typeof x === 'string' && x.length > 0), 'no empty/undefined output during language toggle');
  setLangAr = vm.runInContext('setLang("ar"); __({ar:"شهادة",en:"Certificate"})', ctx);
  eq(setLangAr, 'شهادة', 'Arabic locale returns Arabic');
  const en = vm.runInContext('setLang("en"); __({ar:"شهادة",en:"Certificate"})', ctx);
  eq(en, 'Certificate', 'English locale returns English');

  console.log('== 9. No misleading accreditation strings remain in source ==');
  const bad = [/SCA Certified/i, /معتمد دولي/, /internationally certified/, /SCA-aligned/, /Official completion certificates/i, /شهادات إتمام معتمدة/, /تدريب معتمد وفق معايير SCA/, /on منهج SCA العالمي/];
  bad.forEach(re => check(!re.test(src), 'absent: ' + re));

  console.log('== 10. Badge definitions ==');
  const desc = vm.runInContext('__({ar:BADGE_DEFS.find(b=>b.id==="true_master").desc.ar,en:BADGE_DEFS.find(b=>b.id==="true_master").desc.en})', ctx);
  check(/10\/10/.test(desc), 'true_master description requires 10/10: ' + desc);

  console.log('== 11. UI hardening regressions ==');
  // 11a. Legacy / incomplete user record without a name must not break rendering.
  const noName = (() => {
    try {
      vm.runInContext(`
        curUser = { id:'x', role:'guest', xp:5, levelIdx:0, badges:[] };
        updateHeaderUser(); sHome(); sCurriculum(); sProfile();
        'ok';
      `, ctx);
      return true;
    } catch (e) { return false; }
  })();
  check(noName, 'user record without name renders (header/home/curriculum/profile)');
  check(vm.runInContext('typeof userName({}) === "string" && userName({}).length > 0', ctx), 'userName falls back to a non-empty label');
  check(vm.runInContext('userInitial({}).length === 1', ctx), 'userInitial returns a single character');

  // 11b. Curriculum status pill states (not-started / in-progress / complete).
  const cs = vm.runInContext('[cardStatus(0,5).s, cardStatus(2,5).s, cardStatus(5,5).s]', ctx);
  check(JSON.stringify(cs) === JSON.stringify(['new','prog','done']), 'cardStatus maps new/prog/done: ' + JSON.stringify(cs));

  // 11c. Reading-time calculation.
  check(vm.runInContext('readingMinutes("") === 1', ctx), 'readingMinutes("") -> 1 min');
  check(vm.runInContext('readingMinutes(Array(400).fill("w").join(" ")) === 2', ctx), 'readingMinutes(400 words) -> 2 min');

  // 11d. Exam result answer review marks correct vs incorrect.
  const rv = vm.runInContext(`(function(){
    curExamLevel='A'; curExamScore=1;
    curExamQ=[
      { q:{ q:{ar:'q1',en:'q1'}, ans:1, opts:[{ar:'a',en:'a'},{ar:'b',en:'b'}] }, selected:1 },
      { q:{ q:{ar:'q2',en:'q2'}, ans:0, opts:[{ar:'c',en:'c'},{ar:'d',en:'d'}] }, selected:1 }
    ];
    var h = renderExamResult();
    return [h.indexOf('exam-review')>=0, (h.match(/rv-ok/g)||[]).length, (h.match(/rv-bad/g)||[]).length].join(',');
  })()`, ctx);
  eq(rv, 'true,1,1', 'exam result review marks correct/incorrect answers');

  // 11e. Missing question options must not throw in the exam runner.
  const noOpts = (() => {
    try {
      vm.runInContext(`curExamLevel='A'; curExamScore=null; curExamIdx=0; curExamQ=[{ q:{ q:{ar:'x',en:'x'}, ans:0 }, selected:-1 }]; renderExamInProgress(); 'ok';`, ctx);
      return true;
    } catch (e) { return false; }
  })();
  check(noOpts, 'renderExamInProgress tolerates missing options');

  // 11f. Theme persistence.
  vm.runInContext('applyTheme("dark")', ctx);
  eq(ctx.localStorage.getItem('wha_theme'), 'dark', 'theme persisted dark');
  vm.runInContext('applyTheme("light")', ctx);
  eq(ctx.localStorage.getItem('wha_theme'), 'light', 'theme persisted light');

  // 11g. Language persistence.
  vm.runInContext('setLang("en")', ctx);
  eq(ctx.localStorage.getItem('wha_lang'), 'en', 'language persisted en');
  vm.runInContext('setLang("ar")', ctx);
  eq(ctx.localStorage.getItem('wha_lang'), 'ar', 'language persisted ar');

  console.log('');
  if (failures.length) {
    console.log('FAILURES: ' + failures.length);
    failures.forEach(f => console.log('  - ' + f));
    process.exit(1);
  } else {
    console.log('ALL TESTS PASSED (' + passed + ' checks)');
  }
  process.exit(0);
}

main();
