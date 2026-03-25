// ─────────────────────────────────────────────────────────────
//  utils/helpers.js — Shared utility functions
// ─────────────────────────────────────────────────────────────

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const s = (totalSeconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function elapsedSeconds(startISO) {
  const start = new Date(startISO).getTime();
  return Math.floor((Date.now() - start) / 1000);
}

function validateStudentForm(data) {
  if (!data.studentName || data.studentName.trim().length < 2)
    return "Please enter your full name.";
  if (!data.schoolName || data.schoolName.trim().length < 2)
    return "Please enter your school / college name.";
  if (!data.contactNumber || !/^\d{10}$/.test(data.contactNumber.trim()))
    return "Please enter a valid 10-digit contact number.";
  if (!data.whatsappNumber || !/^\d{10}$/.test(data.whatsappNumber.trim()))
    return "Please enter a valid 10-digit WhatsApp number.";
  if (!data.group)
    return "Please select your group.";
  return null;
}

function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast show ${type}`;
  setTimeout(() => { t.className = 'toast'; }, 3000);
}

function saveSession(key, value) {
  sessionStorage.setItem(key, JSON.stringify(value));
}

function loadSession(key) {
  const v = sessionStorage.getItem(key);
  return v ? JSON.parse(v) : null;
}

function clearQuizSession() {
  ['studentData', 'quizAnswers', 'startTime', 'quizResult'].forEach(k =>
    sessionStorage.removeItem(k)
  );
}

function gradeLabel(pct) {
  if (pct >= 90) return { emoji: '🏆', grade: 'Outstanding!',  msg: 'You aced the Python quiz!' };
  if (pct >= 75) return { emoji: '🎉', grade: 'Excellent!',    msg: 'Great job on the Python quiz!' };
  if (pct >= 60) return { emoji: '👍', grade: 'Good Work!',    msg: 'Solid performance. Keep practising!' };
  if (pct >= 40) return { emoji: '📚', grade: 'Keep Going!',   msg: 'A bit more practice will do wonders.' };
  return            { emoji: '💡', grade: 'Keep Trying!',   msg: "Don't give up — review and retry!" };
}
