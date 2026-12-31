/* Renders jobs and issues from data.js. No build step needed. */
(function () {
  var RAW = window.RIJ || { ISSUES: [], JOBS: [] };
  /* Release: an issue and its jobs go online on the site on the send date (Tuesday) at 00:01 Berlin time,
     unless the issue sets its own "webFrom": "YYYY-MM-DD" (then from 00:01 on that day). The newsletter follows at 9:00. */
  function webFrom(i) { return i.webFrom || i.date; }
  function berlinNow() {
    var d = new Date(), p = {};
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
      return { date: p.year + '-' + p.month + '-' + p.day, min: parseInt(p.hour, 10) * 60 + parseInt(p.minute, 10) };
    } catch (e) {
      return { date: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), min: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function todayStr() { return berlinNow().date; }
  /* true from 00:01 Berlin time on the given day */
  function isLive(dateStr) { var n = berlinNow(); return dateStr < n.date || (dateStr === n.date && n.min >= 1); }
  var LIVE = RAW.ISSUES.filter(function (i) { return isLive(webFrom(i)); });
  var liveNums = LIVE.map(function (i) { return i.n; });
  /* Jobs without an issue ("extra": true) go online from their own webFrom date and leave with their deadline */
  function isExtra(j) { return j.extra && (!j.webFrom || isLive(j.webFrom)); }
  var D = { ISSUES: LIVE, JOBS: RAW.JOBS.filter(function (j) { return liveNums.indexOf(j.issue) !== -1 || isExtra(j); }) };
  var page = document.body.getAttribute('data-page');
  var CAT_LABEL = { marketing: 'Marketing', communications: 'Communications', also: 'Also worth a look (hybrid)' };
  var PAID_CAT = { marketing: 'Marketing', communications: 'Communications', also: 'Hybrid' };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function today() { return todayStr(); }
  function isOpen(j) { return !j.deadline || j.deadline >= today(); }
  function fmtDate(iso) {
    var m = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    var p = iso.split('-');
    return parseInt(p[2], 10) + ' ' + m[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }
  function latest() { return D.ISSUES[0]; }
  function jobsOf(n) { return D.JOBS.filter(function (j) { return j.issue === n; }); }

  /* Data for the job_click event in consent.js (sent only after consent) */
  function issueDate(n) { var i = RAW.ISSUES.filter(function (x) { return x.n === n; })[0]; return i ? i.date : ''; }
  /* Paid placements (fields described in data.js). "featured" runs until the next issue is live, "package" for 30 days.
     The deadline ends both earlier, because closed jobs leave /jobs. The job of the week is never a paid placement. */
  var MAX_PAID_TOP = 5;
  function issueOf(j) { return RAW.ISSUES.filter(function (i) { return i.n === j.issue; })[0]; }
  function rebooked(j, i) { return !!i && (i.featured || []).indexOf(j.url) !== -1; }
  function addDays(iso, n) {
    var p = iso.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2);
  }
  function paidStart(j) {
    if (rebooked(j, latest())) return webFrom(latest());
    var i = issueOf(j);
    return j.paidFrom || (i ? webFrom(i) : j.webFrom) || '';
  }
  function isPaid(j) {
    if (j.jobOfWeek) return false;
    if (rebooked(j, latest())) return true;
    if (!j.paid || paidStart(j) > today()) return false;
    if (j.paidUntil) return today() <= j.paidUntil;
    if (j.paid === 'package') return today() <= addDays(paidStart(j), 29);
    return !!latest() && j.issue === latest().n;
  }
  function jobAttrs(j) {
    return ' data-job="1" data-job-org="' + esc(j.org) + '" data-job-title="' + esc(j.title) + '" data-job-category="' + esc(j.category) +
      '" data-issue-date="' + esc(j.extra ? 'none' : issueDate(j.issue)) + '" data-featured="' + (isPaid(j) ? 'yes' : 'no') + '"';
  }
  /* Title links to the same URL as "View the role" (same tab behaviour, same job_click data) */
  function titleLink(j, rel) {
    return isOpen(j) ? '<a class="job-title" href="' + esc(j.url) + '" target="_blank" rel="' + (rel || 'noopener') + '"' + jobAttrs(j) + '>' + esc(j.title) + '</a>' : esc(j.title);
  }
  /* Meta line as small labels: place, pay, contract, deadline. The " · " stays in the markup for crawlers and is hidden in style.css.
     A deadline within a week turns yellow and shows the days left. */
  function metaLine(parts) {
    return '<p class="meta">' + parts.map(function (p) { return '<span class="mp k-' + p[0] + '">' + p[1] + '</span>'; }).join('<span class="ms"> · </span>') + '</p>';
  }
  function daysLeft(j) { return Math.round((Date.parse(j.deadline + 'T00:00:00Z') - Date.parse(today() + 'T00:00:00Z')) / 864e5); }
  function facts(j) {
    return j.meta.split(' · ').map(function (s, i) {
      if (/^(deadline|no deadline|open until)/i.test(s)) {
        var n = j.deadline && isOpen(j) ? daysLeft(j) : 99;
        return n > 7 ? ['date', esc(s)] : ['date soon', esc(s) + ' · ' + (n < 1 ? 'Last day' : n === 1 ? '1 day to go' : n + ' days to go')];
      }
      return [i === 0 ? 'loc' : /[€£$]/.test(s) ? 'pay' : /required|based in/i.test(s) ? 'req' : 'time', esc(s)];
    });
  }
  function card(j, opts) {
    opts = opts || {};
    var closed = !isOpen(j);
    var cls = j.category === 'communications' ? 'cm' : 'mk';
    var tag = opts.showCategory ? '<p class="tag">' + esc(PAID_CAT[j.category]) + (j.jobOfWeek ? ' <span class="jw">· Job of the week</span>' : '') + '</p>' : '';
    var rel = opts.paid ? 'sponsored noopener' : 'noopener';
    if (opts.paid) tag = '<p class="paid-label"><span class="paid-pill">Featured</span> Paid placement' + (opts.paidTop ? ' · ' + esc(PAID_CAT[j.category]) : '') + '</p>';
    return '<div class="job ' + cls + (opts.paid ? ' paid' : '') + (closed ? ' closed' : '') + '">' + tag +
      '<h3>' + titleLink(j, rel) + '</h3>' +
      '<p class="org">' + esc(j.org) + ' · ' + esc(j.field) + '</p>' +
      metaLine(facts(j).concat(closed ? [['date', '<span class="closed-label">Closed</span>']] : [])) +
      (j.desc ? '<p>' + esc(j.desc) + '</p>' : '') +
      (closed ? '' : '<a href="' + esc(j.url) + '" target="_blank" rel="' + rel + '"' + jobAttrs(j) + '>View the role →</a>') +
      '</div>';
  }
  function jotw(j) {
    return '<section class="jotw"><p class="eyebrow">Job of the week</p>' +
      '<h3>' + titleLink(j) + '</h3>' +
      '<p class="org">' + esc(j.org) + ' · ' + esc(j.field) + '</p>' +
      metaLine([['cat', esc(PAID_CAT[j.category])]].concat(facts(j))) +
      '<p>' + esc(j.desc) + '</p>' +
      (isOpen(j) ? '<a class="btn btn-teal" href="' + esc(j.url) + '" target="_blank" rel="noopener"' + jobAttrs(j) + '>View the role</a>' : '<p class="closed-label">Closed</p>') +
      '</section>';
  }
  function alsoItem(j) {
    var pay = isPaid(j), rel = pay ? 'sponsored noopener' : 'noopener';
    return '<li>' + (pay ? '<span class="paid-label"><span class="paid-pill">Featured</span> Paid placement</span> ' : '') +
      '<strong>' + titleLink(j, rel) + '</strong> · ' + esc(j.org) + ' · ' + esc(j.meta) +
      (isOpen(j) ? ' · <a href="' + esc(j.url) + '" target="_blank" rel="' + rel + '"' + jobAttrs(j) + '>View</a>' : ' · <span class="closed-label">Closed</span>') + '</li>';
  }
  function set(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  /* Home */
  if (page === 'home' && latest()) {
    var L = latest(), lj = jobsOf(L.n).filter(function (j) { return isOpen(j) && !isPaid(j); }); /* paid placements are never part of this selection */
    var top = lj.filter(function (j) { return j.jobOfWeek; })
      .concat(lj.filter(function (j) { return !j.jobOfWeek && j.category === 'marketing'; }).slice(0, 2))
      .concat(lj.filter(function (j) { return !j.jobOfWeek && j.category === 'communications'; }).slice(0, 2))
      .concat(D.JOBS.filter(function (j) { return j.extra && isOpen(j) && !isPaid(j); }));
    set('top-jobs', top.map(function (j) { return card(j, { showCategory: true }); }).join(''));
  }

  /* Jobs */
  if (page === 'jobs') {
    /* radius: 1 worldwide or across Europe, 2 several countries, 3 one country, 4 UK work permit required (see data.js) */
    function radius(j) {
      if (j.radius) return j.radius;
      if (j.ukPermit) return 4;
      return /worldwide|Remote-first in Europe|Fully remote/i.test(j.meta) ? 1 : 3;
    }
    /* Broadest radius first inside each area, then the newer issue. Single extra jobs stay on top. */
    var open = D.JOBS.filter(isOpen).sort(function (a, b) {
      return ((b.extra ? 1 : 0) - (a.extra ? 1 : 0)) || (radius(a) - radius(b)) || ((b.issue || 0) - (a.issue || 0));
    });
    /* The Field dropdown shows a few broad groups. The detailed field stays on each card; new fields are sorted into a group by keyword, otherwise "Other". */
    var GROUPS = ['Climate and environment', 'Animals', 'Human rights and democracy', 'Tech and AI', 'Development and social impact', 'Education and science', 'Culture, media and sport', 'Other'];
    var GROUP_RULES = [
      ['Animals', /animal/i],
      ['Culture, media and sport', /sport|\barts?\b|media|culture|ocean racing/i],
      ['Human rights and democracy', /rights|gender|democracy|justice system|legal|future/i],
      ['Education and science', /education|science|research|evaluation|knowledge/i],
      ['Tech and AI', /\bai\b|digital|open source|tech for good|chips|infrastructure|security/i],
      ['Climate and environment', /climate|environment|conservation|nature|marine|energy|ocean|forest|sustainab/i],
      ['Development and social impact', /development|financial|poverty|charity|food|health|social|youth|altruism/i]
    ];
    function fieldGroup(f) {
      for (var i = 0; i < GROUP_RULES.length; i++) if (GROUP_RULES[i][1].test(f || '')) return GROUP_RULES[i][0];
      return 'Other';
    }
    var usedGroups = open.map(function (j) { return fieldGroup(j.field); });
    var fSel = document.getElementById('f-field');
    GROUPS.filter(function (g) { return usedGroups.indexOf(g) !== -1; }).forEach(function (g) { var o = document.createElement('option'); o.value = g; o.textContent = g; fSel.appendChild(o); });
    /* Search: every word must appear in title, organisation, field, meta line or description (ignores case and accents) */
    var qEl = document.getElementById('f-q');
    function norm(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim(); }
    function matches(j, words) {
      if (!words.length) return true;
      var hay = norm([j.title, j.org, j.field, j.meta, j.desc, CAT_LABEL[j.category]].join(' '));
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    }
    var SUBSCRIBE = 'https://go.remoteimpactjobs.eu/subscribe';
    /* Sign-up box between the cards, after the fifth job (only on longer lists) */
    var INLINE = '<div class="inline-signup"><div><p class="is-title">Free job newsletter, every Tuesday.</p></div>' +
      '<a class="btn btn-teal" href="' + SUBSCRIBE + '" target="_blank" rel="noopener" data-location="jobs-list">Subscribe</a></div>';

    /* Area: buttons without numbers (Stephanie, 30 Dec 2026). The choice is kept in the hidden field #f-cat; /jobs?cat=marketing opens with a choice */
    var AREAS = [['', 'All'], ['marketing', 'Marketing'], ['communications', 'Communications'], ['also', 'Hybrid']];
    var catEl = document.getElementById('f-cat'), multiBox = document.getElementById('f-multi'), resetEl = document.getElementById('f-reset');
    var wanted = (location.search.match(/[?&]cat=(marketing|communications|also)\b/) || [])[1];
    if (wanted) catEl.value = wanted;
    function render() {
      var multi = multiBox.checked, f = fSel.value;
      /* Hybrid jobs are tied to one place, so they cannot be chosen while country-restricted jobs are hidden */
      if (multi && catEl.value === 'also') catEl.value = '';
      var c = catEl.value, words = norm(qEl.value).split(' ').filter(Boolean);
      var list = open.filter(function (j) {
        return (!c || j.category === c) && (!f || fieldGroup(j.field) === f) && (!multi || radius(j) <= 2) && matches(j, words);
      });
      set('f-areas', AREAS.map(function (x) {
        return '<button type="button" data-cat="' + x[0] + '" aria-pressed="' + (c === x[0]) + '"' + (multi && x[0] === 'also' ? ' disabled' : '') + '>' + x[1] + '</button>';
      }).join(''));
      resetEl.hidden = !(c || f || multi || words.length);
      /* Read out by screen readers after a filter change, not shown on the page */
      set('job-count', list.length + (list.length === 1 ? ' open job' : ' open jobs'));
      /* Same look as an issue page: one heading per area, then the cards */
      var groups = [['marketing', 'Marketing'], ['communications', 'Communications'], ['also', 'Also worth a look (hybrid)']];
      var placed = false;
      /* Paid placements first: newest booking date on top, then the order in data.js (order of booking). At most five,
         any others stay in their area with the same label. They follow every filter like all other jobs. */
      var paid = list.filter(isPaid).sort(function (a, b) {
        return paidStart(a) === paidStart(b) ? RAW.JOBS.indexOf(a) - RAW.JOBS.indexOf(b) : (paidStart(a) < paidStart(b) ? 1 : -1);
      }).slice(0, MAX_PAID_TOP);
      var shown = paid.length;
      var paidHtml = paid.length ? '<div class="issue"><h2>Featured</h2></div>' + paid.map(function (j) { return card(j, { paid: true, paidTop: true }); }).join('') : '';
      var html = groups.map(function (g) {
        var items = list.filter(function (j) { return j.category === g[0] && paid.indexOf(j) === -1; });
        if (!items.length) return '';
        return '<div class="issue"><h2>' + g[1] + '</h2></div>' + items.map(function (j) {
          shown++;
          var out = card(j, { paid: isPaid(j) });
          if (!placed && shown >= 5 && list.length >= 8) { placed = true; out += INLINE; }
          return out;
        }).join('');
      }).join('');
      set('job-list', list.length ? paidHtml + html : '<p class="empty">No jobs found. Change the search or the filters.</p>');
    }
    [fSel, multiBox].forEach(function (x) { x.addEventListener('change', render); });
    document.getElementById('f-areas').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      catEl.value = b.getAttribute('data-cat'); render();
      document.querySelector('#f-areas [data-cat="' + catEl.value + '"]').focus();
    });
    resetEl.addEventListener('click', function () { catEl.value = fSel.value = qEl.value = ''; multiBox.checked = false; render(); qEl.focus(); });
    qEl.addEventListener('input', render);
    render();
  }

  /* Single issue */
  if (page === 'issue') {
    var m = location.pathname.match(/issues\/(\d{4}-\d{2}-\d{2})/) || location.search.match(/d=(\d{4}-\d{2}-\d{2})/);
    var d = m ? m[1] : (latest() && latest().date);
    /* The issue page is live from the same time as the jobs (Tuesday 00:01 Berlin time). Issue pages are never listed and carry noindex in issue.html. */
    var I = RAW.ISSUES.filter(function (i) { return i.date === d && isLive(webFrom(i)); })[0];
    if (!I) { set('issue', '<p>This issue does not exist. <a href="/jobs">Back to open jobs</a></p>'); return; }
    document.title = I.title + ' · Remote Impact Jobs';
    var n = I.n, J = RAW.JOBS.filter(function (j) { return j.issue === n; });
    var w = J.filter(function (j) { return j.jobOfWeek; });
    /* Paid placements of this issue keep their label here for good, the page shows the issue as it was sent */
    var pd = RAW.JOBS.filter(function (j) { return !j.jobOfWeek && ((j.paid && j.issue === n && !j.paidFrom) || rebooked(j, I)); });
    var free = function (j) { return !j.jobOfWeek && pd.indexOf(j) === -1; };
    var mk = J.filter(function (j) { return j.category === 'marketing' && free(j); });
    var cm = J.filter(function (j) { return j.category === 'communications' && free(j); });
    var al = J.filter(function (j) { return j.category === 'also' && free(j); });
    /* "Still open from last week": jobs that belong to an earlier issue, shown here by URL (no duplicate entries in JOBS) */
    var so = (I.stillOpen || []).map(function (u) { return RAW.JOBS.filter(function (j) { return j.url === u; })[0]; }).filter(function (j) { return j && pd.indexOf(j) === -1; });
    var line = '<img class="divider" src="/assets/dashed-line.png" alt="" aria-hidden="true">';
    set('issue-head', '<p class="eyebrow">Weekly issue</p><h1 class="issue-title">' + esc(I.title) + '</h1><p class="issue-date">' + fmtDate(I.date) + '</p><p class="issue-note">This issue was sent out to subscribers on Tuesday. The jobs are also available on the website.</p>');
    set('issue',
      I.intro +
      w.map(jotw).join('') +
      (pd.length ? '<h2 id="featured">Featured</h2>' + pd.map(function (j) { return card(j, { paid: true, paidTop: true }); }).join('') : '') +
      (mk.length ? '<h2 id="marketing">Marketing</h2>' + mk.map(function (j) { return card(j); }).join('') : '') +
      (cm.length ? line + '<h2 id="communications">Communications</h2>' + cm.map(function (j) { return card(j); }).join('') : '') +
      (so.length ? line + '<h2>Still open from last week</h2>' + so.map(function (j) { return card(j); }).join('') : '') +
      (I.practice ? line + '<h2>' + esc(I.practice.title) + '</h2>' + I.practice.html : '') +
      (al.length ? '<h2>' + esc(I.alsoTitle || 'Also worth a look (hybrid)') + '</h2><ul class="hybrid">' + al.map(alsoItem).join('') + '</ul>' : '') +
      document.getElementById('nectar-tpl').innerHTML +
      (I.closing || '') +
      '<img class="signoff" src="/assets/signoff.png" alt="Hummingbird flying away with a letter" width="150"><p>Stephanie</p>');
  }
})();
