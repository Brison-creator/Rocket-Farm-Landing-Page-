/* ------------------------------------------------------------------
   1. Scroll reveal
------------------------------------------------------------------ */
(function () {
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  items.forEach(function (el) { io.observe(el); });
})();

/* ------------------------------------------------------------------
   2. Footer year
------------------------------------------------------------------ */
var yr = document.getElementById('year'); if (yr) yr.textContent = new Date().getFullYear();

/* ------------------------------------------------------------------
   3. Waitlist form — no-backend fallback.
      If you set a real `action` on the form, DELETE this block.
------------------------------------------------------------------ */
(function () {
  var form = document.getElementById('waitlist-form');
  var msg  = document.getElementById('form-msg');
  if (!form || !msg) return;

  /* Look fields up by id: form.name would return the form's own name
     attribute, not the "name" input. */
  var $ = function (id) { return document.getElementById(id); };

  /* Where reservations land. Assembled at runtime so scrapers reading the
     raw HTML don't harvest it. Swap back to 'stay@therocketfarm.com' once
     that forwarder exists at Namecheap. */
  var TO = ['admin', 'nohm.app'].join('@');
  var PAY_LINK = '';                     // e.g. 'https://buy.stripe.com/xxxx' — leave empty until it exists
  if (PAY_LINK) {
    var pr = document.getElementById('pay-row'), pl = document.getElementById('pay-link');
    if (pr && pl) { pl.href = PAY_LINK; pr.hidden = false; }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name  = $('name').value.trim();
    var phone = $('phone').value.trim();
    var email = $('email').value.trim();
    var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    var validPhone = phone.replace(/\D/g, '').length >= 10;

    var bad = !name ? $('name') : !validPhone ? $('phone') : !validEmail ? $('email') : null;
    if (bad) {
      msg.className = 'form-msg show';
      msg.style.borderColor = 'rgba(124,124,124,.5)';
      msg.style.background  = 'rgba(124,124,124,.12)';
      msg.textContent = 'Please add your name, a phone number and a valid email address.';
      bad.focus();
      return;
    }

    var body =
      'Name: '    + name + '\n' +
      'Company: ' + ($('company').value.trim() || '(not given)') + '\n' +
      'Reason: '  + $('reason').value + '\n' +
      'Phone: '   + phone + '\n' +
      'Email: '   + email + '\n';

    var href = 'mailto:' + TO +
      '?subject=' + encodeURIComponent('Rocket Farm reservation — ' + name) +
      '&body='    + encodeURIComponent(body);

    msg.className = 'form-msg show';
    msg.style.borderColor = '';
    msg.style.background  = '';
    msg.innerHTML = 'Thanks, ' + name.replace(/[<>&]/g, '') +
      ' — your email app should be opening with the details filled in. We will get back to you personally, and you will hear rates first. ' +
      'If it didn\'t, send them to <a href="mailto:' + TO + '">' + TO + '</a>.';

    window.location.href = href;
  });
})();

/* ------------------------------------------------------------------
   4. Mobile menu
------------------------------------------------------------------ */
(function () {
  var hdr = document.getElementById('site-header');
  var btn = hdr && hdr.querySelector('.nav-toggle');
  if (!hdr || !btn) return;
  function set(open) {
    hdr.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { set(!hdr.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', function (e) { if (hdr.classList.contains('open') && !hdr.contains(e.target)) set(false); });
})();

/* ------------------------------------------------------------------
   5. Section index on the rules page
------------------------------------------------------------------ */
(function () {
  var links = [].slice.call(document.querySelectorAll('.toc ol a'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var cur = -1;
  function set(i) {
    if (i === cur) return; cur = i;
    links.forEach(function (a, k) { a.classList.toggle('cur', k === i); });
    var a = links[i]; if (a && a.scrollIntoView && window.innerWidth < 980) {
      a.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) set(secs.indexOf(e.target)); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  secs.forEach(function (s) { if (s) io.observe(s); });
})();

/* ------------------------------------------------------------------
   6. Day / night sky: re-check the Central-time clock each minute unless
      the visitor has chosen one with the header toggle.
------------------------------------------------------------------ */
(function () {
  var root = document.documentElement;
  function hourCT() {
    return parseInt(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', hourCycle: 'h23' }).format(new Date()), 10) % 24;
  }
  function stored() { try { return localStorage.getItem('rf-theme'); } catch (e) { return null; } }
  function apply() {
    var pref = stored();
    var day = false; // the site is always under a night sky
    root.setAttribute('data-theme', day ? 'day' : 'night');
    var reset = document.querySelector('.sky-reset'); if (reset) reset.hidden = !pref;
    var sw = document.querySelector('.sky-switch'); if (sw) sw.textContent = day ? 'Switch to night sky' : 'Switch to day sky';
  }
  function flip(e) {
    if (e) e.preventDefault();
    var next = root.getAttribute('data-theme') === 'day' ? 'night' : 'day';
    try { localStorage.setItem('rf-theme', next); } catch (x) {}
    apply();
  }
  [].forEach.call(document.querySelectorAll('.theme-toggle,.sky-switch'), function (el) { el.addEventListener('click', flip); });
  var reset = document.querySelector('.sky-reset');
  if (reset) reset.addEventListener('click', function (e) { e.preventDefault(); try { localStorage.removeItem('rf-theme'); } catch (x) {} apply(); });
  if (!new URLSearchParams(location.search).get('sky')) { apply(); setInterval(apply, 60000); }
  else {
    var r = document.querySelector('.sky-reset'); if (r) r.hidden = true;
    var sw2 = document.querySelector('.sky-switch'); if (sw2) sw2.textContent = root.getAttribute('data-theme') === 'day' ? 'Switch to night sky' : 'Switch to day sky';
  }
})();

/* ------------------------------------------------------------------
   7. Crew booking button pre-selects the reason on the form
------------------------------------------------------------------ */
(function () {
  var a = document.querySelector('[data-reason]'), sel = document.getElementById('reason');
  if (!a || !sel) return;
  a.addEventListener('click', function () {
    var want = a.getAttribute('data-reason');
    [].forEach.call(sel.options, function (o) { if (o.text === want) sel.value = o.value; });
  });
})();
