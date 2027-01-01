/* Writes the open jobs into index.html and jobs.html, and builds sitemap.xml.
   Why: most AI crawlers do not run JavaScript, so without this they see no jobs at all.
   Run after every data.js change: node build-static.js (no packages needed).
   .github/workflows/refresh-jobs.yml also runs it every night and commits the result, so closed jobs drop out.
   It runs app.js itself with a tiny stand-in for the page, so the markup is always the same as in the browser.
   In the browser app.js still renders the list again, visitors always see the current state. */
var fs = require('fs'), vm = require('vm'), path = require('path');
var dir = __dirname, SITE = 'https://www.remoteimpactjobs.eu';
var read = function (f) { return fs.readFileSync(path.join(dir, f), 'utf8'); };

function renderPage(page) {
  var els = {};
  function el() { return { innerHTML: '', value: '', checked: false, disabled: false, appendChild: function () {}, addEventListener: function () {}, querySelector: function () { return null; } }; }
  var ctx = {
    document: {
      body: { getAttribute: function () { return page; } },
      getElementById: function (id) { return els[id] || (els[id] = el()); },
      createElement: el
    },
    location: { pathname: '/', search: '' }, Intl: Intl, Date: Date
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('data.js'), ctx);
  vm.runInContext(read('app.js'), ctx);
  return els;
}

/* Replaces the text between <!-- static:NAME --> and <!-- /static:NAME --> */
function fill(html, name, content) {
  var a = '<!-- static:' + name + ' -->', b = '<!-- /static:' + name + ' -->';
  var i = html.indexOf(a), j = html.indexOf(b);
  if (i < 0 || j < i) throw new Error('Marker missing: ' + name);
  return html.slice(0, i + a.length) + content + html.slice(j);
}
function save(file, text) {
  var old = fs.existsSync(path.join(dir, file)) ? read(file) : null;
  if (old === text) { console.log(file, 'unchanged'); return false; }
  fs.writeFileSync(path.join(dir, file), text);
  console.log(file, 'updated');
  return true;
}

/* Checks the rules for paid placements. Only warns, so a mistake never stops the nightly refresh. */
(function () {
  var c = { window: {} }; vm.createContext(c); vm.runInContext(read('data.js'), c);
  var R = c.window.RIJ, warn = function (t) { console.warn('WARNING paid placement: ' + t); };
  R.JOBS.forEach(function (j) {
    if (!j.paid) return;
    if (['featured', 'package'].indexOf(j.paid) < 0) warn('unknown value "' + j.paid + '" for ' + j.title + ' (' + j.org + ')');
    if (j.jobOfWeek) warn('job of the week cannot be paid: ' + j.title + ' (' + j.org + ')');
  });
  R.ISSUES.forEach(function (i) {
    var again = i.featured || [];
    again.forEach(function (u) { if (!R.JOBS.some(function (j) { return j.url === u; })) warn('issue ' + i.date + ' lists an unknown url: ' + u); });
    var n = R.JOBS.filter(function (j) { return (j.paid && j.issue === i.n && !j.paidFrom) || again.indexOf(j.url) !== -1; }).length;
    if (n > 3) warn('issue ' + i.date + ' has ' + n + ' paid placements, the limit is 3');
  });
})();

var home = renderPage('home'), jobs = renderPage('jobs');
var cards = (jobs['job-list'].innerHTML.match(/<h3>/g) || []).length;
if (cards < 5) throw new Error('Too few jobs rendered (' + cards + '), nothing written.');

var homeChanged = save('index.html', fill(read('index.html'), 'top-jobs', home['top-jobs'].innerHTML));
var jobsHtml = fill(read('jobs.html'), 'f-areas', jobs['f-areas'].innerHTML);
var jobsChanged = save('jobs.html', fill(jobsHtml, 'job-list', jobs['job-list'].innerHTML));

/* Footer year on every page: always the current year in Berlin, so it changes by itself on 1 January */
(function () {
  var year = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric' }).format(new Date());
  var files = fs.readdirSync(dir).filter(function (f) { return /\.html$/.test(f); })
    .concat(fs.readdirSync(path.join(dir, 'issues')).filter(function (f) { return /\.html$/.test(f); }).map(function (f) { return 'issues/' + f; }));
  files.forEach(function (f) {
    var old = read(f), neu = old.replace(/© \d{4} Remote Impact Jobs/g, '© ' + year + ' Remote Impact Jobs');
    if (neu !== old) save(f, neu);
  });
})();

/* sitemap.xml: a date only moves when that page's job list has changed */
var today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(new Date());
var oldMap = fs.existsSync(path.join(dir, 'sitemap.xml')) ? read('sitemap.xml') : '';
function lastmod(url, changed) {
  var m = oldMap.split('<loc>' + url + '</loc><lastmod>')[1];
  return changed || !m ? today : m.slice(0, 10);
}
var urls = [['/', homeChanged], ['/jobs', jobsChanged], ['/about', false], ['/advertise', false], ['/where-to-find-remote-impact-jobs-in-europe', false]].map(function (u) {
  var loc = SITE + u[0];
  return '  <url><loc>' + loc + '</loc><lastmod>' + lastmod(loc, u[1]) + '</lastmod></url>';
});
save('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n');
console.log(jobs['job-count'].innerHTML);
