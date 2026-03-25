// ─────────────────────────────────────────────────────────────
//  services/api.js — All fetch / API logic
// ─────────────────────────────────────────────────────────────

/**
 * Submit quiz result (POST) — uses no-cors for Google Apps Script
 */
async function submitToSheet(payload) {
  const url = CONFIG.SCRIPT_URL;
  if (!url || url.includes('YOUR_SCRIPT_ID')) {
    console.warn('PyQuiz: No Google Apps Script URL configured.');
    return { success: true, offline: true };
  }

  await fetch(url, {
    method:  'POST',
    mode:    'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ action: 'submit', ...payload }),
  });

  return { success: true };
}

/**
 * Fetch all results (GET) — for staff dashboard
 * Returns array of row objects or throws.
 */
async function fetchResults() {
  const url = CONFIG.SCRIPT_URL;
  if (!url || url.includes('YOUR_SCRIPT_ID')) {
    return { offline: true, rows: [] };
  }

  const res  = await fetch(`${url}?action=results`, { method: 'GET' });
  const data = await res.json();
  return { offline: false, rows: data.rows || [] };
}

/**
 * Retry wrapper
 */
async function withRetry(fn, maxRetries, delay) {
  let lastErr;
  for (let i = 1; i <= maxRetries; i++) {
    try { return await fn(); }
    catch (err) {
      lastErr = err;
      if (i < maxRetries) await new Promise(r => setTimeout(r, delay));
    }
  }
  throw lastErr;
}
