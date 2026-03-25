// ─────────────────────────────────────────────────────────────
//  js/config.js
//  ➊ Replace SCRIPT_URL with your Google Apps Script Web App URL
//  ➋ Change STAFF_PASSWORD to your desired staff login password
// ─────────────────────────────────────────────────────────────

const CONFIG = {
  // Google Apps Script Web App URL (POST = submit, GET = fetch results)
  SCRIPT_URL: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",

  // Staff dashboard login password
  STAFF_PASSWORD: "staff@2025",

  // Quiz settings
  TOTAL_QUESTIONS: 50,
  TIMER_MINUTES:   60,

  // Retry settings
  MAX_RETRIES: 3,
  RETRY_DELAY: 2000,
};
