/* Google Tag Manager (with the GA4 Google tag inside), loaded only after the visitor has agreed. */
(function () {
  var GTM_ID = 'GTM-5MTQ39LX';
  var KEY = 'rij-analytics-consent';
  var isGerman = document.documentElement.lang === 'de';
  var policy = isGerman ? '/datenschutz' : '/privacy';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (window.__gtmLoaded) return;
    window.__gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function removeGACookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') === 0) {
        var parts = location.hostname.split('.');
        var domains = [''];
        for (var i = 0; i < parts.length - 1; i++) {
          var d = parts.slice(i).join('.');
          domains.push('; domain=' + d, '; domain=.' + d);
        }
        domains.forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function showBanner() {
    if (document.getElementById('consent')) return;
    var t = isGerman ? {
      text: 'Darf ich Google Analytics nutzen, um zu sehen, wie viele Menschen diese Seite besuchen und woher sie kommen? Dabei werden Cookies gesetzt und Daten an Google übertragen. Mehr dazu in der <a href="' + policy + '">Datenschutzerklärung</a>.',
      yes: 'Akzeptieren', no: 'Ablehnen'
    } : {
      text: 'May I use Google Analytics to see how many people visit this page and where they come from? This involves setting cookies and sending data to Google. You can find out more in the <a href="' + policy + '">privacy policy</a>.',
      yes: 'Accept', no: 'Decline'
    };
    var box = document.createElement('div');
    box.id = 'consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');
    box.innerHTML = '<p>' + t.text + '</p><div class="consent-btns">' +
      '<button type="button" class="btn btn-teal" data-v="granted">' + t.yes + '</button>' +
      '<button type="button" class="btn btn-teal" data-v="denied">' + t.no + '</button></div>';
    box.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      save(v);
      box.remove();
      if (v === 'granted') loadGA(); else removeGACookies();
    });
    document.body.appendChild(box);
  }

  window.openConsent = function (e) { if (e) e.preventDefault(); showBanner(); };

  /* Click events for GA4 via GTM. Only pushed once the visitor has agreed (GTM loaded). */
  document.addEventListener('click', function (e) {
    if (!window.__gtmLoaded) return;
    var a = e.target.closest && e.target.closest('a, button');
    if (!a) return;
    var dl = window.dataLayer = window.dataLayer || [];
    var page = document.body.getAttribute('data-page') || '';
    if (a.getAttribute('data-job')) {
      dl.push({
        event: 'job_click',
        job_org: a.getAttribute('data-job-org'),
        job_title: a.getAttribute('data-job-title'),
        job_category: a.getAttribute('data-job-category'),
        issue_date: a.getAttribute('data-issue-date'),
        featured: a.getAttribute('data-featured'),
        page_type: page
      });
    } else if ((a.getAttribute('href') || '').indexOf('go.remoteimpactjobs.eu/subscribe') !== -1) {
      dl.push({ event: 'subscribe_click', page_type: page, link_text: (a.textContent || '').trim(), link_location: a.getAttribute('data-location') || '' });
    } else if (a.id === 'tally-open') {
      dl.push({ event: 'advertise_form_open', page_type: page });
    }
  }, true);

  /* Footer year: changes by itself at midnight Berlin time on 1 January. The nightly run (build-static.js) then writes it into the pages. */
  function setYear() {
    try {
      var y = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric' }).format(new Date());
      document.querySelectorAll('.footer .small').forEach(function (p) {
        var m = p.textContent.match(/^\s*© (\d{4}) /);
        if (m && Number(y) > Number(m[1])) p.textContent = p.textContent.replace(m[1], y);
      });
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    setYear();
    var c = read();
    if (c === 'granted') loadGA();
    else if (c !== 'denied') showBanner();
  });
})();

/* Phone menu: a tap outside or Escape closes it. The tap only closes the menu, it does not open a link underneath. */
(function () {
  var menu = document.querySelector('.menu');
  if (!menu) return;
  var bar = menu.closest('.topnav') || menu;
  /* iOS only reports taps on plain text when the page has a pointer cursor */
  menu.addEventListener('toggle', function () { document.documentElement.classList.toggle('menu-open', menu.open); });
  /* on window, so that it runs before the click tracking above */
  window.addEventListener('click', function (e) {
    if (!menu.open || menu.contains(e.target)) return;
    if (!bar.contains(e.target)) { e.preventDefault(); e.stopPropagation(); }
    menu.open = false;
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();
