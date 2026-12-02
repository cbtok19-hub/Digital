// ============================================================
//  Digital Electronics Dashboard — app.js
// ============================================================

// ------------------------------------------------------------
//  Data
// ------------------------------------------------------------

const DEFAULT_TOPICS = [
  {
    id: 1, name: 'Number Systems & Codes', status: 'Belum Mula',
    links: [
      { label: '▶ YouTube', url: 'https://www.youtube.com/watch?v=1GSjbWt0c9M' },
      { label: '📖 GeeksForGeeks', url: 'https://www.geeksforgeeks.org/number-system-and-base-conversions/' },
    ]
  },
  {
    id: 2, name: 'Logic Gates', status: 'Belum Mula',
    links: [
      { label: '▶ YouTube', url: 'https://www.youtube.com/watch?v=INKNRnGCZEU' },
      { label: '📖 GeeksForGeeks', url: 'https://www.geeksforgeeks.org/logic-gates/' },
    ]
  },
  {
    id: 3, name: 'Boolean Algebra', status: 'Belum Mula',
    links: [
      { label: '▶ YouTube', url: 'https://www.youtube.com/watch?v=EPJf4owqwdA' },
      { label: '📖 GeeksForGeeks', url: 'https://www.geeksforgeeks.org/boolean-algebra/' },
    ]
  },
  {
    id: 4, name: 'Combinational Circuits', status: 'Belum Mula',
    links: [
      { label: '▶ YouTube', url: 'https://www.youtube.com/watch?v=I3GJ2HDXPNM' },
      { label: '📖 GeeksForGeeks', url: 'https://www.geeksforgeeks.org/combinational-circuits/' },
    ]
  },
  {
    id: 5, name: 'Sequential Circuits', status: 'Belum Mula',
    links: [
      { label: '▶ YouTube', url: 'https://www.youtube.com/watch?v=5gKRjUd30MQ' },
      { label: '📖 GeeksForGeeks', url: 'https://www.geeksforgeeks.org/difference-between-combinational-and-sequential-circuit/' },
    ]
  },
  {
    id: 6, name: 'Flip-Flops & Registers', status: 'Belum Mula',
    links: [
      { label: '▶ YouTube', url: 'https://www.youtube.com/watch?v=F1OC5e7Tn_o' },
      { label: '📖 GeeksForGeeks', url: 'https://www.geeksforgeeks.org/flip-flop-types-their-conversion-and-applications/' },
    ]
  },
];

const STATUS_ORDER = ['Belum Mula', 'Dalam Proses', 'Siap'];

const STATUS_CLASS = {
  'Belum Mula':   'status-belum-mula',
  'Dalam Proses': 'status-dalam-proses',
  'Siap':         'status-siap',
};

const STATUS_ICON = {
  'Belum Mula':   '⬜',
  'Dalam Proses': '🔄',
  'Siap':         '✅',
};

// Deadlines: use real Date objects for countdown
const deadlines = [
  { title: 'Quiz 1',        date: new Date('2026-12-10') },
  { title: 'Lab Report 1',  date: new Date('2026-12-17') },
  { title: 'Mid-Term Test', date: new Date('2026-12-22') },
];

let topics = [];
var searchQuery = '';

// ------------------------------------------------------------
//  localStorage helpers
// ------------------------------------------------------------

function loadTopics() {
  const saved = localStorage.getItem('de_topics');
  if (saved) {
    try {
      topics = JSON.parse(saved);
    } catch {
      topics = DEFAULT_TOPICS.map(function (t) { return Object.assign({}, t); });
    }
  } else {
    topics = DEFAULT_TOPICS.map(function (t) { return Object.assign({}, t); });
  }
}

function saveTopics() {
  localStorage.setItem('de_topics', JSON.stringify(topics));
}

function resetTopics() {
  if (!confirm('Reset semua progress topik? Tindakan ini tidak boleh dibatalkan.')) return;
  localStorage.removeItem('de_topics');
  loadTopics();
  renderTopics();
  renderOverview();
  renderSidebar();
  showToast('Progress telah direset.');
}

// ------------------------------------------------------------
//  Toast notification
// ------------------------------------------------------------

var toastTimer = null;

function showToast(message) {
  var toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove('show');
  }, 2500);
}

// ------------------------------------------------------------
//  Deadline helpers
// ------------------------------------------------------------

function daysLeft(date) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var diff = Math.ceil((date - today) / (1000 * 60 * 60 * 24));
  return diff;
}

function daysLeftClass(days) {
  if (days <= 5)  return 'soon';
  if (days <= 14) return 'upcoming';
  return 'ok';
}

function daysLeftLabel(days) {
  if (days < 0)  return 'Sudah lepas';
  if (days === 0) return 'Hari ini!';
  if (days === 1) return '1 hari lagi';
  return days + ' hari lagi';
}

function formatDate(date) {
  return date.toLocaleDateString('ms-MY', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ------------------------------------------------------------
//  Overview Panel
// ------------------------------------------------------------

function renderOverview() {
  var section = document.getElementById('overview');

  var doneCount  = topics.filter(function (t) { return t.status === 'Siap'; }).length;
  var percentage = Math.round((doneCount / topics.length) * 100);

  var html = '<h2>📊 Overview Panel</h2>';

  // Progress bar
  html +=
    '<div class="progress-label">' +
      '<span>Topik Siap</span>' +
      '<span>' + doneCount + ' / ' + topics.length + ' (' + percentage + '%)</span>' +
    '</div>' +
    '<div class="progress-bar-container">' +
      '<div class="progress-bar" style="width:' + percentage + '%"></div>' +
    '</div>';

  // All-done banner
  if (doneCount === topics.length) {
    html += '<div class="all-done-banner">🎉 Tahniah! Semua topik telah siap dipelajari!</div>';
  }

  // Deadlines heading
  html += '<h2 style="margin-top:20px">📅 Upcoming Deadlines</h2>';

  // Deadline list
  html += '<ul class="deadline-list">';
  deadlines.forEach(function (item) {
    var days      = daysLeft(item.date);
    var cls       = daysLeftClass(days);
    var label     = daysLeftLabel(days);
    html +=
      '<li>' +
        '<span class="deadline-title">' + item.title + '</span>' +
        '<span class="deadline-date">' + formatDate(item.date) + '</span>' +
        '<span class="deadline-days ' + cls + '">' + label + '</span>' +
      '</li>';
  });
  html += '</ul>';

  section.innerHTML = html;
}

// ------------------------------------------------------------
//  Topic Tracker
// ------------------------------------------------------------

function renderTopics() {
  var section = document.getElementById('topic-tracker');

  var html = '<h2>📚 Topic Tracker</h2><div class="topic-grid">';

  topics.forEach(function (topic) {
    var statusClass = STATUS_CLASS[topic.status] || 'status-belum-mula';
    var icon        = STATUS_ICON[topic.status]  || '⬜';

    // Build nota links HTML
    var linksHtml = '';
    if (topic.links && topic.links.length) {
      linksHtml += '<div class="topic-links">';
      topic.links.forEach(function (link) {
        linksHtml += '<a class="nota-link" href="' + link.url + '" target="_blank" rel="noopener noreferrer">' + link.label + '</a>';
      });
      linksHtml += '</div>';
    }

    html +=
      '<div class="topic-card ' + statusClass + '" id="card-' + topic.id + '">' +
        '<span class="topic-name">' + icon + ' ' + topic.name + '</span>' +
        '<span class="status-badge">' + topic.status + '</span>' +
        linksHtml +
        '<button class="status-btn" data-id="' + topic.id + '">Tukar Status</button>' +
      '</div>';
  });

  html += '</div>';

  // Reset button
  html += '<button class="reset-btn" id="reset-btn">↺ Reset Semua Progress</button>';

  section.innerHTML = html;

  // Event: Tukar Status buttons
  section.querySelectorAll('.status-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = Number(btn.dataset.id);
      cycleStatus(id);
      saveTopics();

      // Flash animation on changed card
      var card = document.getElementById('card-' + id);
      if (card) {
        card.classList.remove('flash');
        // Force reflow to restart animation
        void card.offsetWidth;
        card.classList.add('flash');
      }

      var topic = topics.find(function (t) { return t.id === id; });
      showToast(topic.name + ' → ' + topic.status);

      renderTopics();
      renderOverview();
      renderSidebar();
    });
  });

  // Event: Reset button
  document.getElementById('reset-btn').addEventListener('click', resetTopics);
}

// ------------------------------------------------------------
//  Status cycle
// ------------------------------------------------------------

function cycleStatus(id) {
  var topic = topics.find(function (t) { return t.id === id; });
  if (!topic) return;
  var currentIndex = STATUS_ORDER.indexOf(topic.status);
  topic.status = STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length];
}

// ------------------------------------------------------------
//  Side Panel
// ------------------------------------------------------------

var FORMULAS = [
  { name: 'AND',         expr: 'A · B  =  Y' },
  { name: 'OR',          expr: 'A + B  =  Y' },
  { name: 'NOT',         expr: "A'  =  Y" },
  { name: 'NAND',        expr: "(A · B)'  =  Y" },
  { name: 'NOR',         expr: "(A + B)'  =  Y" },
  { name: 'XOR',         expr: 'A ⊕ B  =  Y' },
  { name: "De Morgan 1", expr: "(A · B)'  =  A' + B'" },
  { name: "De Morgan 2", expr: "(A + B)'  =  A' · B'" },
  { name: 'Identiti AND',expr: 'A · 1  =  A' },
  { name: 'Identiti OR', expr: 'A + 0  =  A' },
];

function renderSidebar() {
  var sidebar = document.getElementById('sidebar');

  var doneCount = topics.filter(function (t) { return t.status === 'Siap'; }).length;
  var wipCount  = topics.filter(function (t) { return t.status === 'Dalam Proses'; }).length;
  var todoCount = topics.filter(function (t) { return t.status === 'Belum Mula'; }).length;

  // --- Search Bar ---
  var html =
    '<div class="sidebar-search">' +
      '<input type="search" id="sidebar-search" placeholder="🔍 Cari topik..." value="' + searchQuery.replace(/"/g, '&quot;') + '" />' +
    '</div>' +
    '<hr class="sidebar-divider">';

  // --- Navigation ---
  html +=
    '<div class="sidebar-section">' +
      '<h3>Navigasi</h3>' +
      '<ul class="sidebar-nav">' +
        '<li><a href="#overview">📊 Overview Panel</a></li>' +
        '<li><a href="#topic-tracker">📚 Topic Tracker</a></li>' +
        topics.map(function (t) {
          return '<li data-topic-id="' + t.id + '"><a href="#card-' + t.id + '">' + t.name + '</a></li>';
        }).join('') +
        '<li id="sidebar-nav-no-result" class="sidebar-nav-no-result" style="display:none">Tiada topik dijumpai.</li>' +
      '</ul>' +
    '</div>' +
    '<hr class="sidebar-divider">';

  // --- Stats ---
  html +=
    '<div class="sidebar-section">' +
      '<h3>Stats</h3>' +
      '<div class="sidebar-stats">' +
        '<div class="stat-row">' +
          '<span class="stat-label">✅ Siap</span>' +
          '<span class="stat-value color-done">' + doneCount + '</span>' +
        '</div>' +
        '<div class="stat-row">' +
          '<span class="stat-label">🔄 Dalam Proses</span>' +
          '<span class="stat-value color-wip">' + wipCount + '</span>' +
        '</div>' +
        '<div class="stat-row">' +
          '<span class="stat-label">⬜ Belum Mula</span>' +
          '<span class="stat-value color-todo">' + todoCount + '</span>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<hr class="sidebar-divider">';

  // --- Formula Quick Reference ---
  html += '<div class="sidebar-section"><h3>Formula</h3><ul class="formula-list">';
  FORMULAS.forEach(function (f) {
    html +=
      '<li>' +
        '<span class="f-name">' + f.name + '</span>' +
        '<span class="f-expr">' + f.expr + '</span>' +
      '</li>';
  });
  html += '</ul></div>';

  sidebar.innerHTML = html;

  // Restore search input focus & attach listener
  var searchInput = document.getElementById('sidebar-search');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      filterTopics();
    });
  }

  // Apply current filter after re-render
  filterTopics();
}

// ------------------------------------------------------------
//  Topic Filter
// ------------------------------------------------------------

function filterTopics() {
  var q = searchQuery.trim().toLowerCase();

  // --- Filter sidebar nav topic links ---
  var navItems = document.querySelectorAll('#sidebar [data-topic-id]');
  var navMatch = 0;
  navItems.forEach(function (li) {
    var id    = Number(li.dataset.topicId);
    var topic = topics.find(function (t) { return t.id === id; });
    var match = !q || (topic && topic.name.toLowerCase().indexOf(q) !== -1);
    li.style.display = match ? '' : 'none';
    if (match) navMatch++;
  });

  // Show/hide "no results" in sidebar nav
  var navNoResult = document.getElementById('sidebar-nav-no-result');
  if (navNoResult) {
    navNoResult.style.display = (navItems.length > 0 && navMatch === 0) ? '' : 'none';
  }

  // --- Filter topic cards in main ---
  var cards = document.querySelectorAll('#topic-tracker .topic-card');
  var cardMatch = 0;
  cards.forEach(function (card) {
    var id    = Number(card.id.replace('card-', ''));
    var topic = topics.find(function (t) { return t.id === id; });
    var match = !q || (topic && topic.name.toLowerCase().indexOf(q) !== -1);
    card.style.display = match ? '' : 'none';
    if (match) cardMatch++;
  });

  // Show/hide "no results" message in topic grid
  var grid = document.querySelector('#topic-tracker .topic-grid');
  if (grid) {
    var existing = document.getElementById('no-results');
    if (cards.length > 0 && cardMatch === 0) {
      if (!existing) {
        var msg = document.createElement('p');
        msg.id = 'no-results';
        msg.className = 'no-results-msg';
        msg.textContent = 'Tiada topik dijumpai untuk "' + searchQuery + '".';
        grid.appendChild(msg);
      } else {
        existing.textContent = 'Tiada topik dijumpai untuk "' + searchQuery + '".';
        existing.style.display = '';
      }
    } else if (existing) {
      existing.style.display = 'none';
    }
  }
}

// ------------------------------------------------------------
//  Init
// ------------------------------------------------------------

loadTopics();
renderTopics();
renderOverview();
renderSidebar();
