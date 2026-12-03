/* Run after every data.js change: node gen-issue-pages.js
   Link previews (LinkedIn etc.) do not run JavaScript, so each issue needs its own static head.
   Writes issues-static/<date>.html from issue.html and puts one rewrite per issue into vercel.json.
   Title: "<day> <month>: <n> remote jobs in marketing and communications" (n = Marketing + Communications incl. "Still open from last week", without "Also worth a look"; same count as the issue title). */
var fs = require('fs'), vm = require('vm');
var ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('data.js', 'utf8'), ctx);
var RIJ = ctx.window.RIJ;
var M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
var tpl = fs.readFileSync('issue.html', 'utf8');
fs.rmSync('issues-static', { recursive: true, force: true }); fs.mkdirSync('issues-static');
var cfg = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
var keep = cfg.rewrites.filter(function (r) { return r.source === '/issues/:n'; });
var gen = [];
RIJ.ISSUES.forEach(function (I) {
  var so = (I.stillOpen || []).map(function (u) { return RIJ.JOBS.filter(function (j) { return j.url === u; })[0]; }).filter(Boolean);
  var n = RIJ.JOBS.filter(function (j) { return j.issue === I.n; }).concat(so).filter(function (j) { return j.category === 'marketing' || j.category === 'communications'; }).length;
  var p = I.date.split('-'), day = parseInt(p[2], 10), title = day + ' ' + M[parseInt(p[1], 10) - 1] + ': ' + n + ' remote jobs in marketing and communications';
  var html = tpl.replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
    .replace(/(<meta property="og:title" content=")[^"]*"/, '$1' + title + '"')
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, '$1' + title + '"');
  fs.writeFileSync('issues-static/' + I.date + '.html', html);
  gen.push({ source: '/issues/' + I.date, destination: '/issues-static/' + I.date + '.html' });
  console.log(I.date, '->', title);
});
cfg.rewrites = gen.concat(keep);
fs.writeFileSync('vercel.json', JSON.stringify(cfg, null, 2) + '\n');
