/* باكالوريا تانية — منطق المنصة */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
const ar = n => String(n).replace(/\d/g, d => AR_DIGITS[+d]);

const PROGRESS_KEY = 'bac2_progress_v1';
let progress = {};
try { progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}'); } catch (e) { progress = {}; }
function saveProgress() { try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (e) {} }

const state = {
  subjectId: null,
  unitId: null,
  queue: [],
  idx: 0,
  wrong: [],
  picked: null,
  exam: false,
  answers: {}
};

/* ---------- home ---------- */
// إحصائيات مادة من محتواها الفعلي: الدروس المبنية والأسئلة والامتحانات
function subjectStats(id) {
  const isEssaySet = u => String(u.id).indexOf('es') === 0;
  const all = unitsFor(id) || [];
  const lessons = all.filter(u => !u.legacy && !u.exam && !isEssaySet(u) && u.qs && u.qs.length);
  const qs = lessons.reduce((n, u) => n + u.qs.length, 0); // أسئلة الدروس بس، والامتحانات بتتعد لوحدها
  const mcq = lessons.reduce((n, u) => n + u.qs.filter(q => q.type !== 'essay').length, 0);
  const essay = lessons.reduce((n, u) => n + u.qs.filter(q => q.type === 'essay').length, 0);
  const exams = all.filter(u => u.exam && u.qs && u.qs.length).length;
  return { lessons: lessons.length, qs, mcq, essay, exams };
}
function renderHome() {
  const list = SUBJECTS.filter(s => s.units !== 'foundation');
  $('#subjects-title').textContent = 'المواد';

  $('#subjects').innerHTML = list.map(s => {
    const p = progress[s.id];
    const st = subjectStats(s.id);
    const ready = st.lessons > 0 && !s.sample;
    const best = p ? `<span class="best">أحسن نتيجة ${ar(p.best)}/${ar(p.total)}</span>` : '';
    // حالة الكارت بتتحسب من المحتوى نفسه، مش مكتوبة بالإيد
    const state = ready
      ? `<div class="kind cnt" dir="rtl">${ar(st.lessons)} درس</div><div class="kind cnt" dir="rtl">${ar(st.qs)} سؤال</div>`
      : '<div class="kind cnt">بيتجهز</div>';
    return `<div class="subj ${ready ? '' : 'soon'}" ${ready ? `data-subject="${s.id}"` : ''}>
      <div class="ico" style="background:${s.color}">${s.icon}</div>
      <div class="nm">${s.name}</div>
      <div class="kind">${s.kind}</div>
      ${state}
      ${best}
    </div>`;
  }).join('');

  // التأسيس: قسمين منفصلين عن المواد، ليهم مدخلهم الخاص، ومش داخلين في عدّاد دروس الكتاب
  const fEl = $('#foundation');
  if (fEl) fEl.innerHTML = SUBJECTS.filter(s => s.units === 'foundation').map(s => {
    const p = progress[s.id];
    const list = unitsFor(s.id);
    const n = list.length;
    const fq = list.reduce((a, u) => a + ((u.qs && u.qs.length) || 0), 0);
    const ready = n > 0;
    const best = p ? `<span class="best">أحسن نتيجة ${ar(p.best)}/${ar(p.total)}</span>` : '';
    return `<div class="subj ${ready ? '' : 'soon'}" ${ready ? `data-subject="${s.id}"` : ''}>
      <div class="ico" style="background:${s.color}">${s.icon}</div>
      <div class="nm">${s.name}</div>
      <div class="kind">${ready ? `${ar(n)} موضوع · ${ar(fq)} تمرين` : 'بيتجهز'}</div>
      ${best}
    </div>`;
  }).join('');

  const tries = Object.values(progress).reduce((a, p) => a + (p.tries || 0), 0);
  // عدّاد أمين: بيتبني تلقائيًا من كل مادة محتواها من الكتاب (units === 'book')،
  // فمش محتاج تعديل يدوي لما تنضاف مادة جديدة. مستبعد منه الوحدات القديمة وعيّنات المواد.
  const isEssaySet = u => String(u.id).indexOf('es') === 0;
  const bookUnits = SUBJECTS.filter(s => s.units === 'book')
    .reduce((acc, s) => acc.concat(unitsFor(s.id)), []);
  const bookLessons = bookUnits.filter(u => !u.legacy && !u.exam && !isEssaySet(u))
    .filter(u => u.qs && u.qs.length);
  const practiceQ = bookLessons.reduce((a, u) => a + u.qs.filter(q => q.type !== 'essay').length, 0);
  const essayQ = bookLessons.reduce((a, u) => a + u.qs.filter(q => q.type === 'essay').length, 0);
  const examUnits = bookUnits.filter(u => u.exam);
  const examsN = examUnits.length;
  const examQ = examUnits.reduce((n, u) => n + u.qs.length, 0);
  const totalQ = practiceQ + essayQ;
  // تمارين التأسيس بتتعد لوحدها: مش دروس كتاب ولا امتحانات وحدات
  const fUnits = SUBJECTS.filter(s => s.units === 'foundation').reduce((acc, s) => acc.concat(unitsFor(s.id)), []);
  const fQ = fUnits.reduce((a, u) => a + ((u.qs && u.qs.length) || 0), 0);
  const fG = unitsFor('gfound').reduce((a, u) => a + ((u.qs && u.qs.length) || 0), 0);
  const fN = unitsFor('nfound').reduce((a, u) => a + ((u.qs && u.qs.length) || 0), 0);
  $('#hero-stats').innerHTML =
    `<span><b>${ar(bookLessons.length)}</b> درس من الكتاب</span>
     <span><b>${ar(totalQ)}</b> سؤال في الدروس</span>
     <span><b>${ar(examsN)}</b> امتحان شامل</span>
     <span><b>${ar(tries)}</b> تدريب خلصته</span>
     <p class="stats-sub">تقسيم أسئلة الدروس: <b>${ar(practiceQ)}</b> اختيار من متعدد + <b>${ar(essayQ)}</b> مقالي = <b>${ar(totalQ)}</b> سؤال، وهو نفس مجموع أسئلة المواد اللي تحت. وجوّه امتحانات الوحدات <b>${ar(examQ)}</b> سؤال زيادة، مش محسوبين في الرقم ده. وقسمَي التأسيس (<b>جرامر</b> و<b>نحو</b>) فيهم <b>${ar(fQ)}</b> تمرين زيادة (${ar(fG)} + ${ar(fN)})، برّه عدّاد الدروس والامتحانات.</p>`;
}

/* ---------- quiz ---------- */
const CODING_UNITS = [
  (typeof CODING_LESSON_1_1 !== 'undefined') ? CODING_LESSON_1_1 : null,
  (typeof CODING_LESSON_1_2 !== 'undefined') ? CODING_LESSON_1_2 : null,
  (typeof CODING_LESSON_1_3 !== 'undefined') ? CODING_LESSON_1_3 : null,
  (typeof CODING_LESSON_1_4 !== 'undefined') ? CODING_LESSON_1_4 : null,
  (typeof CODING_EXAM_1 !== 'undefined') ? CODING_EXAM_1 : null,
  (typeof CODING_LESSON_2_1 !== 'undefined') ? CODING_LESSON_2_1 : null,
  (typeof CODING_LESSON_2_2 !== 'undefined') ? CODING_LESSON_2_2 : null,
  (typeof CODING_LESSON_2_3 !== 'undefined') ? CODING_LESSON_2_3 : null,
  (typeof CODING_EXAM_2 !== 'undefined') ? CODING_EXAM_2 : null,
  (typeof CODING_LESSON_3_1 !== 'undefined') ? CODING_LESSON_3_1 : null,
  (typeof CODING_LESSON_3_2 !== 'undefined') ? CODING_LESSON_3_2 : null,
  (typeof CODING_LESSON_3_3 !== 'undefined') ? CODING_LESSON_3_3 : null,
  (typeof CODING_EXAM_3 !== 'undefined') ? CODING_EXAM_3 : null,
  (typeof CODING_LESSON_4_1 !== 'undefined') ? CODING_LESSON_4_1 : null,
  (typeof CODING_LESSON_4_2 !== 'undefined') ? CODING_LESSON_4_2 : null,
  (typeof CODING_LESSON_4_3 !== 'undefined') ? CODING_LESSON_4_3 : null,
  (typeof CODING_LESSON_4_4 !== 'undefined') ? CODING_LESSON_4_4 : null,
  (typeof CODING_EXAM_4 !== 'undefined') ? CODING_EXAM_4 : null,
  (typeof CODING_LESSON_5_1 !== 'undefined') ? CODING_LESSON_5_1 : null,
  (typeof CODING_LESSON_5_2 !== 'undefined') ? CODING_LESSON_5_2 : null,
  (typeof CODING_LESSON_5_3 !== 'undefined') ? CODING_LESSON_5_3 : null,
  (typeof CODING_EXAM_5 !== 'undefined') ? CODING_EXAM_5 : null,
  (typeof CODING_LESSON_6_1 !== 'undefined') ? CODING_LESSON_6_1 : null,
  (typeof CODING_LESSON_6_2 !== 'undefined') ? CODING_LESSON_6_2 : null,
  (typeof CODING_LESSON_6_3 !== 'undefined') ? CODING_LESSON_6_3 : null,
  (typeof CODING_EXAM_6 !== 'undefined') ? CODING_EXAM_6 : null,
  (typeof CODING_LESSON_7_1 !== 'undefined') ? CODING_LESSON_7_1 : null,
  (typeof CODING_LESSON_7_2 !== 'undefined') ? CODING_LESSON_7_2 : null,
  (typeof CODING_LESSON_7_3 !== 'undefined') ? CODING_LESSON_7_3 : null,
  (typeof CODING_EXAM_7 !== 'undefined') ? CODING_EXAM_7 : null
].filter(Boolean).concat(CODING_LEGACY.map(u => Object.assign({ legacy: true }, u)));

const ARABIC_UNITS = [
  (typeof ARABIC_LESSON_1_1 !== 'undefined') ? ARABIC_LESSON_1_1 : null,
  (typeof ARABIC_LESSON_1_2 !== 'undefined') ? ARABIC_LESSON_1_2 : null,
  (typeof ARABIC_LESSON_1_3 !== 'undefined') ? ARABIC_LESSON_1_3 : null,
  (typeof ARABIC_EXAM_1 !== 'undefined') ? ARABIC_EXAM_1 : null,
  (typeof ARABIC_LESSON_2_1 !== 'undefined') ? ARABIC_LESSON_2_1 : null,
  (typeof ARABIC_LESSON_2_2 !== 'undefined') ? ARABIC_LESSON_2_2 : null,
  (typeof ARABIC_LESSON_2_3 !== 'undefined') ? ARABIC_LESSON_2_3 : null,
  (typeof ARABIC_EXAM_2 !== 'undefined') ? ARABIC_EXAM_2 : null,
  (typeof ARABIC_LESSON_3_1 !== 'undefined') ? ARABIC_LESSON_3_1 : null,
  (typeof ARABIC_LESSON_3_2 !== 'undefined') ? ARABIC_LESSON_3_2 : null,
  (typeof ARABIC_LESSON_3_3 !== 'undefined') ? ARABIC_LESSON_3_3 : null,
  (typeof ARABIC_EXAM_3 !== 'undefined') ? ARABIC_EXAM_3 : null,
  (typeof ARABIC_LESSON_4_1 !== 'undefined') ? ARABIC_LESSON_4_1 : null,
  (typeof ARABIC_LESSON_4_2 !== 'undefined') ? ARABIC_LESSON_4_2 : null,
  (typeof ARABIC_LESSON_4_3 !== 'undefined') ? ARABIC_LESSON_4_3 : null,
  (typeof ARABIC_EXAM_4 !== 'undefined') ? ARABIC_EXAM_4 : null,
  (typeof ARABIC_LESSON_5_1 !== 'undefined') ? ARABIC_LESSON_5_1 : null,
  (typeof ARABIC_LESSON_5_2 !== 'undefined') ? ARABIC_LESSON_5_2 : null,
  (typeof ARABIC_LESSON_5_3 !== 'undefined') ? ARABIC_LESSON_5_3 : null,
  (typeof ARABIC_EXAM_5 !== 'undefined') ? ARABIC_EXAM_5 : null,
  (typeof ARABIC_LESSON_6_1 !== 'undefined') ? ARABIC_LESSON_6_1 : null,
  (typeof ARABIC_LESSON_6_2 !== 'undefined') ? ARABIC_LESSON_6_2 : null,
  (typeof ARABIC_LESSON_6_3 !== 'undefined') ? ARABIC_LESSON_6_3 : null,
  (typeof ARABIC_EXAM_6 !== 'undefined') ? ARABIC_EXAM_6 : null,
].filter(Boolean);

const HISTORY_UNITS = [
  (typeof HISTORY_LESSON_1_1 !== 'undefined') ? HISTORY_LESSON_1_1 : null,
  (typeof HISTORY_LESSON_1_2 !== 'undefined') ? HISTORY_LESSON_1_2 : null,
  (typeof HISTORY_LESSON_1_3 !== 'undefined') ? HISTORY_LESSON_1_3 : null,
  (typeof HISTORY_LESSON_1_4 !== 'undefined') ? HISTORY_LESSON_1_4 : null,
  (typeof HISTORY_EXAM_1 !== 'undefined') ? HISTORY_EXAM_1 : null,
  (typeof HISTORY_LESSON_2_1 !== 'undefined') ? HISTORY_LESSON_2_1 : null,
  (typeof HISTORY_LESSON_2_2 !== 'undefined') ? HISTORY_LESSON_2_2 : null,
  (typeof HISTORY_LESSON_2_3 !== 'undefined') ? HISTORY_LESSON_2_3 : null,
  (typeof HISTORY_LESSON_2_4 !== 'undefined') ? HISTORY_LESSON_2_4 : null,
  (typeof HISTORY_EXAM_2 !== 'undefined') ? HISTORY_EXAM_2 : null,
  (typeof HISTORY_LESSON_3_1 !== 'undefined') ? HISTORY_LESSON_3_1 : null,
  (typeof HISTORY_LESSON_3_2 !== 'undefined') ? HISTORY_LESSON_3_2 : null,
  (typeof HISTORY_LESSON_3_3 !== 'undefined') ? HISTORY_LESSON_3_3 : null,
  (typeof HISTORY_LESSON_3_4 !== 'undefined') ? HISTORY_LESSON_3_4 : null,
  (typeof HISTORY_EXAM_3 !== 'undefined') ? HISTORY_EXAM_3 : null,
  (typeof HISTORY_LESSON_4_1 !== 'undefined') ? HISTORY_LESSON_4_1 : null,
  (typeof HISTORY_LESSON_4_2 !== 'undefined') ? HISTORY_LESSON_4_2 : null,
  (typeof HISTORY_LESSON_4_3 !== 'undefined') ? HISTORY_LESSON_4_3 : null,
  (typeof HISTORY_LESSON_4_4 !== 'undefined') ? HISTORY_LESSON_4_4 : null,
  (typeof HISTORY_EXAM_4 !== 'undefined') ? HISTORY_EXAM_4 : null,
  (typeof HISTORY_LESSON_5_1 !== 'undefined') ? HISTORY_LESSON_5_1 : null,
  (typeof HISTORY_LESSON_5_2 !== 'undefined') ? HISTORY_LESSON_5_2 : null,
  (typeof HISTORY_LESSON_5_3 !== 'undefined') ? HISTORY_LESSON_5_3 : null,
  (typeof HISTORY_LESSON_5_4 !== 'undefined') ? HISTORY_LESSON_5_4 : null,
  (typeof HISTORY_EXAM_5 !== 'undefined') ? HISTORY_EXAM_5 : null,
  (typeof HISTORY_LESSON_6_1 !== 'undefined') ? HISTORY_LESSON_6_1 : null,
  (typeof HISTORY_LESSON_6_2 !== 'undefined') ? HISTORY_LESSON_6_2 : null,
  (typeof HISTORY_LESSON_6_3 !== 'undefined') ? HISTORY_LESSON_6_3 : null,
  (typeof HISTORY_LESSON_6_4 !== 'undefined') ? HISTORY_LESSON_6_4 : null,
  (typeof HISTORY_EXAM_6 !== 'undefined') ? HISTORY_EXAM_6 : null,
].filter(Boolean).concat(HISTORY_LEGACY_UNITS.map(u => Object.assign({ legacy: true }, u)));

const ENGLISH_UNITS = [
  (typeof ENGLISH_LESSON_1_1 !== 'undefined') ? ENGLISH_LESSON_1_1 : null,
  (typeof ENGLISH_LESSON_1_2 !== 'undefined') ? ENGLISH_LESSON_1_2 : null,
  (typeof ENGLISH_LESSON_1_3 !== 'undefined') ? ENGLISH_LESSON_1_3 : null,
  (typeof ENGLISH_LESSON_1_4 !== 'undefined') ? ENGLISH_LESSON_1_4 : null,
  (typeof ENGLISH_EXAM_1 !== 'undefined') ? ENGLISH_EXAM_1 : null,
  (typeof ENGLISH_LESSON_2_1 !== 'undefined') ? ENGLISH_LESSON_2_1 : null,
  (typeof ENGLISH_LESSON_2_2 !== 'undefined') ? ENGLISH_LESSON_2_2 : null,
  (typeof ENGLISH_LESSON_2_3 !== 'undefined') ? ENGLISH_LESSON_2_3 : null,
  (typeof ENGLISH_LESSON_2_4 !== 'undefined') ? ENGLISH_LESSON_2_4 : null,
  (typeof ENGLISH_EXAM_2 !== 'undefined') ? ENGLISH_EXAM_2 : null,
  (typeof ENGLISH_LESSON_3_1 !== 'undefined') ? ENGLISH_LESSON_3_1 : null,
  (typeof ENGLISH_LESSON_3_2 !== 'undefined') ? ENGLISH_LESSON_3_2 : null,
  (typeof ENGLISH_LESSON_3_3 !== 'undefined') ? ENGLISH_LESSON_3_3 : null,
  (typeof ENGLISH_LESSON_3_4 !== 'undefined') ? ENGLISH_LESSON_3_4 : null,
  (typeof ENGLISH_EXAM_3 !== 'undefined') ? ENGLISH_EXAM_3 : null,
  (typeof ENGLISH_LESSON_4_1 !== 'undefined') ? ENGLISH_LESSON_4_1 : null,
  (typeof ENGLISH_LESSON_4_2 !== 'undefined') ? ENGLISH_LESSON_4_2 : null,
  (typeof ENGLISH_LESSON_4_3 !== 'undefined') ? ENGLISH_LESSON_4_3 : null,
  (typeof ENGLISH_LESSON_4_4 !== 'undefined') ? ENGLISH_LESSON_4_4 : null,
  (typeof ENGLISH_EXAM_4 !== 'undefined') ? ENGLISH_EXAM_4 : null,
  (typeof ENGLISH_LESSON_5_1 !== 'undefined') ? ENGLISH_LESSON_5_1 : null,
  (typeof ENGLISH_LESSON_5_2 !== 'undefined') ? ENGLISH_LESSON_5_2 : null,
  (typeof ENGLISH_LESSON_5_3 !== 'undefined') ? ENGLISH_LESSON_5_3 : null,
  (typeof ENGLISH_LESSON_5_4 !== 'undefined') ? ENGLISH_LESSON_5_4 : null,
  (typeof ENGLISH_EXAM_5 !== 'undefined') ? ENGLISH_EXAM_5 : null,
].filter(Boolean);


const FOUNDATION = {
  gfound: (typeof GRAMMAR_FOUNDATION !== 'undefined') ? GRAMMAR_FOUNDATION : [],
  nfound: (typeof NAHW_FOUNDATION !== 'undefined') ? NAHW_FOUNDATION : []
};

function unitsFor(id) {
  if (FOUNDATION[id]) return FOUNDATION[id];
  if (id === 'coding') return CODING_UNITS;
  if (id === 'arabic') return ARABIC_UNITS;
  if (id === 'history') return HISTORY_UNITS;
  if (id === 'english') return ENGLISH_UNITS;
  const b = BANK[id];
  return b ? [{ id: 'all', name: 'مهارات أساسية', qs: b }] : [];
}

/* الدرس اللي بعده: ترتيب الدروس زي data.js، مع تخطي امتحانات الوحدات والدروس القديمة */
function nextLessonOf(subjectId, unitId) {
  const list = unitsFor(subjectId);
  const i = list.findIndex(u => u.id === unitId);
  if (i < 0) return null;
  for (let j = i + 1; j < list.length; j++) {
    const u = list[j];
    if (u.legacy || /ex\d+$/.test(u.id)) continue;
    return u;
  }
  return null;
}

const currentQs = () => (unitById(state.subjectId, state.unitId) || { qs: [] }).qs;

function startQuiz(subjectId, unitId) {
  const unit = unitById(subjectId, unitId);
  if (!unit) return;
  state.subjectId = subjectId;
  state.unitId = unitId;
  state.queue = unit.qs.map((_, i) => i).sort((x, y) => ((unit.qs[x].lv || 1) - (unit.qs[y].lv || 1)) || (x - y));
  state.idx = 0;
  state.wrong = [];
  state.picked = null;
  state.exam = !!unit.exam;
  state.answers = {};
  location.hash = '#/p/' + subjectId + '/' + unitId;
}

function renderUnits(subjectId) {
  const s = SUBJECTS.find(x => x.id === subjectId);
  const units = unitsFor(subjectId);
  state.subjectId = subjectId;
  $('#u-subject').textContent = s.name;
  const isFoundation = !!FOUNDATION[subjectId];
  const st = subjectStats(subjectId);
  $('#u-title').textContent = (isFoundation ? 'مواضيع ' : 'وحدات ') + s.name;
  if (isFoundation) {
    $('#u-sub').textContent = subjectId === 'gfound'
      ? 'تأسيس جرامر من الصفر، موضوع ورا موضوع: شرح مختصر بالأمثلة، وبعده تمارين على الموضوع — اختياري بتصحيح فوري وتفسير، ومكتوب بتكتب فيه وتشوف الإجابة النموذجية.'
      : 'تأسيس نحو من الصفر، موضوع ورا موضوع: شرح مبسط، وبعده تمارين إعراب وتطبيق — اختياري بتصحيح فوري وتفسير، ومكتوب بإجابة نموذجية.';
  } else if (subjectId === 'coding') {
    $('#u-sub').textContent = 'دروس كتاب الطالب الرسمي بالترتيب، وكل درس فيه أسئلة اختيار من متعدد وأسئلة مقالي بتتصحح بالذكاء الاصطناعي، ومعاها امتحان شامل لكل وحدة. الوحدات الإضافية في الآخر مش من الكتاب.';
  } else if (subjectId === 'arabic') {
    $('#u-sub').textContent = 'دروس كتاب الطالب الرسمي بالترتيب (٦ وحدات × ٣ دروس)، وكل درس فيه أسئلة اختيار من متعدد وأسئلة مقالي بتتصحح بالذكاء الاصطناعي، ومعاها امتحان شامل لكل وحدة.';
  } else if (subjectId === 'history') {
    $('#u-sub').textContent = 'دروس كتاب الطالب الرسمي بالترتيب (٦ وحدات × ٤ دروس)، وكل درس فيه أسئلة اختيار من متعدد وأسئلة مقالي بتتصحح بالذكاء الاصطناعي، ومعاها امتحان شامل لكل وحدة.';
  } else if (subjectId === 'english') {
    $('#u-sub').textContent = 'دروس كتاب الطالب الرسمي بالترتيب (٥ وحدات × ٤ دروس)، وكل درس فيه أسئلة اختيار من متعدد وأسئلة مقالي بتتصحح بالذكاء الاصطناعي، ومعاها امتحان شامل لكل وحدة.';
  } else {
    $('#u-sub').textContent = 'عيّنة صغيرة للتوضيح بس — المحتوى الحقيقي لسه مش مبني من الكتاب.';
  }
  if (!isFoundation && st.lessons) {
    $('#u-sub').textContent += ` إجمالي ${ar(st.qs)} سؤال في ${ar(st.lessons)} درس: ${ar(st.mcq)} اختياري و${ar(st.essay)} مقالي.`;
  }
  $('#units').innerHTML = units.map((u, i) => {
    const p = progress[subjectId + ':' + u.id];
    const best = p ? `<span class="best">أحسن نتيجة ${ar(p.best)}/${ar(p.total)}</span>` : '';
    if (!u.qs || !u.qs.length) {
      return `<div class="unit-card soon">
        <span class="unit-n">${i + 1}</span>
        <span class="unit-txt"><span class="nm">${u.name}</span><span class="kind">${isFoundation ? 'الشرح والتمارين بيتجهزوا' : 'المحتوى بيتجهز — الأسئلة بتتكتب من الدرس نفسه'}</span></span>
      </div>`;
    }
    if (isFoundation) {
      const mcq = u.qs.filter(q => q.type === 'mcq').length;
      const wr = u.qs.filter(q => q.type === 'essay').length;
      return `<div class="unit-card" data-topic="${u.id}">
        <span class="unit-n">${i + 1}</span>
        <span class="unit-txt"><span class="${enCls(u.name, 'nm')}">${u.name}</span><span class="kind">${u.sec ? u.sec + ' · ' : ''}شرح + ${ar(u.qs.length)} تمرين · ${ar(mcq)} اختياري · ${ar(wr)} مكتوب</span>${best}</span>
      </div>`;
    }
    return `<div class="unit-card" data-unit="${u.id}">
      <span class="unit-n">${i + 1}</span>
      <span class="unit-txt"><span class="nm">${u.name}</span><span class="kind">${u.exam ? 'امتحان شامل · ' : ''}${String(u.id).indexOf('es') === 0 ? 'مقالي · ' : ''}${u.legacy ? 'وحدة إضافية مش من الكتاب · ' : ''}${ar(u.qs.length)} سؤال</span>${best}</span>
    </div>`;
  }).join('');
}

const LV_INFO = {
  1: ['المستوى ١ · سهل ومباشر', 'lv1'],
  2: ['المستوى ٢ · متوسط واستنتاج', 'lv2'],
  3: ['المستوى ٣ · تحليل وتطبيق وتقويم', 'lv3']
};

function renderQuestion() {
  const s = SUBJECTS.find(x => x.id === state.subjectId);
  const q = currentQs()[state.queue[state.idx]];
  const unit = unitById(state.subjectId, state.unitId) || { name: '' };

  $('#p-subject').textContent = s.name + ' · ' + unit.name;
  $('#p-count').textContent = `${ar(state.idx + 1)} / ${ar(state.queue.length)}`;
  $('#p-fill').style.width = `${((state.idx + (state.picked === null ? 0 : 1)) / state.queue.length) * 100}%`;

  const letters = ['أ', 'ب', 'ج', 'د'];
  const last = state.idx === state.queue.length - 1;
  const li = LV_INFO[q.lv || 1];
  const head = `<span class="lvl ${li[1]}">${li[0]}</span>`;
  const isEssay = q.type === 'essay';

  if (isEssay) {
    $('#q-area').innerHTML = `
    <div class="qcard">
      ${head}<span class="lvl lves">مقالي · ${ar(q.marks || 2)} درجات</span>
      <p class="${enCls(q.q, 'qtext')}">${q.q}</p>
      <textarea class="ans-box" id="ans-box" rows="5" placeholder="اكتب إجابتك هنا..."></textarea>
      <div id="explain-slot"></div>
    </div>
    <div class="next-row" id="next-row"></div>`;
    const box = $('#ans-box');
    box.value = state.answers[state.idx] || '';
    box.addEventListener('input', () => { state.answers[state.idx] = box.value; });
    if (state.exam) {
      $('#next-row').innerHTML = `<button class="btn btn-primary" id="next">${last ? 'سلّم الامتحان' : 'السؤال اللي بعده'}</button>`;
      bindNext();
    } else {
      $('#next-row').innerHTML = `<button class="btn btn-primary" id="reveal">شوف الإجابة النموذجية</button>`;
      $('#reveal').addEventListener('click', () => {
        state.answers[state.idx] = box.value;
        $('#explain-slot').innerHTML = essayHTML(q) + gradeBoxHTML();
        const gb = $('#explain-slot .grade-btn');
        if (gb) gb.addEventListener('click', () => gradeEssay(q, box.value, $('#explain-slot .grade-slot')));
        $('#next-row').innerHTML = `<button class="btn btn-primary" id="next">${last ? 'شوف النتيجة' : 'السؤال اللي بعده'}</button>`;
        bindNext();
      });
    }
    return;
  }

  $('#q-area').innerHTML = `
    <div class="qcard">
      ${head}
      <p class="${enCls(q.q, 'qtext')}">${q.q}</p>
      <div class="opts" id="opts">
        ${q.o.map((o, i) => `<button class="opt${state.exam && state.answers[state.idx] === i ? ' picked' : ''}" data-opt="${i}"><span class="k">${letters[i]}</span><span class="${enCls(o, '').trim()}">${o}</span></button>`).join('')}
      </div>
      <div id="explain-slot"></div>
    </div>
    <div class="next-row" id="next-row"></div>`;

  if (state.exam) {
    $$('#opts .opt').forEach(btn => btn.addEventListener('click', () => {
      $$('#opts .opt').forEach(b => b.classList.remove('picked'));
      btn.classList.add('picked');
      state.answers[state.idx] = +btn.dataset.opt;
    }));
    $('#next-row').innerHTML = `<button class="btn btn-primary" id="next">${last ? 'سلّم الامتحان' : 'السؤال اللي بعده'}</button>`;
    bindNext();
    return;
  }

  $$('#opts .opt').forEach(btn => btn.addEventListener('click', () => answer(+btn.dataset.opt)));
}

function bindNext() {
  const last = state.idx === state.queue.length - 1;
  $('#next').addEventListener('click', () => {
    if (last) return finishQuiz();
    state.idx++; state.picked = null; renderQuestion();
  });
}

function essayHTML(q) {
  return `<div class="explain">
    <b>الإجابة النموذجية</b>
    <p class="${enCls(q.model, 'model')}">${q.model}</p>
    <b>دليل التصحيح (${ar(q.marks || 2)} درجات)</b>
    <ul class="guide">${(q.guide || []).map(g => `<li>${enBlock(g)}</li>`).join('')}</ul>
  </div>`;
}

function answer(pick) {
  if (state.picked !== null) return;
  state.picked = pick;
  const q = currentQs()[state.queue[state.idx]];
  const correct = pick === q.a;
  if (!correct) state.wrong.push(state.queue[state.idx]);

  $$('#opts .opt').forEach((b, i) => {
    b.classList.add('locked');
    if (i === q.a) b.classList.add('right');
    if (i === pick && !correct) b.classList.add('wrong');
  });

  $('#explain-slot').innerHTML =
    `<div class="explain ${correct ? '' : 'bad'}"><b>${correct ? 'صح' : 'الإجابة الصح: ' + ['أ','ب','ج','د'][q.a]}</b><br>${isEn(q.e) ? '<span class="ltr ltr-blk">' + q.e + '</span>' : q.e}</div>`;

  const last = state.idx === state.queue.length - 1;
  $('#next-row').innerHTML =
    `<button class="btn btn-primary" id="next">${last ? 'شوف النتيجة' : 'السؤال اللي بعده'}</button>`;
  $('#next').addEventListener('click', () => {
    if (last) return finishQuiz();
    state.idx++; state.picked = null; renderQuestion();
  });
}

function wireNextLesson() {
  const btn = $('#r-next');
  if (!btn) return;
  const hasUnit = state.subjectId && state.unitId && state.unitId !== 'custom';
  const nx = hasUnit ? nextLessonOf(state.subjectId, state.unitId) : null;
  btn.hidden = false;
  if (nx) {
    btn.textContent = 'الدرس اللي بعده: ' + nx.name + ' →';
    btn.onclick = () => { location.hash = '#/t/' + state.subjectId + '/' + nx.id; };
  } else if (hasUnit) {
    btn.textContent = 'ارجع لدروس المادة →';
    btn.onclick = () => { location.hash = '#/s/' + state.subjectId; };
  } else {
    btn.hidden = true;
  }
}

function finishExam(qs) {
  let mcqTotal = 0, mcqRight = 0, essayCount = 0, essayMarks = 0;
  const review = [];
  state.queue.forEach((qi, idx) => {
    const q = qs[qi];
    if (q.type === 'essay') { essayCount++; essayMarks += (q.marks || 2); review.push({ q, ans: state.answers[idx] || '' }); }
    else { mcqTotal++; if (state.answers[idx] === q.a) mcqRight++; }
  });
  const pct = Math.round((mcqRight / Math.max(1, mcqTotal)) * 100);
  const pkey = state.subjectId + ':' + state.unitId;
  const prev = progress[pkey] || {};
  progress[pkey] = { best: Math.max(prev.best || 0, mcqRight), total: mcqTotal, tries: (prev.tries || 0) + 1 };
  saveProgress();

  $('#r-score').innerHTML = '<bdi dir="ltr">' + pct + '%</bdi>';
  $('#r-ring').style.setProperty('--p', pct + '%');
  $('#r-title').textContent = 'الامتحان خلص';
  $('#r-sub').textContent = `اختيار من متعدد: ${ar(mcqRight)} صح من ${ar(mcqTotal)}. والمقالي ${ar(essayCount)} أسئلة (${ar(essayMarks)} درجات) درجتها بتتحسب بالتصحيح الذكي لكل سؤال. المجموع الكلي ${ar(mcqTotal + essayMarks)} درجة.`;
  const rv = $('#r-review');
  rv.hidden = false;
  rv.innerHTML = review.map(e => `<div class="rev-card"><p class="${enCls(e.q.q, 'qtext')}">${e.q.q}</p>
    <div class="my-ans"><b>إجابتك:</b> ${e.ans ? e.ans : '<span class="muted">مكتبتش إجابة</span>'}</div>
    ${essayHTML(e.q)}${gradeBoxHTML()}</div>`).join('');
  $$('#r-review .rev-card').forEach((card, i) => {
    const btn = card.querySelector('.grade-btn');
    if (btn) btn.addEventListener('click', () => gradeEssay(review[i].q, review[i].ans, card.querySelector('.grade-slot')));
  });
  $('#r-retry-wrong').hidden = true;
  const pk = $('#r-picker');
  if (pk) pk.hidden = state.unitId !== 'custom';
  wireNextLesson();
  show('result');
}

function finishQuiz() {
  const qs = currentQs();
  if (state.exam) return finishExam(qs);
  $('#r-review').hidden = true;
  $('#r-review').innerHTML = '';
  const rp = $('#r-picker');
  if (rp) rp.hidden = true;
  const mcqQueue = state.queue.filter(i => qs[i].type !== 'essay');
  const essayN = state.queue.length - mcqQueue.length;
  const total = Math.max(1, mcqQueue.length);
  const score = mcqQueue.length - state.wrong.filter(i => qs[i].type !== 'essay').length;
  const pct = mcqQueue.length ? Math.round((score / total) * 100) : 0;

  const pkey = state.subjectId + ':' + state.unitId;
  const prev = progress[pkey] || { best: 0, total, tries: 0 };
  progress[pkey] = {
    best: Math.max(prev.best || 0, score),
    total,
    tries: (prev.tries || 0) + 1
  };
  saveProgress();

  $('#r-score').innerHTML = '<bdi dir="ltr">' + pct + '%</bdi>';
  $('#r-ring').style.setProperty('--p', pct + '%');
  $('#r-title').textContent = pct === 100 ? 'كل الإجابات صح' : pct >= 70 ? 'تمام، قريب جدًا' : 'محتاج مراجعة بسيطة';
  const essayMarks = essayN * 2;
  const essayNote = essayN ? ` والمقالي ${ar(essayN)} سؤال، كل سؤال درجتين = ${ar(essayMarks)} درجة، ودرجتهم بتتحسب بالتصحيح الذكي لكل سؤال.` : '';
  $('#r-sub').textContent = `الاختيار من متعدد: ${ar(score)} من ${ar(total)}.${essayNote} مجموع الدرس كله ${ar(total + essayMarks)} درجة، والنسبة اللي فوق للاختيار من متعدد بس. ${state.wrong.length ? 'تحب تعيد اللي غلطت فيه؟' : 'كمّل على مادة تانية.'}`;

  wireNextLesson();
  const wrongBtn = $('#r-retry-wrong');
  wrongBtn.hidden = state.wrong.length === 0;
  wrongBtn.onclick = () => {
    state.queue = state.wrong.slice();
    state.wrong = [];
    state.idx = 0;
    state.picked = null;
    show('practice');
    renderQuestion();
  };
  show('result');
}

/* ---------- امتحان على مزاجك ---------- */
const CUSTOM_SIZES = {
  short:  { mcq: 6,  essay: 3, label: 'قصير', sub: '١٢ درجة' },
  normal: { mcq: 10, essay: 5, label: 'عادي', sub: '٢٠ درجة' },
  long:   { mcq: 16, essay: 8, label: 'طويل', sub: '٣٢ درجة' }
};
let CUSTOM_UNIT = null;
let customSize = 'normal';
let customPick = null;
let customSel = new Set();

function unitById(subjectId, unitId) {
  if (subjectId === 'coding' && unitId === 'custom' && CUSTOM_UNIT) return CUSTOM_UNIT;
  return unitsFor(subjectId).find(u => u.id === unitId);
}

// الدروس اللي ينفع تختار منها: دروس الكتاب بس (من غير امتحانات الوحدات والوحدات الإضافية)
function customLessons() {
  return unitsFor('coding').filter(u =>
    !u.exam && !u.legacy && String(u.id).indexOf('es') !== 0 && u.qs.some(q => q.type === 'essay'));
}

function shuffleArr(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// بنختار بالتساوي من المستويات التلاتة، وبنشيل أي سؤال مكرر في نفس الامتحان
function pickByLevel(pool, n) {
  const seen = {}, clean = [];
  pool.forEach(q => { const k = q.q.trim(); if (!seen[k]) { seen[k] = 1; clean.push(q); } });
  const by = { 1: [], 2: [], 3: [] };
  clean.forEach(q => (by[q.lv || 1] || by[1]).push(q));
  [1, 2, 3].forEach(l => shuffleArr(by[l]));
  const out = [];
  let guard = 0;
  while (out.length < n && guard++ < 400) {
    for (const lv of [1, 2, 3]) {
      if (out.length >= n) break;
      if (by[lv].length) out.push(by[lv].shift());
    }
  }
  return out;
}

function customPool() {
  const p = { mcq: 0, essay: 0 };
  unitsFor('coding').forEach(u => {
    if (!customSel.has(u.id)) return;
    u.qs.forEach(q => { if (q.type === 'essay') p.essay++; else p.mcq++; });
  });
  return p;
}

function buildCustomExam(ids, sizeKey) {
  const size = CUSTOM_SIZES[sizeKey] || CUSTOM_SIZES.normal;
  const mcqPool = [], essayPool = [];
  unitsFor('coding').forEach(u => {
    if (ids.indexOf(u.id) === -1) return;
    u.qs.forEach(q => (q.type === 'essay' ? essayPool : mcqPool).push(q));
  });
  const mcq = pickByLevel(mcqPool, size.mcq);
  const essays = pickByLevel(essayPool, size.essay).map(q => Object.assign({}, q, { marks: 2 }));
  if (mcq.length < size.mcq || essays.length < size.essay) return null;
  return { id: 'custom', name: 'امتحان على مزاجك', exam: true, custom: true, qs: mcq.concat(essays) };
}

function startCustomExam() {
  const ids = [...customSel];
  if (!ids.length) return;
  const u = buildCustomExam(ids, customSize);
  if (!u) { $('#c-info').textContent = 'الأسئلة المتاحة أقل من حجم الامتحان، اختار دروس أكتر أو حجم أصغر.'; return; }
  CUSTOM_UNIT = u;
  customPick = { ids, size: customSize };
  state.unitId = null;
  startQuiz('coding', 'custom');
}

function renderCustom() {
  const lessons = customLessons();
  const groups = {};
  lessons.forEach(u => { const g = String(u.id).charAt(1); (groups[g] = groups[g] || []).push(u); });

  $('#c-list').innerHTML = Object.keys(groups).sort().map(g => {
    const items = groups[g];
    const allOn = items.every(u => customSel.has(u.id));
    const rows = items.map(u => {
      const mcq = u.qs.filter(q => q.type !== 'essay').length;
      const es = u.qs.filter(q => q.type === 'essay').length;
      return `<label class="pick-row ${customSel.has(u.id) ? 'on' : ''}">
        <input type="checkbox" data-les="${u.id}" ${customSel.has(u.id) ? 'checked' : ''}>
        <span>${u.name}</span><span class="cnt">${ar(mcq)} اختيار · ${ar(es)} مقالي</span>
      </label>`;
    }).join('');
    return `<div class="pick-group">
      <label class="pick-unit"><input type="checkbox" data-grp="${g}" ${allOn ? 'checked' : ''}>
        <span>الوحدة ${ar(+g)}</span><span class="cnt">${ar(items.length)} دروس</span></label>
      ${rows}
    </div>`;
  }).join('');

  $$('#c-list input[data-les]').forEach(inp => inp.addEventListener('change', () => {
    if (inp.checked) customSel.add(inp.dataset.les); else customSel.delete(inp.dataset.les);
    renderCustom();
  }));
  $$('#c-list input[data-grp]').forEach(inp => inp.addEventListener('change', () => {
    groups[inp.dataset.grp].forEach(u => { if (inp.checked) customSel.add(u.id); else customSel.delete(u.id); });
    renderCustom();
  }));

  $('#c-size').innerHTML = Object.keys(CUSTOM_SIZES).map(k => {
    const sz = CUSTOM_SIZES[k];
    return `<div class="size-opt ${customSize === k ? 'on' : ''}" data-size="${k}"><b>${sz.label}</b>
      <small>${ar(sz.mcq)} اختيار + ${ar(sz.essay)} مقالي<br>${sz.sub}</small></div>`;
  }).join('');
  $$('#c-size .size-opt').forEach(el => el.addEventListener('click', () => { customSize = el.dataset.size; renderCustom(); }));

  const pool = customPool();
  const size = CUSTOM_SIZES[customSize];
  const enough = pool.mcq >= size.mcq && pool.essay >= size.essay;
  const ok = enough && customSel.size > 0;
  $('#c-info').textContent = customSel.size
    ? `اخترت ${ar(customSel.size)} درس · المتاح ${ar(pool.mcq)} سؤال اختيار و${ar(pool.essay)} مقالي · الامتحان ${ar(size.mcq)} اختيار + ${ar(size.essay)} مقالي = ${ar(size.mcq + size.essay * 2)} درجة`
    : 'اختار درس واحد على الأقل.';
  const btn = $('#c-start');
  btn.disabled = !ok;
  btn.textContent = ok ? 'ابدأ الامتحان' : 'اختار دروس تكفي حجم الامتحان';
}

/* ---------- solver ---------- */
function renderSolver() {
  const sel = $('#s-subject');
  sel.innerHTML = SUBJECTS.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  if (state.subjectId) sel.value = state.subjectId;
  $('#s-status').textContent = AI_CONFIG.enabled ? '' : 'الحل الذكي لسه بيتوصل — اكتب تدريبك وأنا أجهزهولك.';
  $('#s-go').disabled = false;
}

async function askAI(payload) {
  const res = await fetch(AI_CONFIG.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('service ' + res.status);
  const data = await res.json();
  if (!data) throw new Error('empty');
  return data;
}

async function solve() {
  const text = $('#s-text').value.trim();
  const sid = $('#s-subject').value;
  if (text.length < 4) { $('#s-status').textContent = 'اكتب التدريب الأول.'; return; }
  const subject = (SUBJECTS.find(s => s.id === sid) || {}).name || '';
  const out = $('#s-out');
  out.hidden = false;
  if (!AI_CONFIG.enabled || !AI_CONFIG.endpoint) {
    out.innerHTML = `<h3>الحل الذكي لسه مش متوصل</h3><span class="step">الحل هيتولد أول ما الخدمة تشتغل.</span>`;
    return;
  }
  $('#s-go').disabled = true;
  $('#s-status').textContent = 'بفكر...';
  out.innerHTML = `<span class="step">لحظة، بحلّها خطوة بخطوة...</span>`;
  try {
    const data = await askAI({ mode: 'solver', subject, exercise: text });
    out.innerHTML = `<h3>الحل</h3><div class="ai-text">${aiHTML(data.text || '')}</div>`;
    $('#s-status').textContent = '';
  } catch (e) {
    out.innerHTML = `<h3>مش قادر أوصل للخدمة دلوقتي</h3><span class="step">جرّب تاني بعد شوية.</span>`;
    $('#s-status').textContent = '';
  } finally { $('#s-go').disabled = false; }
}

/* ---------- تصحيح المقالي بالذكاء الاصطناعي ---------- */
function gradeBoxHTML() {
  return `<div class="grade-slot"><button class="btn btn-ghost grade-btn">صحّح إجابتي بالذكاء الاصطناعي</button>
    <p class="tiny muted">المعلم بيقرأ إجابتك بالمعنى مش بيطابقها بالكلمات، ويديك الدرجة والتغذية الراجعة.</p></div>`;
}

async function gradeEssay(q, answer, slot) {
  if (!answer || answer.trim().length < 5) {
    slot.innerHTML = '<div class="explain bad">اكتب إجابتك الأول وبعدين اطلب التصحيح.</div>';
    return;
  }
  if (!AI_CONFIG.enabled || !AI_CONFIG.endpoint) {
    slot.innerHTML = '<div class="explain bad">التصحيح الذكي محتاج الخدمة تشتغل. الإجابة النموذجية ودليل التصحيح تحت للمراجعة، والدرجة بتتحسب بالتصحيح الذكي لما الخدمة تشتغل.</div>';
    return;
  }
  slot.innerHTML = '<div class="explain"><span class="step">بقرأ إجابتك...</span></div>';
  try {
    const data = await askAI({
      mode: 'grade',
      question: q.q,
      model: q.model,
      guide: q.guide || [],
      marks: q.marks || 2,
      answer: answer
    });
    const g = data.grade || {};
    const pts = Array.isArray(g.points) ? g.points : [];
    slot.innerHTML = `<div class="explain">
      <b>درجتك: ${ar(g.score == null ? 0 : g.score)} من ${ar(q.marks || 2)}</b>
      <p class="model">${aiHTML(g.feedback || '')}</p>
      ${pts.length ? `<b>النقاط</b><ul class="guide">${pts.map(p => `<li><span class="pt ${p.ok ? 'pt-ok' : 'pt-no'}">${p.ok ? 'تم' : 'ناقص'}</span> ${escapeHtml(p.comment || '')}</li>`).join('')}</ul>` : ''}
    </div>`;
  } catch (e) {
    slot.innerHTML = '<div class="explain bad">مش قادر أصحح دلوقتي. استخدم دليل التصحيح اللي فوق.</div>';
  }
}

/* ---------- المعلم ---------- */
const teacherChat = [];

function renderTeacher() {
  const on = AI_CONFIG.teacherEnabled && !!AI_CONFIG.endpoint;
  $('#t-status').textContent = on ? '' : 'المعلم لسه بيتوصل — الواجهة جاهزة والخدمة محتاجة رابط الووركر.';
  $('#t-send').disabled = !on;
  if (!teacherChat.length) {
    teacherChat.push({ role: 'assistant', content: 'أهلاً، أنا المعلم. اسألني في أي حاجة في منهج البكالوريا: البرمجة والذكاء الاصطناعي، العربي، الإنجليزي، التاريخ المصري، أو الثقافة المالية. مش هقدر أساعد في حاجات بره المنهج.' });
  }
  drawTeacher();
}

function drawTeacher() {
  $('#t-log').innerHTML = teacherChat.map(m =>
    `<div class="bubble ${m.role === 'user' ? 'me' : 'tutor'}">${aiHTML(m.content)}</div>`
  ).join('');
  $('#t-log').scrollTop = $('#t-log').scrollHeight;
}

async function sendTeacher() {
  const box = $('#t-text');
  const text = box.value.trim();
  if (!text) return;
  if (!AI_CONFIG.teacherEnabled || !AI_CONFIG.endpoint) { $('#t-status').textContent = 'المعلم مش متاح دلوقتي.'; return; }
  teacherChat.push({ role: 'user', content: text });
  box.value = '';
  drawTeacher();
  $('#t-send').disabled = true;
  $('#t-status').textContent = 'بكتب...';
  try {
    const data = await askAI({ mode: 'teacher', messages: teacherChat.slice(-12) });
    teacherChat.push({ role: 'assistant', content: data.text || '' });
    $('#t-status').textContent = '';
  } catch (e) {
    $('#t-status').textContent = 'مش قادر أوصل للمعلم دلوقتي، جرّب تاني.';
  } finally { $('#t-send').disabled = false; drawTeacher(); }
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------- عرض نص الذكاء الاصطناعي (ماركداون مبسط + حماية من HTML) ---------- */
function aiHTML(text) {
  const src = String(text == null ? '' : text);
  return src.split('```').map((seg, i) => {
    if (i % 2 === 1) {
      const body = seg.replace(/^[A-Za-z0-9+#.\-]*[ \t]*\n/, '').replace(/\s+$/, '');
      return '<pre class="ai-code" dir="ltr">' + escapeHtml(body) + '</pre>';
    }
    let s = escapeHtml(seg);
    s = s.replace(/`([^`\n]+)`/g, '<code dir="ltr">$1</code>');
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
    s = s.replace(/^#{1,4}[ \t]+(.+)$/gm, '<b>$1</b>');
    s = s.replace(/^[ \t]*[-*][ \t]+(.+)$/gm, '• $1');
    return s.replace(/\n/g, '<br>');
  }).join('');
}

/* ---------- foundation topic page ---------- */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

/* نص إنجليزي جوه صفحة عربية: يتعرض LTR ومحاذاة شمال */
const HAS_AR = /[\u0600-\u06FF]/;
function isEn(s) { const t = String(s || ''); return /[A-Za-z]/.test(t) && !HAS_AR.test(t); }
function enCls(s, base) { return (base || '') + (isEn(s) ? ' ltr' : ''); }
function enWrap(s) { const t = esc(s); return isEn(s) ? '<span class="ltr">' + t + '</span>' : t; }
function enBlock(s) { const t = esc(s); return isEn(s) ? '<span class="ltr ltr-blk">' + t + '</span>' : t; }

function blockHTML(b) {
  if (b.t === 'h') return '<h3' + (isEn(b.x) ? ' class="ltr"' : '') + '>' + esc(b.x) + '</h3>';
  if (b.t === 'p') return '<p' + (isEn(b.x) ? ' class="ltr"' : '') + '>' + esc(b.x) + '</p>';
  if (b.t === 'ul') return '<ul>' + b.x.map(x => '<li>' + enBlock(x) + '</li>').join('') + '</ul>';
  if (b.t === 'note') return '<div class="fnote">' + enBlock(b.x) + '</div>';
  if (b.t === 'ex') return '<div class="fex">' + b.x.map(e => '<div class="fex-row"><span class="en">' + esc(e.en) + '</span><span class="ar">' + esc(e.ar) + '</span></div>').join('') + '</div>';
  if (b.t === 'table') return '<div class="ftable"><table><thead><tr>' + b.head.map(h => '<th>' + enBlock(h) + '</th>').join('') + '</tr></thead><tbody>' + b.rows.map(r => '<tr>' + r.map(c => '<td>' + enBlock(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  return '';
}


/* ---------- شرح الدرس (فوق التمارين) ---------- */
function explainHTML(e) {
  const P = a => a.map(x => '<p>' + esc(x) + '</p>').join('');
  const UL = a => '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  const OL = a => '<ol>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>';
  const s0 = e.s0, s1 = e.s1, s2 = e.s2, s3 = e.s3;

  const units = s0.units.map(u =>
    '<div class="exp-unit"><b>' + esc(u.name) + '</b>' +
    '<p><span class="exp-k">معناها:</span> ' + esc(u.meaning) + '</p>' +
    '<p><span class="exp-k">شكلها:</span> ' + esc(u.shape) + '</p>' +
    '<p><span class="exp-k">إزاي تفرّق بينها:</span> ' + esc(u.diff) + '</p>' +
    (u.link ? '<a class="exp-link" href="' + u.link.href + '">' + esc(u.link.label) + ' ←</a>' : '') +
    '</div>').join('');

  const drill = s0.drill.map((d, i) =>
    '<div class="exp-drill"><p class="q">' + (i + 1) + '. ' + esc(d.q) + '</p>' +
    '<ul class="opts">' + d.o.map(o => '<li>' + esc(o) + '</li>').join('') + '</ul></div>').join('');

  const shapes = s2.shapes.map(x =>
    '<div class="exp-ex"><b>' + esc(x.kind) + '</b>' +
    '<p>' + esc(x.how) + '</p>' +
    '<p class="q">' + esc(x.q) + '</p>' +
    (x.o ? '<ul class="opts">' + x.o.map((o, j) => '<li' + (j === x.a ? ' class="ok"' : '') + '>' + esc(o) + '</li>').join('') + '</ul>' : '') +
    (x.guide ? '<p class="exp-k2">توزيع الدرجة: ' + esc(x.guide.join(' · ')) + '</p>' : '') +
    (x.note ? '<p class="exp-note">' + esc(x.note) + '</p>' : '') +
    '</div>').join('');

  return '<div class="exp">' +
    '<div class="exp-head"><span class="exp-badge">شرح الدرس</span>' +
      '<button class="btn btn-primary sm exp-go" id="exp-go">ابدأ التمارين ↓</button></div>' +

    '<div class="exp-sec"><h3>١) أساسيات لازم تعرفها الأول</h3>' +
      '<p class="exp-lead">' + esc(s0.lead) + '</p>' + units +
      '<h4>تدريب صغير قبل الدرس</h4>' + drill +
      '<button class="btn sm exp-reveal" data-label="إظهر إجابات التدريب">إظهر إجابات التدريب</button>' +
      '<div class="exp-ans" hidden><ol>' + s0.drill.map(d => '<li>' + esc(d.o[d.a]) + ' — ' + esc(d.why) + '</li>').join('') + '</ol></div>' +
    '</div>' +

    '<div class="exp-sec"><h3>٢) اشرح الدرس</h3>' +
      '<h4>ليه الدرس ده موجود؟</h4>' + P(s1.why) +
      '<h4>إيه الفكرة؟</h4>' + P(s1.what) +
      '<h4>إمتى تستخدمها</h4>' + UL(s1.when.use) +
      '<h4>وإمتى لأ</h4>' + UL(s1.when.not) +
      '<h4>مثال من واقعك</h4><div class="exp-ex"><b>' + esc(s1.life.h) + '</b>' + P(s1.life.p) + '</div>' +
      '<div class="exp-sum"><b>خلاصة في ٣ سطور</b>' + OL(s1.short) + '</div>' +
    '</div>' +

    '<div class="exp-sec"><h3>٣) الأسئلة بتيجي إزاي</h3>' + shapes +
      '<h4>المشتتات اللي بتتحط عادة</h4>' + UL(s2.distractors) +
      '<h4>إيه اللي بيخلي الطالب يغلط</h4>' + UL(s2.slips) +
    '</div>' +

    '<div class="exp-sec exp-solve"><h3>٤) إزاي تلاقي مفتاح السؤال</h3>' +
      '<h4>كلمات في السؤال بتدلك</h4><div class="exp-cues">' +
        s3.cues.map(c => '<div class="exp-cue"><span>' + esc(c[0]) + '</span><b>' + esc(c[1]) + '</b></div>').join('') +
      '</div>' +
      '<h4>خطوات تفكير مرتبة</h4>' + OL(s3.steps) +
      '<h4>مثال محلول خطوة بخطوة</h4><div class="exp-ex"><p class="q">' + esc(s3.worked.q) + '</p>' + OL(s3.worked.steps) + '</div>' +
      '<h4>جرّب بنفسك</h4><div class="exp-ex"><p class="q">' + esc(s3.practice.q) + '</p>' +
        '<ul class="opts">' + s3.practice.o.map(o => '<li>' + esc(o) + '</li>').join('') + '</ul>' +
        '<button class="btn sm exp-reveal" data-label="إظهر الإجابة">إظهر الإجابة</button>' +
        '<div class="exp-ans" hidden>' + UL(s3.practice.answer) + '</div></div>' +
    '</div>' +
  '</div>';
}

function renderTopic(subjectId, unitId) {
  const s = SUBJECTS.find(x => x.id === subjectId);
  const list = unitsFor(subjectId);
  const u = list.find(x => x.id === unitId);
  if (!s || !u) { location.hash = '#/'; return; }
  state.subjectId = subjectId; state.unitId = unitId;
  const idx = list.findIndex(x => x.id === unitId);
  $('#t-subject').textContent = s.name;
  $('#t-title').textContent = u.name;
  $('#t-title').dir = isEn(u.name) ? 'ltr' : 'rtl';
  $('#t-title').style.textAlign = isEn(u.name) ? 'left' : '';
  const src = u.source === 'ref'
    ? '<span class="fsrc book">من مرجع المنصة · ' + esc(u.srcNote || '') + '</span>'
    : u.source === 'book'
    ? '<span class="fsrc book">من الكتاب · ' + esc(u.srcNote || '') + '</span>'
    : '<span class="fsrc std">' + esc(u.srcNote || 'قواعد معيارية — مش من الكتاب') + '</span>';
  const mcq = u.qs.filter(q => q.type === 'mcq').length;
  const wr = u.qs.filter(q => q.type === 'essay').length;
  const exp = (typeof EXPLANATIONS !== 'undefined' && EXPLANATIONS[unitId]) ? EXPLANATIONS[unitId] : null;
  const nx = nextLessonOf(subjectId, unitId);
  const nextBtn = nx
    ? '<button class="btn btn-ghost wide" id="t-next">الدرس اللي بعده: ' + esc(nx.name) + ' →</button>'
    : '<a class="btn btn-ghost wide" id="t-back" href="#/s/' + subjectId + '">ارجع لدروس المادة →</a>';
  $('#t-body').innerHTML = (exp ? explainHTML(exp) : '') + src + (u.blocks || []).map(blockHTML).join('') +
    '<div class="fstart"><button class="btn btn-primary wide" id="t-start">ابدأ التمارين — ' + ar(u.qs.length) + ' تمرين</button>' +
    nextBtn +
    '<p class="tiny muted">الموضوع ' + ar(idx + 1) + ' من ' + ar(list.length) + ' · ' + ar(mcq) + ' اختياري + ' + ar(wr) + ' مكتوب</p></div>';
  $('#t-start').addEventListener('click', () => startQuiz(subjectId, unitId));
  const tNext = $('#t-next');
  if (tNext && nx) tNext.addEventListener('click', () => { location.hash = '#/t/' + subjectId + '/' + nx.id; });
  const expGo = $('#exp-go');
  if (expGo) expGo.addEventListener('click', () => {
    const t = $('#t-start');
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.querySelectorAll('.exp-reveal').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.nextElementSibling;
      if (!box || !box.classList.contains('exp-ans')) return;
      if (box.hasAttribute('hidden')) {
        box.removeAttribute('hidden');
        btn.textContent = 'اخفي الإجابة';
      } else {
        box.setAttribute('hidden', '');
        btn.textContent = btn.getAttribute('data-label') || 'إظهر الإجابة';
      }
    });
  });
}

/* ---------- router ---------- */
function show(name) {
  ['home', 'units', 'practice', 'result', 'solve', 'teacher', 'custom', 'topic'].forEach(v => { $('#view-' + v).hidden = v !== name; });
  $$('.nav-link').forEach(a => a.classList.remove('on'));
  if (name === 'home') $('[data-nav="home"].nav-link')?.classList.add('on');
  if (name === 'solve') $('[data-nav="solve"].nav-link')?.classList.add('on');
  if (name === 'teacher') $('[data-nav="teacher"].nav-link')?.classList.add('on');
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

function route() {
  const h = location.hash || '#/';
  if (h.startsWith('#/s/')) {
    const id = h.slice(4);
    if (!SUBJECTS.some(x => x.id === id)) { location.hash = '#/'; return; }
    renderUnits(id);
    show('units');
    return;
  }
  if (h.startsWith('#/p/')) {
    const rest = h.slice(4).split('/');
    const id = rest[0], uid = rest[1];
    if (!SUBJECTS.some(x => x.id === id) || !uid) { location.hash = '#/'; return; }
    if (state.subjectId !== id || state.unitId !== uid || !state.queue.length) startQuiz(id, uid);
    show('practice');
    renderQuestion();
    return;
  }
  if (h.startsWith('#/t/')) {
    const rest = h.slice(4).split('/');
    const id = rest[0], uid = rest[1];
    if (!SUBJECTS.some(x => x.id === id) || !uid) { location.hash = '#/'; return; }
    renderTopic(id, uid);
    show('topic');
    return;
  }
  if (h.startsWith('#/custom')) { renderCustom(); show('custom'); return; }
  if (h.startsWith('#/solve')) { renderSolver(); show('solve'); return; }
  if (h.startsWith('#/teacher')) { renderTeacher(); show('teacher'); return; }
  renderHome();
  show('home');
}

document.addEventListener('click', e => {
  const subj = e.target.closest('[data-subject]');
  if (subj) { location.hash = '#/s/' + subj.dataset.subject; return; }
  const topic = e.target.closest('[data-topic]');
  if (topic) { location.hash = '#/t/' + state.subjectId + '/' + topic.dataset.topic; return; }
  const unit = e.target.closest('[data-unit]');
  if (unit) { startQuiz(state.subjectId, unit.dataset.unit); return; }
  const nav = e.target.closest('[data-nav]');
  if (nav) { location.hash = '#/'; return; }
});

window.addEventListener('hashchange', route);
document.addEventListener('DOMContentLoaded', () => {
  route();
  $('#cta-start')?.addEventListener('click', () => {
    document.getElementById('subjects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('#s-go')?.addEventListener('click', solve);
  $('#t-send')?.addEventListener('click', sendTeacher);
  $('#t-text')?.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendTeacher(); } });
  $('#r-again')?.addEventListener('click', () => {
    if (state.unitId === 'custom' && customPick) {
      const u = buildCustomExam(customPick.ids, customPick.size);
      if (u) { CUSTOM_UNIT = u; state.unitId = null; startQuiz('coding', 'custom'); return; }
    }
    startQuiz(state.subjectId, state.unitId);
  });
  $('#r-picker')?.addEventListener('click', () => { location.hash = '#/custom'; });
  $('#c-all')?.addEventListener('click', () => { customLessons().forEach(u => customSel.add(u.id)); renderCustom(); });
  $('#c-none')?.addEventListener('click', () => { customSel = new Set(); renderCustom(); });
  $('#c-start')?.addEventListener('click', startCustomExam);
});
