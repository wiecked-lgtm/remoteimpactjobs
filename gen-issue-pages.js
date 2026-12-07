/* Run after every data.js change: node gen-issue-pages.js
   Link previews (LinkedIn etc.) do not run JavaScript, so each issue needs its own static head.
   Writes issues/<date>.html from issue.html With cleanUrls, /issues/<date> serves that file directly; other dates fall back to the /issues/:n rewrite.
   Title: "<day> <month>: <n> remote jobs in marketing and communications" (n = the number in the issue title, e.g. "17 remote impact jobs ..."; fallback: Marketing + Communications incl. "Still open from last week"). */
var fs = require('fs'), vm = require('vm');
var ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('data.js', 'utf8'), ctx);
var RIJ = ctx.window.RIJ;
var M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
var tpl = fs.readFileSync('issue.html', 'utf8');
fs.mkdirSync('issues', { recursive: true });
fs.readdirSync('issues').forEach(function (f) { if (/^\d{4}-\d{2}-\d{2}\.html$/.test(f)) fs.unlinkSync('issues/' + f); });
RIJ.ISSUES.forEach(function (I) {
  var so = (I.stillOpen || []).map(function (u) { return RIJ.JOBS.filter(function (j) { return j.url === u; })[0]; }).filter(Boolean);
  var n = RIJ.JOBS.filter(function (j) { return j.issue === I.n; }).concat(so).filter(function (j) { return j.category === 'marketing' || j.category === 'communications'; }).length;
  var tm = /^(\d+) remote/.exec(I.title || ''); if (tm) n = parseInt(tm[1], 10); // same count as the issue title
  var p = I.date.split('-'), day = parseInt(p[2], 10), title = day + ' ' + M[parseInt(p[1], 10) - 1] + ': ' + n + ' remote jobs in marketing and communications';
  var html = tpl.replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta property="og:title" content=")[^"]*"/, '$1' + title + '"')
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, '$1' + title + '"');
  fs.writeFileSync('issues/' + I.date + '.html', html);
  console.log(I.date, '->', title);
});
