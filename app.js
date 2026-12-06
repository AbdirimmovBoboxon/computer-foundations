import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { QUIZZES } from './data.js';

const app = document.getElementById('app');
const toastBox = document.getElementById('toast');
const connectionBadge = document.getElementById('connectionBadge');
const isConfigured = /^https:\/\/.+/.test(SUPABASE_URL) && !SUPABASE_URL.includes('HERE') && SUPABASE_ANON_KEY.length > 20 && !SUPABASE_ANON_KEY.includes('HERE');
let supabase = null;
if (isConfigured) {
  try {
    const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch (error) {
    console.error('Supabase JS yuklanmadi:', error);
  }
}

const state = {
  view: 'home',
  student: null,
  quiz: null,
  attemptKey: null,
  startedAt: null,
  index: 0,
  answers: {},
  onlineAttempt: false,
  teacherEmail: '',
  dashboardRows: [],
  selectedAttemptKey: null,
  dashboardFilter: '',
  refreshTimer: null,
  finishData: null
};

const esc = (value = '') => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const fmtTime = seconds => {
  const s = Math.max(0, Number(seconds) || 0);
  const mm = Math.floor(s / 60), ss = s % 60;
  return `${mm} daqiqa ${String(ss).padStart(2,'0')} soniya`;
};
const fmtDate = value => value ? new Date(value).toLocaleString('uz-UZ', {dateStyle:'short',timeStyle:'short'}) : '—';
const uuid = () => crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {const r=Math.random()*16|0;return (c==='x'?r:(r&0x3|0x8)).toString(16)});
const saveLocal = (key, data) => { try { localStorage.setItem(key, JSON.stringify(data)); } catch {} };
const readLocal = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; } };

function showToast(message, isError = false) {
  toastBox.textContent = message;
  toastBox.style.background = isError ? '#8f2536' : '#15205f';
  toastBox.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toastBox.classList.remove('show'), 3200);
}
function setConnectionBadge() {
  if (isConfigured) {
    connectionBadge.textContent = 'Bulut bazasi sozlangan';
    connectionBadge.classList.add('online');
  } else {
    connectionBadge.textContent = 'Demo rejim';
    connectionBadge.classList.remove('online');
  }
}
function stopRefreshTimer() {
  if (state.refreshTimer) window.clearInterval(state.refreshTimer);
  state.refreshTimer = null;
}
function setView(view) {
  stopRefreshTimer();
  state.view = view;
  render();
}
function getManualQuestions(quiz) { return quiz.questions.filter(q => q.type === 'manual'); }
function getAutoMax(quiz) { return quiz.questions.filter(q => q.type !== 'manual').reduce((n,q) => n + q.points, 0); }
function getQuestionSection(quiz, index) {
  let pos = 0;
  for (const section of quiz.sections || []) {
    const match = String(section.range).match(/(\d+)\s*[–-]\s*(\d+)/);
    const count = match ? Number(match[2]) - Number(match[1]) + 1 : quiz.questions.length;
    if (index < pos + count) return section;
    pos += count;
  }
  return {title:'Savol', range:'', type:''};
}
function getAnsweredCount() {
  if (!state.quiz) return 0;
  return state.quiz.questions.filter(q => {
    const val = state.answers[q.id];
    return val !== undefined && String(val).trim() !== '';
  }).length;
}
function getSectionProgress(quiz, section) {
  let idx = 0;
  for (const s of quiz.sections) {
    const match = String(s.range).match(/(\d+)\s*[–-]\s*(\d+)/);
    const count = match ? Number(match[2]) - Number(match[1]) + 1 : quiz.questions.length;
    if (s === section) return {start: idx, end: idx + count - 1};
    idx += count;
  }
  return {start:0,end:quiz.questions.length-1};
}
function renderHome() {
  const totalQuestions = QUIZZES.reduce((sum,q) => sum + q.questions.length, 0);
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <div class="eyebrow">O‘quv nazorati va bilimni baholash</div>
        <h1>Bilimingizni<br><span style="color:var(--purple)">sinab ko‘ring.</span></h1>
        <p>Computer Foundation, IT fanlari va Flowgorithm bo‘yicha testlarni bitta joyda ishlang. Ismingiz bilan kiring, bo‘limni tanlang va natijangizni darhol ko‘ring.</p>
        <div class="hero-actions">
          <button class="btn btn-primary" data-action="student-start">Test ishlashni boshlash <span>→</span></button>
          <button class="btn btn-ghost" data-action="teacher-login">Ustoz kabineti</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true"><div class="orbit"><div class="orbit-center">&lt;/&gt;</div><div class="orbit-chip one">A</div><div class="orbit-chip two">✓</div><div class="orbit-chip three">01</div><div class="orbit-chip four">{ }</div></div></div>
    </section>
    <section class="stats-row">
      <div class="stat-card"><div class="stat-value">${QUIZZES.length}</div><div class="stat-label">Test bo‘limi</div></div>
      <div class="stat-card"><div class="stat-value">${totalQuestions}</div><div class="stat-label">Savol va topshiriq</div></div>
      <div class="stat-card"><div class="stat-value">A–D</div><div class="stat-label">Tanlovli savollar</div></div>
      <div class="stat-card"><div class="stat-value">100%</div><div class="stat-label">Natijalar kuzatuvi*</div></div>
    </section>
    <div class="section-head"><div><h2>Test bo‘limlari</h2><p>Kerakli yo‘nalishni tanlang.</p></div><span class="pending-tag">4 ta to‘plam</span></div>
    <section class="quiz-grid">${QUIZZES.map((q,i)=>quizCard(q,i)).join('')}</section>
    <div class="info-strip">* O‘quvchilar natijalarini barcha qurilmalardan ko‘rish uchun Supabase bazasini sozlash kerak. Demo rejimda natijalar faqat shu brauzerda saqlanadi.</div>
  `;
}
function quizCard(quiz, index) {
  const manualCount = getManualQuestions(quiz).length;
  const icons = ['CF','IT','60','40'];
  return `<article class="quiz-card"><div class="quiz-card-top"><div class="quiz-icon">${icons[index] || 'Q'}</div><span class="score-pill">${quiz.points} ball</span></div><h3>${esc(quiz.title)}</h3><p>${esc(quiz.description)}</p><div class="quiz-meta"><span>▦ ${quiz.questions.length} ta topshiriq</span><span>✎ ${manualCount} ta yozma/amaliy</span></div><div class="small muted">Testni boshlash uchun avval ism bilan kiring.</div></article>`;
}
function renderStudentStart() {
  app.innerHTML = `<a class="back-link" href="#" data-action="home">← Bosh sahifa</a>
    <div class="form-wrap"><div class="panel">
      <div class="eyebrow">O‘quvchi kabineti</div><h2>Testga kirish</h2><p class="muted small">Davom etish uchun ism-familiyangizni kiriting. O‘quvchi akkaunti yoki parol talab qilinmaydi.</p>
      <form id="studentForm">
        <div class="field"><label for="studentName">Ism-familiya *</label><input id="studentName" name="studentName" required minlength="3" maxlength="100" placeholder="Masalan: Ali Valiyev" autocomplete="name" /></div>
        <div class="field"><label for="studentGroup">Guruh / sinf (ixtiyoriy)</label><input id="studentGroup" name="studentGroup" maxlength="50" placeholder="Masalan: 8-A" /></div>
        <button class="btn btn-primary btn-block" type="submit">Davom etish →</button>
      </form>
      <div class="form-note">Ism natijalar jadvalida ko‘rinadi. Parolni faqat ustoz kabineti talab qiladi.</div>
    </div></div>`;
    setTimeout(()=>document.getElementById('studentName')?.focus(),0);
}
function renderCatalog() {
  const student = state.student;
  app.innerHTML = `<a class="back-link" href="#" data-action="student-start">← Ismni o‘zgartirish</a>
    <div class="section-head"><div><div class="eyebrow">Xush kelibsiz, ${esc(student.name)}</div><h2>Qaysi testni ishlaysiz?</h2><p>${student.group ? `Guruh: ${esc(student.group)} · ` : ''}Test yakunida avtomatik ball ko‘rsatiladi. Yozma topshiriqlar ustoz tomonidan tekshiriladi.</p></div></div>
    <section class="quiz-grid">${QUIZZES.map((q,i)=>`<article class="quiz-card"><div class="quiz-card-top"><div class="quiz-icon">${['CF','IT','60','40'][i]}</div><span class="score-pill">${q.points} ball</span></div><h3>${esc(q.title)}</h3><p>${esc(q.description)}</p><div class="quiz-meta"><span>▦ ${q.questions.length} ta topshiriq</span><span>⌛ ${getManualQuestions(q).length} ta ustoz tekshiradi</span></div><button class="btn btn-primary" data-action="start-quiz" data-quiz="${q.id}">Testni boshlash →</button></article>`).join('')}</section>
    <div class="info-strip">Har bir test alohida urinish sifatida qayd etiladi. Testni topshirgach, avtomatik natijangizni ko‘rasiz.</div>`;
}
async function startQuiz(quizId) {
  const quiz = QUIZZES.find(q => q.id === quizId);
  if (!quiz || !state.student) return;
  state.quiz = quiz;
  state.attemptKey = uuid();
  state.startedAt = Date.now();
  state.index = 0;
  state.answers = {};
  state.finishData = null;
  state.onlineAttempt = false;
  if (supabase) {
    const { error } = await supabase.from('attempts').insert({
      attempt_key: state.attemptKey,
      student_name: state.student.name,
      group_name: state.student.group || null,
      quiz_id: quiz.id,
      quiz_title: quiz.title,
      total_questions: quiz.questions.length,
      max_points: quiz.points,
      started_at: new Date(state.startedAt).toISOString()
    });
    if (!error) state.onlineAttempt = true;
    else showToast('Bulut bazasiga ulanish amalga oshmadi. Demo rejimda davom etadi.', true);
  }
  if (!state.onlineAttempt) {
    const local = readLocal('csf_local_attempts', []);
    local.unshift({attempt_key:state.attemptKey,student_name:state.student.name,group_name:state.student.group,quiz_id:quiz.id,quiz_title:quiz.title,started_at:new Date(state.startedAt).toISOString(),local:true});
    saveLocal('csf_local_attempts',local.slice(0,100));
  }
  if (state.onlineAttempt) recordProgress();
  setView('quiz');
}
async function recordProgress() {
  if (!state.onlineAttempt || !supabase || !state.quiz) return;
  const event = {
    attempt_key: state.attemptKey,
    event_type: 'progress',
    progress: getAnsweredCount(),
    elapsed_seconds: Math.floor((Date.now()-state.startedAt)/1000),
    details: {current_question:state.index+1, total_questions:state.quiz.questions.length, section:getQuestionSection(state.quiz,state.index).title}
  };
  const {error} = await supabase.from('attempt_events').insert(event);
  if (error) console.warn('Progress event:',error.message);
}
function renderQuestion() {
  const quiz = state.quiz;
  if (!quiz) return renderCatalog();
  const i = state.index;
  const q = quiz.questions[i];
  const section = getQuestionSection(quiz,i);
  const answered = getAnsweredCount();
  const progress = Math.round((answered / quiz.questions.length)*100);
  const val = state.answers[q.id] ?? '';
  const labelType = q.type === 'manual' ? 'Yozma / amaliy · ustoz tekshiradi' : q.type === 'fill' ? 'Bo‘sh joyni to‘ldirish' : q.options?.length > 4 ? 'Moslashtirish' : 'Bitta javobni tanlang';
  let questionControl = '';
  if (q.type === 'mcq') {
    questionControl = `<div class="options">${q.options.map((option,j)=>{const key=String.fromCharCode(65+j);return `<button class="option ${val===key?'selected':''}" type="button" data-action="choose" data-question="${q.id}" data-value="${key}"><span class="option-key">${key}</span><span class="option-text">${esc(option)}</span></button>`;}).join('')}</div>`;
  } else if (q.type === 'fill') {
    questionControl = `<div class="field"><label for="answerText">Javobingiz</label><input id="answerText" data-answer-id="${q.id}" value="${esc(val)}" placeholder="Javobni kiriting..." autocomplete="off" /></div>`;
  } else {
    questionControl = `<div class="field"><label for="answerText">Javobingiz</label><textarea id="answerText" data-answer-id="${q.id}" placeholder="Fikringizni yoki bajargan ishingizni yozing...">${esc(val)}</textarea><div class="form-note">Bu topshiriqni ustoz tekshiradi. Matn yozib, keyingi savolga o‘ting.</div></div>`;
  }
  const image = q.image ? `<img class="question-image" src="${esc(q.image)}" alt="Kitobdagi blok-sxema elementlari: 1–7 shakl" />` : '';
  const {start,end} = getSectionProgress(quiz,section);
  app.innerHTML = `
    <div class="teacher-toolbar"><div><a class="back-link" href="#" data-action="catalog">← Testlar ro‘yxati</a><div class="eyebrow">${esc(quiz.short)} · ${esc(section.title)}</div><h2 style="margin:4px 0 0">${esc(quiz.title)}</h2><div class="small muted">O‘quvchi: ${esc(state.student.name)} ${state.student.group?`· ${esc(state.student.group)}`:''}</div></div><span class="score-pill">${quiz.points} ball</span></div>
    <div class="quiz-layout">
      <section class="question-panel">
        <div class="question-top"><span class="question-count">SAVOL ${i+1} / ${quiz.questions.length}</span><span class="question-type">${esc(labelType)} · ${q.points} ball</span></div>
        <div class="progress"><span style="width:${progress}%"></span></div>
        <h3 class="question-title">${esc(q.text)}</h3>
        ${image}
        ${questionControl}
        <div class="question-actions">
          <button class="btn btn-ghost" data-action="previous" ${i===0?'disabled':''}>← Oldingi</button>
          ${i < quiz.questions.length-1 ? `<button class="btn btn-primary" data-action="next">Keyingi savol →</button>` : `<button class="btn btn-primary" data-action="finish">Testni topshirish ✓</button>`}
        </div>
      </section>
      <aside class="quiz-side">
        <div class="side-card"><div class="side-title">Bajarilish</div><div class="side-value">${answered}/${quiz.questions.length}</div><div class="small muted">Javob berilgan savollar</div><div class="progress" style="margin:12px 0 0"><span style="width:${progress}%"></span></div></div>
        <div class="side-card"><div class="side-title">Savollar xaritasi</div><div class="question-map">${quiz.questions.map((qq,j)=>`<button class="q-dot ${j===i?'active':''} ${state.answers[qq.id]!==undefined && String(state.answers[qq.id]).trim()!==''?'done':''}" data-action="jump" data-index="${j}" title="${j+1}-savol">${j+1}</button>`).join('')}</div><div class="form-note">Yashil — javob berilgan. To‘q ko‘k — hozirgi savol.</div></div>
        <div class="side-card"><div class="side-title">Bo‘lim</div><strong class="small">${esc(section.title)}</strong><div class="form-note">Savollar: ${section.range || `${start+1}–${end+1}`}</div></div>
        <div class="side-card"><div class="side-title">Vaqt</div><div class="side-value" id="elapsedDisplay">${fmtTime(Math.floor((Date.now()-state.startedAt)/1000))}</div><div class="small muted">Test boshlanganidan beri</div></div>
      </aside>
    </div>`;
  const elapsed = document.getElementById('elapsedDisplay');
  if (elapsed) {
    clearInterval(renderQuestion.timer);
    renderQuestion.timer = setInterval(()=>{ if(state.view==='quiz' && elapsed.isConnected) elapsed.textContent=fmtTime(Math.floor((Date.now()-state.startedAt)/1000)); else clearInterval(renderQuestion.timer); },1000);
  }
}
function normalize(value){return String(value??'').trim().toLowerCase().replace(/[‘’`']/g,"'").replace(/\s+/g,' ');}
function evaluateQuiz(quiz, answers) {
  let autoScore=0, autoMax=0, correctCount=0, pendingMax=0, answered=0;
  const perQuestion={};
  for (const q of quiz.questions) {
    const answer=answers[q.id];
    if(answer!==undefined && String(answer).trim()!=='') answered++;
    if(q.type==='manual') { pendingMax += q.points; perQuestion[q.id]={kind:'manual',points:0,max:q.points}; continue; }
    autoMax += q.points;
    let ok=false;
    if(q.type==='mcq') ok=answer===q.correct;
    if(q.type==='fill') ok=(q.accepted||[]).some(a=>normalize(a)===normalize(answer));
    if(ok){autoScore+=q.points;correctCount++;}
    perQuestion[q.id]={kind:q.type,correct:ok,points:ok?q.points:0,max:q.points,correctAnswer:q.type==='mcq'?q.options[q.correct.charCodeAt(0)-65]:(q.accepted||[])[0]};
  }
  return {autoScore,autoMax,pendingMax,correctCount,answered,perQuestion,totalMax:quiz.points};
}
async function finishQuiz() {
  if (!state.quiz) return;
  const missing = state.quiz.questions.filter(q => state.answers[q.id] === undefined || String(state.answers[q.id]).trim()==='').length;
  const ok = window.confirm(missing ? `${missing} ta savolga javob berilmagan. Shunday bo‘lsa ham testni topshirasizmi?` : 'Testni topshirishni tasdiqlaysizmi?');
  if (!ok) return;
  const result=evaluateQuiz(state.quiz,state.answers);
  const elapsed=Math.floor((Date.now()-state.startedAt)/1000);
  state.finishData={...result,elapsed,answers:{...state.answers}};
  if(state.onlineAttempt && supabase){
    const {error}=await supabase.from('attempt_events').insert({
      attempt_key:state.attemptKey,
      event_type:'submitted',
      progress:state.quiz.questions.length,
      auto_score:result.autoScore,
      auto_max:result.autoMax,
      pending_points:result.pendingMax,
      elapsed_seconds:elapsed,
      details:{answers:state.answers,auto_score:result.autoScore,auto_max:result.autoMax,pending_points:result.pendingMax,total_points:result.totalMax,correct_count:result.correctCount,answered_count:result.answered,total_questions:state.quiz.questions.length}
    });
    if(error) showToast('Test topshirildi, lekin natijani bulutga yuborishda xatolik bor.',true);
  } else {
    const local=readLocal('csf_local_results',[]);
    local.unshift({attempt_key:state.attemptKey,student_name:state.student.name,group_name:state.student.group,quiz_id:state.quiz.id,quiz_title:state.quiz.title,started_at:new Date(state.startedAt).toISOString(),elapsed_seconds:elapsed,...result,answers:state.answers});
    saveLocal('csf_local_results',local.slice(0,150));
  }
  setView('result');
}
function renderResult() {
  const quiz=state.quiz, r=state.finishData;
  if(!quiz || !r) return renderCatalog();
  const percent=r.autoMax?Math.round(r.autoScore/r.autoMax*100):0;
  const manualCount=getManualQuestions(quiz).length;
  app.innerHTML=`<a class="back-link" href="#" data-action="catalog">← Testlar ro‘yxatiga qaytish</a>
    <section class="result-hero"><div><div class="eyebrow" style="color:#d7c4ff">${esc(quiz.short)} · natija</div><h2>Test yakunlandi, ${esc(state.student.name)}!</h2><p>Avtomatik tekshiriladigan savollar baholandi. Yozma va amaliy topshiriqlar ustoz tekshiruvini kutadi.</p></div><div><div class="result-number">${r.autoScore}<span style="font-size:19px;opacity:.75">/${r.autoMax}</span></div><div class="small" style="color:#dce2ff">Avtomatik ball</div></div></section>
    <section class="result-grid">
      <div class="result-stat"><strong>${percent}%</strong><span>Avtomatik savollar foizi</span></div>
      <div class="result-stat"><strong>${r.correctCount}</strong><span>To‘g‘ri javoblar</span></div>
      <div class="result-stat"><strong>${r.answered}/${quiz.questions.length}</strong><span>Javob berilgan topshiriqlar</span></div>
      <div class="result-stat"><strong>${r.pendingMax}</strong><span>Ustoz baholaydigan maksimal ball</span></div>
      <div class="result-stat"><strong>${fmtTime(r.elapsed)}</strong><span>Sarflangan vaqt</span></div>
      <div class="result-stat"><strong>${quiz.points}</strong><span>Umumiy maksimal ball</span></div>
    </section>
    ${manualCount?`<div class="info-strip">${manualCount} ta yozma/amaliy topshiriq (${r.pendingMax} ball) ustoz tomonidan tekshiriladi. Yakuniy ball ustoz baholagandan keyin aniqlanadi.</div>`:''}
    <div class="section-head"><div><h2>Javoblarni ko‘rib chiqish</h2><p>To‘g‘ri va noto‘g‘ri javoblaringiz.</p></div></div>
    <div class="review-list">${quiz.questions.map((q,i)=>{
      const val=r.answers[q.id]; const ev=r.perQuestion[q.id];
      if(q.type==='manual') return `<div class="review-item"><div class="review-status" style="color:#986b1b">${i+1}. USTOZ TEKSHIRADI · ${q.points} ballgacha</div><p>${esc(q.text)}</p><div class="answer-preview">${esc(val||'Javob kiritilmagan')}</div></div>`;
      const status=ev.correct?'<span class="correct-text">To‘g‘ri · +1 ball</span>':'<span class="wrong-text">Noto‘g‘ri · 0 ball</span>';
      const correct=q.type==='mcq'?`${q.correct}) ${q.options[q.correct.charCodeAt(0)-65]}`:(q.accepted||[])[0];
      const selected=q.type==='mcq' && val ? `${val}) ${q.options[val.charCodeAt(0)-65]}` : (val || 'Javob berilmagan');
      return `<div class="review-item"><div class="review-status">${i+1}. ${status}</div><p>${esc(q.text)}</p><div class="small muted">Sizning javobingiz: ${esc(selected)}</div>${!ev.correct?`<div class="correct-text">To‘g‘ri javob: ${esc(correct)}</div>`:''}</div>`;
    }).join('')}</div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px"><button class="btn btn-primary" data-action="catalog">Boshqa testni ishlash</button><button class="btn btn-ghost" data-action="home">Bosh sahifa</button></div>`;
}
function renderTeacherLogin() {
  app.innerHTML=`<a class="back-link" href="#" data-action="home">← Bosh sahifa</a><div class="form-wrap"><div class="panel">
    <div class="eyebrow">Faqat ustoz uchun</div><h2>Ustoz kabinetiga kirish</h2><p class="muted small">Ustoz akkaunti Supabase Auth’da oldindan yaratiladi. O‘quvchilar uchun login-parol talab qilinmaydi.</p>
    ${!isConfigured?`<div class="info-strip">Supabase hali sozlanmagan. Avval <strong>config.js</strong> fayliga Project URL va publishable/anon key kiriting, so‘ng SQL sxemasini ishga tushiring.</div>`:''}
    <form id="teacherLoginForm">
      <div class="field"><label for="teacherEmail">Email</label><input id="teacherEmail" type="email" required autocomplete="username" placeholder="ustoz@example.com" /></div>
      <div class="field"><label for="teacherPassword">Parol</label><input id="teacherPassword" type="password" required autocomplete="current-password" placeholder="Parolingiz" /></div>
      <button class="btn btn-primary btn-block" type="submit" ${!isConfigured?'disabled':''}>Xavfsiz kirish →</button>
    </form>
    <div class="form-note">Ustoz paroli sayt kodida saqlanmaydi. Kirish Supabase Auth orqali tekshiriladi.</div>
  </div></div>`;
}
async function teacherLogin(email,password) {
  if(!supabase){showToast('Avval Supabase sozlamalarini kiriting.',true);return;}
  const btn=document.querySelector('#teacherLoginForm button[type="submit"]'); if(btn){btn.disabled=true;btn.textContent='Tekshirilmoqda...';}
  const {data,error}=await supabase.auth.signInWithPassword({email,password});
  if(error){showToast('Email yoki parol noto‘g‘ri, yoki Supabase sozlanmagan.',true);if(btn){btn.disabled=false;btn.textContent='Xavfsiz kirish →';}return;}
  state.teacherEmail=data.user?.email||email;
  await loadTeacherDashboard();
}
async function loadTeacherDashboard() {
  if(!supabase){setView('teacher-login');return;}
  const {data: attempts,error:aErr}=await supabase.from('attempts').select('*').order('started_at',{ascending:false}).limit(500);
  if(aErr){showToast('Ustoz huquqi aniqlanmadi yoki RLS siyosati sozlanmagan.',true);await supabase.auth.signOut();setView('teacher-login');return;}
  const {data:events,error:eErr}=await supabase.from('attempt_events').select('*').order('created_at',{ascending:false}).limit(3000);
  if(eErr){showToast('Natija voqealarini o‘qib bo‘lmadi.',true);return;}
  const eventMap={};
  for(const event of events||[]){(eventMap[event.attempt_key] ||= []).push(event);}
  state.dashboardRows=(attempts||[]).map(attempt=>{
    const ev=eventMap[attempt.attempt_key]||[];
    const submitted=ev.find(e=>e.event_type==='submitted');
    const graded=ev.find(e=>e.event_type==='graded');
    const latest=ev[0]||null;
    return {attempt,events:ev,submitted,graded,latest};
  });
  state.view='teacher-dashboard';
  renderTeacherDashboard();
  state.refreshTimer=window.setInterval(()=>{if(state.view==='teacher-dashboard') refreshTeacherDashboard(true);},20000);
}
async function refreshTeacherDashboard(silent=false) {
  if(!supabase) return;
  const {data: attempts,error:aErr}=await supabase.from('attempts').select('*').order('started_at',{ascending:false}).limit(500);
  const {data: events,error:eErr}=await supabase.from('attempt_events').select('*').order('created_at',{ascending:false}).limit(3000);
  if(aErr||eErr){if(!silent)showToast('Jadvalni yangilab bo‘lmadi.',true);return;}
  const eventMap={}; for(const e of events||[]){(eventMap[e.attempt_key] ||= []).push(e);}
  state.dashboardRows=(attempts||[]).map(attempt=>{const ev=eventMap[attempt.attempt_key]||[];return {attempt,events:ev,submitted:ev.find(e=>e.event_type==='submitted'),graded:ev.find(e=>e.event_type==='graded'),latest:ev[0]||null};});
  renderTeacherDashboard();
}
function resultScore(row){const auto=Number(row.submitted?.auto_score||0);const manual=Number(row.graded?.details?.manual_score||0);return auto+manual;}
function pendingManual(row){
  const quiz=QUIZZES.find(q=>q.id===row.attempt.quiz_id); if(!quiz||!row.submitted) return getManualQuestions(quiz||{questions:[]}).length;
  const grades=row.graded?.details?.grades||{};
  return getManualQuestions(quiz).filter(q=>!grades[q.id]).length;
}
function statusFor(row){if(row.submitted)return {text:pendingManual(row)?'Ustoz tekshiradi':'Yakunlangan',css:pendingManual(row)?'pending':'done'};return {text:'Jarayonda',css:'progress'};}
function renderTeacherDashboard() {
  const rows=state.dashboardRows||[];
  const finished=rows.filter(r=>r.submitted).length;
  const inProgress=rows.length-finished;
  const avg=rows.filter(r=>r.submitted).length ? Math.round(rows.filter(r=>r.submitted).reduce((s,r)=>s+resultScore(r),0)/rows.filter(r=>r.submitted).length) : 0;
  const filter=state.dashboardFilter.toLowerCase();
  const filtered=rows.filter(r=>`${r.attempt.student_name} ${r.attempt.group_name||''} ${r.attempt.quiz_title}`.toLowerCase().includes(filter));
  app.innerHTML=`<div class="teacher-toolbar"><div><div class="eyebrow">Ustoz boshqaruv paneli</div><h2 style="margin:4px 0">O‘quvchilar natijalari</h2><div class="small muted">Kirish: ${esc(state.teacherEmail||'Ustoz')}</div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-small" data-action="refresh-dashboard">↻ Yangilash</button><button class="btn btn-secondary btn-small" data-action="export-csv">CSV yuklash</button><button class="btn btn-danger btn-small" data-action="teacher-logout">Chiqish</button></div></div>
    <section class="teacher-cards"><div class="teacher-stat"><strong>${rows.length}</strong><span>Jami urinishlar</span></div><div class="teacher-stat"><strong>${finished}</strong><span>Yakunlangan</span></div><div class="teacher-stat"><strong>${inProgress}</strong><span>Jarayonda</span></div><div class="teacher-stat"><strong>${avg}</strong><span>O‘rtacha ball (yakunlangan)</span></div></section>
    <div class="panel" style="padding:18px"><div class="teacher-toolbar"><div><h3 style="margin:0">Barcha urinishlar</h3><div class="small muted">Sahifa har 20 soniyada yangilanadi.</div></div><div style="min-width:min(280px,100%)"><input class="field-input" id="dashboardSearch" value="${esc(state.dashboardFilter)}" placeholder="O‘quvchi, guruh yoki test bo‘yicha qidirish" style="width:100%;padding:10px 12px;border:1px solid var(--line);border-radius:10px;font:12px Inter" /></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>O‘quvchi</th><th>Guruh</th><th>Test</th><th>Holat</th><th>Ball</th><th>Foiz</th><th>Boshlangan</th><th>Vaqt</th><th></th></tr></thead><tbody>${filtered.map(r=>{
        const st=statusFor(r); const max=Number(r.attempt.max_points||0); const score=resultScore(r); const completed=!!r.submitted; const percent=completed&&max?Math.round(score/max*100):'—';
        const duration=r.submitted?.elapsed_seconds ?? r.latest?.elapsed_seconds ?? '—';
        return `<tr><td><strong>${esc(r.attempt.student_name)}</strong></td><td>${esc(r.attempt.group_name||'—')}</td><td>${esc(r.attempt.quiz_title)}</td><td><span class="status ${st.css}">${st.text}</span></td><td class="score-cell">${completed?`${score} / ${max}`:`${r.latest?.progress||0} / ${r.attempt.total_questions}`}</td><td>${percent==='—'?'—':`${percent}%`}</td><td>${fmtDate(r.attempt.started_at)}</td><td>${duration==='—'?'—':fmtTime(duration)}</td><td><button class="btn btn-ghost btn-small" data-action="attempt-detail" data-attempt="${r.attempt.attempt_key}">Ko‘rish</button></td></tr>`;
      }).join('')||`<tr><td colspan="9" class="empty-state">Hozircha natija yo‘q. O‘quvchilar test ishlagach shu yerda ko‘rinadi.</td></tr>`}</tbody></table></div>
    </div>
    ${state.selectedAttemptKey?renderAttemptDetail(state.selectedAttemptKey):''}
    <div class="info-strip">O‘quvchilar ism bilan kiradi, alohida parol olmaydi. Ustoz panelidagi javoblar va ballar faqat Supabase’da ustoz huquqi berilgan akkauntga ko‘rinadi.</div>`;
}
function renderAttemptDetail(attemptKey) {
  const row=state.dashboardRows.find(r=>r.attempt.attempt_key===attemptKey);
  if(!row)return '';
  const quiz=QUIZZES.find(q=>q.id===row.attempt.quiz_id);
  const submitted=row.submitted;
  const answers=submitted?.details?.answers||{};
  const previousGrades=row.graded?.details?.grades||{};
  const manualQs=quiz?getManualQuestions(quiz):[];
  const autoScore=Number(submitted?.auto_score||0);
  return `<div class="panel details-panel" id="attemptDetail"><div class="teacher-toolbar"><div><div class="eyebrow">Urinish tafsilotlari</div><h3 style="font-size:17px;margin:3px 0">${esc(row.attempt.student_name)} · ${esc(row.attempt.quiz_title)}</h3><div class="small muted">${esc(row.attempt.group_name||'Guruh ko‘rsatilmagan')} · ${fmtDate(row.attempt.started_at)}</div></div><button class="btn btn-ghost btn-small" data-action="close-detail">Yopish</button></div>
    ${!submitted?`<div class="info-strip">O‘quvchi testni boshlagan, lekin hali topshirmagan. Hozirgi progress: ${row.latest?.progress||0} / ${row.attempt.total_questions}.</div>`:`<div class="two-col"><div class="muted-box"><strong>Avtomatik ball: ${autoScore} / ${submitted.auto_max||0}</strong><br/>To‘g‘ri javoblar: ${submitted.details?.correct_count??0}</div><div class="muted-box"><strong>Ustoz bahosi: ${row.graded?.details?.manual_score||0} / ${submitted.pending_points||0}</strong><br/>Jami: ${resultScore(row)} / ${row.attempt.max_points}</div></div>`}
    ${submitted?`<div class="section-head"><div><h3>O‘quvchi javoblari</h3><p>Avtomatik tekshirilgan javoblar va yozma topshiriqlar.</p></div></div>
      <div class="review-list">${quiz.questions.map((q,i)=>{
        const value=answers[q.id];
        if(q.type==='manual'){
          const existing=previousGrades[q.id]||{};
          return `<div class="grade-block"><div class="review-status" style="color:#8a641b">${i+1}. USTOZ BAHOLAYDI · ${q.points} ballgacha</div><p><strong>${esc(q.text)}</strong></p><div class="answer-preview">${esc(value||'Javob kiritilmagan')}</div><div class="grade-controls" style="margin-top:10px"><select class="grade-select" data-grade="${q.id}">${Array.from({length:q.points+1},(_,n)=>`<option value="${n}" ${Number(existing.score??0)===n?'selected':''}>${n} / ${q.points} ball</option>`).join('')}</select><input class="grade-select" data-comment="${q.id}" placeholder="Ustoz izohi (ixtiyoriy)" value="${esc(existing.comment||'')}"/><span class="small muted">Baholash</span></div></div>`;
        }
        let correct=''; let ok=false;
        if(q.type==='mcq'){ok=value===q.correct;correct=q.options[q.correct.charCodeAt(0)-65];}
        if(q.type==='fill'){ok=(q.accepted||[]).some(a=>normalize(a)===normalize(value));correct=(q.accepted||[])[0];}
        const selected=q.type==='mcq' && value ? `${value}) ${q.options[value.charCodeAt(0)-65]}` : (value||'—');
        return `<div class="review-item"><div class="review-status">${i+1}. ${ok?'<span class="correct-text">To‘g‘ri</span>':'<span class="wrong-text">Noto‘g‘ri</span>'}</div><p>${esc(q.text)}</p><div class="small muted">Javob: ${esc(selected)}</div>${!ok?`<div class="correct-text">Kalit: ${esc(correct)}</div>`:''}</div>`;
      }).join('')}</div>
      <div style="display:flex;justify-content:flex-end;margin-top:15px"><button class="btn btn-primary" data-action="save-grades" data-attempt="${row.attempt.attempt_key}">Baholarni saqlash</button></div>`:''}
  </div>`;
}
async function saveGrades(attemptKey) {
  const row=state.dashboardRows.find(r=>r.attempt.attempt_key===attemptKey);
  const quiz=QUIZZES.find(q=>q.id===row?.attempt.quiz_id);
  if(!row||!quiz||!supabase)return;
  const grades={};let manualScore=0;
  for(const q of getManualQuestions(quiz)){
    const scoreEl=document.querySelector(`[data-grade="${q.id}"]`);
    const commentEl=document.querySelector(`[data-comment="${q.id}"]`);
    const score=Math.min(q.points,Math.max(0,Number(scoreEl?.value||0)));
    const comment=commentEl?.value||'';
    grades[q.id]={score,comment};manualScore+=score;
  }
  const {error}=await supabase.from('attempt_events').insert({attempt_key:attemptKey,event_type:'graded',progress:quiz.questions.length,auto_score:row.submitted?.auto_score||0,auto_max:row.submitted?.auto_max||0,manual_score:manualScore,pending_points:0,elapsed_seconds:row.submitted?.elapsed_seconds||0,details:{grades,manual_score:manualScore,graded_by:state.teacherEmail}});
  if(error){showToast('Baholar saqlanmadi. SQL siyosatlarini tekshiring.',true);return;}
  showToast('Ustoz baholari saqlandi.');
  await refreshTeacherDashboard(true);
  state.selectedAttemptKey=attemptKey;renderTeacherDashboard();
}
function exportCsv() {
  const rows=state.dashboardRows||[];
  const csvRows=[['O‘quvchi','Guruh','Test','Holat','Ball','Maksimal ball','Foiz','Boshlangan vaqt','Sarflangan soniya']];
  for(const r of rows){const max=Number(r.attempt.max_points||0),score=resultScore(r),done=!!r.submitted;csvRows.push([r.attempt.student_name,r.attempt.group_name||'',r.attempt.quiz_title,statusFor(r).text,done?score:(r.latest?.progress||0),done?max:r.attempt.total_questions,done&&max?Math.round(score/max*100)+'%':'',r.attempt.started_at,r.submitted?.elapsed_seconds??r.latest?.elapsed_seconds??'']);}
  const csv='\uFEFF'+csvRows.map(row=>row.map(cell=>`"${String(cell??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='oquvchilar_natijalari.csv';a.click();URL.revokeObjectURL(url);
}
function render() {
  switch(state.view){
    case 'home':renderHome();break;
    case 'student-start':renderStudentStart();break;
    case 'catalog':renderCatalog();break;
    case 'quiz':renderQuestion();break;
    case 'result':renderResult();break;
    case 'teacher-login':renderTeacherLogin();break;
    case 'teacher-dashboard':renderTeacherDashboard();break;
    default:state.view='home';renderHome();
  }
}

app.addEventListener('click', async event=>{
  const actionEl=event.target.closest('[data-action]'); if(!actionEl)return;
  const action=actionEl.dataset.action;
  if(action==='home'){state.quiz=null;state.finishData=null;setView('home');}
  if(action==='student-start'){setView('student-start');}
  if(action==='catalog'){setView('catalog');}
  if(action==='teacher-login'){setView('teacher-login');}
  if(action==='choose'){
    state.answers[actionEl.dataset.question]=actionEl.dataset.value;
    renderQuestion();
  }
  if(action==='jump'){
    await recordProgress();state.index=Number(actionEl.dataset.index);renderQuestion();
  }
  if(action==='previous'){
    if(state.index>0){await recordProgress();state.index--;renderQuestion();}
  }
  if(action==='next'){
    await recordProgress();state.index=Math.min(state.quiz.questions.length-1,state.index+1);renderQuestion();
  }
  if(action==='finish') await finishQuiz();
  if(action==='start-quiz') await startQuiz(actionEl.dataset.quiz);
  if(action==='refresh-dashboard') await refreshTeacherDashboard();
  if(action==='attempt-detail'){state.selectedAttemptKey=actionEl.dataset.attempt;renderTeacherDashboard();document.getElementById('attemptDetail')?.scrollIntoView({behavior:'smooth',block:'start'});}
  if(action==='close-detail'){state.selectedAttemptKey=null;renderTeacherDashboard();}
  if(action==='save-grades') await saveGrades(actionEl.dataset.attempt);
  if(action==='export-csv') exportCsv();
  if(action==='teacher-logout'){
    if(supabase) await supabase.auth.signOut();state.teacherEmail='';state.dashboardRows=[];state.selectedAttemptKey=null;setView('home');showToast('Kabinetdan chiqdingiz.');
  }
});
app.addEventListener('input', event=>{
  const answerId=event.target.dataset.answerId;
  if(answerId){state.answers[answerId]=event.target.value;return;}
  if(event.target.id==='dashboardSearch'){
    const pos=event.target.selectionStart;
    state.dashboardFilter=event.target.value;
    const active=document.activeElement;
    const value=event.target.value;
    // Update only the table, then restore focus and caret.
    renderTeacherDashboard();
    const input=document.getElementById('dashboardSearch');
    if(input){input.focus();input.setSelectionRange(pos,pos);}
  }
});
app.addEventListener('submit', async event=>{
  event.preventDefault();
  if(event.target.id==='studentForm'){
    const name=document.getElementById('studentName').value.trim();
    const group=document.getElementById('studentGroup').value.trim();
    if(name.length<3){showToast('Ism-familiyani to‘liq kiriting.',true);return;}
    state.student={name,group};setView('catalog');
  }
  if(event.target.id==='teacherLoginForm'){
    const email=document.getElementById('teacherEmail').value.trim();
    const password=document.getElementById('teacherPassword').value;
    await teacherLogin(email,password);
  }
});

document.getElementById('teacherNav').addEventListener('click',()=>setView('teacher-login'));
document.getElementById('brandHome').addEventListener('click',e=>{e.preventDefault();setView('home');});
setConnectionBadge();
render();
if (supabase) {
  supabase.auth.getSession().then(({ data }) => {
    if (data?.session?.user) {
      state.teacherEmail = data.session.user.email || '';
      loadTeacherDashboard();
    }
  }).catch(error => console.warn('Auth session:', error));
}
