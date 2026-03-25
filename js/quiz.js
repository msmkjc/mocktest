// ─────────────────────────────────────────────────────────────
//  js/quiz.js — Quiz engine + timer + navigation + popup submit
// ─────────────────────────────────────────────────────────────

const TIMER_SECONDS = CONFIG.TIMER_MINUTES * 60;
const LETTERS = ['A', 'B', 'C'];

let currentIndex  = 0;
let answers       = {};
let timerInterval = null;
let secondsLeft   = TIMER_SECONDS;

// ── Boot ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const student = loadSession('studentData');
  if (!student) { window.location.href = 'index.html'; return; }

  const saved = loadSession('quizAnswers');
  if (saved) answers = saved;

  const startISO = loadSession('startTime');
  if (startISO) {
    secondsLeft = Math.max(0, TIMER_SECONDS - elapsedSeconds(startISO));
  }

  document.getElementById('studentNameDisplay').textContent = student.studentName;
  document.getElementById('totalQ').textContent = questions.length;

  buildPalette();
  renderQuestion(0);
  startTimer();

  document.getElementById('prevBtn').addEventListener('click', () => navigate(-1));
  document.getElementById('nextBtn').addEventListener('click', () => navigate(1));
  document.getElementById('submitBtn').addEventListener('click', confirmSubmit);
  document.getElementById('modalHomeBtn').addEventListener('click', () => {
    clearQuizSession();
    window.location.href = 'index.html';
  });
});

// ── Timer ─────────────────────────────────────────────────────
function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    secondsLeft--;
    updateTimerDisplay();
    if (secondsLeft <= 0) { clearInterval(timerInterval); autoSubmit(); }
  }, 1000);
}

function updateTimerDisplay() {
  document.getElementById('timerDisplay').textContent = formatTime(secondsLeft);
  document.getElementById('timerWrap').classList.toggle('warning', secondsLeft <= 120);
}

// ── Render question ───────────────────────────────────────────
function renderQuestion(idx) {
  const q = questions[idx];
  currentIndex = idx;

  document.getElementById('qLabel').textContent = `Question ${String(idx + 1).padStart(2, '0')}`;
  document.getElementById('currentQ').textContent = idx + 1;
  document.getElementById('questionText').textContent = q.q;
  document.getElementById('progressFill').style.width = ((idx + 1) / questions.length * 100) + '%';

  const list = document.getElementById('optionsList');
  list.innerHTML = '';
  q.options.forEach((opt, i) => {
    const li = document.createElement('li');
    li.className = 'option-item' + (answers[idx] === opt ? ' selected' : '');
    li.innerHTML = `<span class="option-letter">${LETTERS[i]}</span><span class="option-text">${opt}</span>`;
    li.addEventListener('click', () => selectOption(idx, opt, li));
    list.appendChild(li);
  });

  document.getElementById('prevBtn').disabled = idx === 0;
  const isLast = idx === questions.length - 1;
  document.getElementById('nextBtn').style.display = isLast ? 'none' : 'flex';
  document.getElementById('submitBtn').classList.toggle('visible', isLast);

  updatePalette();
}

// ── Select option ─────────────────────────────────────────────
function selectOption(idx, opt, clickedLi) {
  answers[idx] = opt;
  saveSession('quizAnswers', answers);
  document.querySelectorAll('.option-item').forEach(el => el.classList.remove('selected'));
  clickedLi.classList.add('selected');
  updatePalette();
}

// ── Navigate ──────────────────────────────────────────────────
function navigate(dir) {
  const next = currentIndex + dir;
  if (next >= 0 && next < questions.length) renderQuestion(next);
}

// ── Palette ───────────────────────────────────────────────────
function buildPalette() {
  const grid = document.getElementById('paletteGrid');
  grid.innerHTML = '';
  questions.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'palette-dot';
    dot.textContent = i + 1;
    dot.id = `dot-${i}`;
    dot.addEventListener('click', () => renderQuestion(i));
    grid.appendChild(dot);
  });
}

function updatePalette() {
  questions.forEach((_, i) => {
    const dot = document.getElementById(`dot-${i}`);
    if (!dot) return;
    dot.className = 'palette-dot';
    if (answers[i] !== undefined) dot.classList.add('answered');
    if (i === currentIndex)       dot.classList.add('current');
  });
}

// ── Confirm & Submit ──────────────────────────────────────────
function confirmSubmit() {
  const skipped = questions.length - Object.keys(answers).length;
  if (skipped > 0) {
    if (!confirm(`You have ${skipped} unanswered question(s).\n\nSubmit anyway?`)) return;
  }
  submitQuiz();
}

function autoSubmit() {
  showToast('⏰ Time is up! Submitting…', '');
  setTimeout(submitQuiz, 1200);
}

async function submitQuiz() {
  clearInterval(timerInterval);

  let correct = 0;
  questions.forEach((q, i) => { if (answers[i] === q.answer) correct++; });

  const total    = questions.length;
  const startISO = loadSession('startTime');
  const elapsed  = startISO ? elapsedSeconds(startISO) : (TIMER_SECONDS - secondsLeft);
  const pct      = Math.round((correct / total) * 100);
  const student  = loadSession('studentData') || {};

  // Show simple success popup immediately
  showPopup(student);

  // Submit to Google Sheets silently in background
  try {
    const payload = {
      studentName:    student.studentName    || '',
      schoolName:     student.schoolName     || '',
      contactNumber:  student.contactNumber  || '',
      whatsappNumber: student.whatsappNumber || '',
      group:          student.group          || '',
      score:          correct,
      total,
      percentage:     pct,
      timeTaken:      formatTime(elapsed),
      submittedAt:    new Date().toISOString(),
    };
    await withRetry(() => submitToSheet(payload), CONFIG.MAX_RETRIES, CONFIG.RETRY_DELAY);
  } catch (err) {
    console.error('PyQuiz: Submission failed —', err);
  }

  clearQuizSession();
}

function showPopup(student) {
  document.getElementById('modalSub').textContent =
    `Well done, ${student.studentName || 'Student'}! Your quiz has been submitted.`;
  document.getElementById('modalOverlay').classList.add('active');
}
