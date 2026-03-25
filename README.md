# 🐍 PyQuiz — Python Quiz Competition Website

---

## 📁 Project Structure

```
quiz-website/
├── index.html          ← Student registration (12th grade groups)
├── quiz.html           ← Quiz page + popup on submit
├── staff.html          ← Staff login + results dashboard
│
├── css/style.css       ← All styles
├── data/questions.js   ← 50 Python MCQ questions
│
├── js/
│   ├── config.js       ← API URL + staff password (EDIT THIS)
│   ├── form.js         ← Registration form logic
│   ├── quiz.js         ← Quiz engine + popup submission
│   └── staff.js        ← Staff login + dashboard + export
│
├── services/api.js     ← Fetch / submit API logic
└── utils/helpers.js    ← Shared utility functions
```

---

## 🚀 Quick Start

Open `index.html` in any browser — no server required.

For Staff Dashboard: open `staff.html`
- Default login: **admin** / **staff@2025**
- Change in `js/config.js`

---

## ⚙️ Configuration (`js/config.js`)

```js
const CONFIG = {
  SCRIPT_URL:      "https://script.google.com/.../exec", // Your Apps Script URL
  STAFF_PASSWORD:  "staff@2025",                          // Change this!
  TOTAL_QUESTIONS: 50,
  TIMER_MINUTES:   30,
};
```

---

## 📊 Google Apps Script Setup

### Step 1 — Create the Sheet

Open Google Sheets and add these headers in **Row 1**:

| A | B | C | D | E | F | G | H | I | J | K | L |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Student Name | School Name | Contact | WhatsApp | Email | Group | Score | Total | Percentage | Time Taken | Submitted At |

### Step 2 — Apps Script Code

Go to **Extensions → Apps Script** and paste:

```javascript
const SHEET_NAME = "Sheet1"; // Change if needed

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet()
                                .getSheetByName(SHEET_NAME);
    const data  = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.studentName,
      data.schoolName,
      data.contactNumber,
      data.whatsappNumber,
      data.emailId,
      data.group,
      data.score,
      data.total,
      data.percentage + "%",
      data.timeTaken,
      data.submittedAt
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", msg: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  const action = e.parameter.action;
  if (action !== "results") {
    return ContentService.createTextOutput("Not allowed.");
  }

  const sheet  = SpreadsheetApp.getActiveSpreadsheet()
                               .getSheetByName(SHEET_NAME);
  const data   = sheet.getDataRange().getValues();
  const headers = data[0];
  const keys   = ["studentName","schoolName","contactNumber","whatsappNumber",
                   "emailId","group","score","total","percentage","timeTaken","submittedAt"];

  const rows = data.slice(1).map(row => {
    const obj = {};
    keys.forEach((k, i) => { obj[k] = row[i] ?? ""; });
    return obj;
  });

  return ContentService
    .createTextOutput(JSON.stringify({ rows }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

### Step 3 — Deploy

1. Click **Deploy → New deployment**
2. Type: **Web App**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. Click **Deploy** and copy the URL

### Step 4 — Add URL to config.js

```js
SCRIPT_URL: "https://script.google.com/macros/s/YOUR_ID/exec"
```

---

## 🔐 Staff Dashboard Features

| Feature | Detail |
|---|---|
| Login | Username: `admin`, Password: configurable |
| Live Refresh | Fetches latest data from Google Sheets |
| Search | Filter by student name, school, or email |
| Group Filter | Filter by 12th grade group |
| Sort | Click any column header to sort |
| Export | Download all results as CSV |
| Summary | Total students, average %, highest %, pass count |

---

## 📋 Student Form Fields

- Student Name
- School Name
- Contact Number (10 digits)
- WhatsApp Number (10 digits)
- Email ID
- Group: **12th grade only** (Bio Maths, CS, Commerce, Arts, Vocational)

After submission → **popup notification** with score shown immediately.

---

## 🎯 Quiz Features

| Feature | Detail |
|---|---|
| Questions | 50 Python MCQs, 3 options each |
| Timer | 30 minutes (auto-submits at 0) |
| Navigator | Dot palette to jump between questions |
| Submit | Popup overlay — no separate result page |
| Result popup | Shows score %, correct count, time taken |
| Sheet sync | Results saved to Google Sheets in background |
