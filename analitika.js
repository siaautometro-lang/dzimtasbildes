// Google Analytics 4: ielādējas tikai pēc apmeklētāja piekrišanas.
// Kamēr GA_ID ir tukšs, nekas nenotiek un josla netiek rādīta.
(function () {
  var GA_ID = 'G-9VKBL91XLB';
  if (!GA_ID) return;

  var KEY = 'db-sikdatnes';
  var en = document.documentElement.lang === 'en';
  var T = en
    ? { t: 'May we use Google Analytics cookies to count visits and see which pages are useful? What you write in the form is not sent to Google.', y: 'Allow', n: 'Decline', l: 'Cookies' }
    : { t: 'Vai drīkstam izmantot Google Analytics sīkdatnes, lai saskaitītu apmeklējumus un saprastu, kas lapā noder? Formā rakstīto Google nesūtām.', y: 'Atļaut', n: 'Noraidīt', l: 'Sīkdatnes' };
  var started = false;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function gtag() { window.dataLayer.push(arguments); }

  function start() {
    window['ga-disable-' + GA_ID] = false;
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    gtag('js', new Date());
    gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    if (/\/(paldies|thank-you)(\.html)?\/?$/.test(location.pathname)) {
      gtag('event', 'generate_lead', { form_language: en ? 'en' : 'lv' });
    }
  }

  function stop() {
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') !== 0) return;
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = n + '=; Max-Age=0; path=/' + d;
      });
    });
  }

  function banner() {
    if (document.getElementById('sikdatnes')) return;
    var b = document.createElement('div');
    b.id = 'sikdatnes';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', T.l);
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:50;max-width:520px;box-sizing:border-box;padding:20px;border-radius:14px;background:#1F1812;border:1px solid rgba(212,162,76,.5);box-shadow:0 14px 40px rgba(0,0,0,.6);color:#F2E8D5;font:400 14px/1.55 Manrope,system-ui,sans-serif;text-align:left';
    var p = document.createElement('p');
    p.style.cssText = 'margin:0 0 14px;font-size:14px;line-height:1.55;color:#F2E8D5';
    p.textContent = T.t;
    b.appendChild(p);
    [[T.y, 'ja', start], [T.n, 'ne', stop]].forEach(function (o) {
      var k = document.createElement('button');
      k.type = 'button';
      k.textContent = o[0];
      k.style.cssText = 'min-height:44px;padding:0 22px;margin-right:10px;border-radius:999px;border:1px solid #D4A24C;background:transparent;color:#F2E8D5;font:600 14px/1 Manrope,system-ui,sans-serif;cursor:pointer';
      k.onclick = function () { set(o[1]); o[2](); b.remove(); };
      b.appendChild(k);
    });
    document.body.appendChild(b);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    if (a.hasAttribute('data-sikdatnes')) { e.preventDefault(); banner(); return; }
    var h = a.getAttribute('href') || '';
    if (started && /^(tel|mailto):/.test(h)) gtag('event', h.indexOf('tel:') === 0 ? 'click_phone' : 'click_email');
  });
  document.querySelectorAll('[data-sikdatnes]').forEach(function (a) { a.hidden = false; });

  if (get() === 'ja') start();
  else if (get() !== 'ne') banner();
})();
