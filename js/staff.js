// ─────────────────────────────────────────────────────────────
//  js/staff.js — Staff login + results dashboard logic
// ─────────────────────────────────────────────────────────────

// Credentials (change in config.js)
const STAFF_USERNAME = 'admin';

let allRows    = [];
let sortCol    = 'submittedAt';
let sortDir    = 'desc';

// ── Boot ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // If already logged in this session, skip login screen
  if (sessionStorage.getItem('staffLoggedIn') === 'true') {
    showDashboard();
  }

  document.getElementById('loginBtn').addEventListener('click', handleLogin);
  document.getElementById('loginPassword').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleLogin();
  });
  document.getElementById('logoutBtn').addEventListener('click', handleLogout);
  document.getElementById('refreshBtn').addEventListener('click', loadResults);
  document.getElementById('exportBtn').addEventListener('click', exportCSV);
  document.getElementById('searchInput').addEventListener('input', renderTable);
  document.getElementById('groupFilter').addEventListener('change', renderTable);

  // Column sort
  document.querySelectorAll('.results-table th[data-col]').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.col;
      if (col === 'no') return;
      if (sortCol === col) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortCol = col; sortDir = 'asc';
      }
      renderTable();
    });
  });
});

// ── Login ─────────────────────────────────────────────────────
function handleLogin() {
  const user = document.getElementById('loginUsername').value.trim();
  const pass = document.getElementById('loginPassword').value;

  if (user !== STAFF_USERNAME || pass !== CONFIG.STAFF_PASSWORD) {
    showToast('Invalid username or password.', 'error');
    return;
  }

  sessionStorage.setItem('staffLoggedIn', 'true');
  showDashboard();
}

function handleLogout() {
  sessionStorage.removeItem('staffLoggedIn');
  allRows = [];
  document.getElementById('dashboardScreen').style.display = 'none';
  document.getElementById('loginScreen').style.display     = 'flex';
  document.getElementById('loginPassword').value = '';
}

// ── Dashboard ─────────────────────────────────────────────────
function showDashboard() {
  document.getElementById('loginScreen').style.display     = 'none';
  document.getElementById('dashboardScreen').style.display = 'block';
  document.body.classList.add('dashboard-body');
  loadResults();
}

// ── Load Results from Google Sheets ──────────────────────────
async function loadResults() {
  const loader = document.getElementById('tableLoader');
  const table  = document.getElementById('resultsTable');
  const noData = document.getElementById('noData');

  loader.style.display = 'block';
  table.style.display  = 'none';
  noData.style.display = 'none';

  try {
    const { offline, rows } = await fetchResults();

    if (offline) {
      // Demo mode — show sample data so staff can see the layout
      allRows = getDemoRows();
      showToast('API not configured — showing demo data.', '');
    } else {
      allRows = rows;
    }

    renderTable();
    updateSummary();

  } catch (err) {
    loader.textContent = '⚠ Failed to load results. Check your API URL in config.js.';
    console.error(err);
  }
}

// ── Render Table ──────────────────────────────────────────────
function renderTable() {
  const search  = document.getElementById('searchInput').value.toLowerCase();
  const group   = document.getElementById('groupFilter').value;

  let rows = allRows.filter(r => {
    const matchSearch = !search ||
      (r.studentName   || '').toLowerCase().includes(search) ||
      (r.schoolName    || '').toLowerCase().includes(search) ||
      (r.emailId       || '').toLowerCase().includes(search);
    const matchGroup  = !group || r.group === group;
    return matchSearch && matchGroup;
  });

  // Sort
  rows.sort((a, b) => {
    let va = a[sortCol] ?? '';
    let vb = b[sortCol] ?? '';
    // Numeric comparison for percentage/score
    if (['percentage','score','total'].includes(sortCol)) {
      va = parseFloat(va) || 0;
      vb = parseFloat(vb) || 0;
    } else {
      va = String(va).toLowerCase();
      vb = String(vb).toLowerCase();
    }
    if (va < vb) return sortDir === 'asc' ? -1 :  1;
    if (va > vb) return sortDir === 'asc' ?  1 : -1;
    return 0;
  });

  // Update sort indicators
  document.querySelectorAll('.results-table th[data-col]').forEach(th => {
    th.classList.remove('sort-asc', 'sort-desc');
    if (th.dataset.col === sortCol) {
      th.classList.add(sortDir === 'asc' ? 'sort-asc' : 'sort-desc');
    }
  });

  const loader = document.getElementById('tableLoader');
  const table  = document.getElementById('resultsTable');
  const noData = document.getElementById('noData');
  const tbody  = document.getElementById('resultsBody');

  loader.style.display = 'none';

  if (rows.length === 0) {
    table.style.display  = 'none';
    noData.style.display = 'block';
    document.getElementById('totalCountBadge').textContent = '0 Submissions';
    return;
  }

  table.style.display  = 'table';
  noData.style.display = 'none';
  document.getElementById('totalCountBadge').textContent = `${rows.length} Submission${rows.length !== 1 ? 's' : ''}`;

  tbody.innerHTML = rows.map((r, i) => {
    const pct  = parseFloat(r.percentage) || 0;
    const cls  = pct >= 60 ? 'high' : pct >= 40 ? 'mid' : 'low';
    const date = r.submittedAt ? new Date(r.submittedAt).toLocaleString('en-IN', {
      day:'2-digit', month:'short', year:'numeric',
      hour:'2-digit', minute:'2-digit'
    }) : '—';

    return `<tr>
      <td style="color:var(--text-muted);width:36px">${i + 1}</td>
      <td><strong>${esc(r.studentName)}</strong></td>
      <td>${esc(r.schoolName)}</td>
      <td>${esc(r.group)}</td>
      <td>${esc(r.contactNumber)}</td>
      <td>${esc(r.emailId)}</td>
      <td>${esc(r.score)} / ${esc(r.total)}</td>
      <td><span class="badge-score ${cls}">${pct}%</span></td>
      <td>${esc(r.timeTaken)}</td>
      <td style="color:var(--text-muted);font-size:.78rem">${date}</td>
    </tr>`;
  }).join('');
}

// ── Summary Stats ─────────────────────────────────────────────
function updateSummary() {
  const total = allRows.length;
  document.getElementById('sumTotal').textContent = total;

  if (total === 0) {
    document.getElementById('sumAvg').textContent  = '0%';
    document.getElementById('sumHigh').textContent = '0%';
    document.getElementById('sumPass').textContent = '0';
    return;
  }

  const pcts = allRows.map(r => parseFloat(r.percentage) || 0);
  const avg  = Math.round(pcts.reduce((a, b) => a + b, 0) / total);
  const high = Math.max(...pcts);
  const pass = pcts.filter(p => p >= 40).length;

  document.getElementById('sumAvg').textContent  = avg  + '%';
  document.getElementById('sumHigh').textContent = high + '%';
  document.getElementById('sumPass').textContent = pass;
}

// ── Export CSV ────────────────────────────────────────────────
function exportCSV() {
  if (allRows.length === 0) { showToast('No data to export.', 'error'); return; }

  const headers = ['#','Student Name','School','Group','Contact','WhatsApp','Email','Score','Total','Percentage','Time Taken','Submitted At'];
  const rows = allRows.map((r, i) => [
    i + 1,
    r.studentName,
    r.schoolName,
    r.group,
    r.contactNumber,
    r.whatsappNumber,
    r.emailId,
    r.score,
    r.total,
    r.percentage + '%',
    r.timeTaken,
    r.submittedAt
  ].map(v => `"${String(v || '').replace(/"/g, '""')}"`).join(','));

  const csv  = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `pyquiz_results_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSV exported successfully!', 'success');
}

// ── Helpers ───────────────────────────────────────────────────
function esc(v) {
  return String(v ?? '—').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Demo rows shown when API is not configured
function getDemoRows() {
  return [
    { studentName:'Priya Krishnan',   schoolName:'St. Mary School',   group:'12th - Computer Science', contactNumber:'9876543210', whatsappNumber:'9876543210', emailId:'priya@example.com',  score:42, total:50, percentage:84, timeTaken:'18:30', submittedAt: new Date(Date.now()-3600000).toISOString() },
    { studentName:'Arjun Suresh',     schoolName:'DAV Public School',  group:'12th - Bio Maths',        contactNumber:'9123456789', whatsappNumber:'9123456789', emailId:'arjun@example.com',  score:35, total:50, percentage:70, timeTaken:'22:10', submittedAt: new Date(Date.now()-7200000).toISOString() },
    { studentName:'Deepa Rajan',      schoolName:'Bharathi Vidhyalaya',group:'12th - Commerce',         contactNumber:'9988776655', whatsappNumber:'9988776655', emailId:'deepa@example.com',  score:20, total:50, percentage:40, timeTaken:'29:55', submittedAt: new Date(Date.now()-10800000).toISOString() },
    { studentName:'Mohammed Farhan',  schoolName:'Green Valley School',group:'12th - Arts',             contactNumber:'9001122334', whatsappNumber:'9001122334', emailId:'farhan@example.com', score:48, total:50, percentage:96, timeTaken:'14:05', submittedAt: new Date(Date.now()-1800000).toISOString() },
  ];
}
