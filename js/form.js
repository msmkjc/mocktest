// ─────────────────────────────────────────────────────────────
//  js/form.js — Handle student registration form
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('startBtn').addEventListener('click', handleStart);
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleStart(); });
});

function handleStart() {
  const data = {
    studentName:   document.getElementById('studentName').value.trim(),
    schoolName:    document.getElementById('schoolName').value.trim(),
    contactNumber: document.getElementById('contactNumber').value.trim(),
    whatsappNumber:document.getElementById('whatsappNumber').value.trim(),
    group:         document.getElementById('selectGroup').value,
  };

  const error = validateStudentForm(data);
  if (error) { showToast(error, 'error'); return; }

  saveSession('studentData', data);
  saveSession('startTime', new Date().toISOString());

  const btn = document.getElementById('startBtn');
  btn.textContent = 'Loading…';
  btn.disabled = true;

  setTimeout(() => { window.location.href = 'quiz.html'; }, 350);
}
