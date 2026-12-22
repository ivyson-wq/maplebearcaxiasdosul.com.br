// ═══════════════════════════════════════════════════════
//  Maple Bear Caxias do Sul — Google Analytics 4 + LGPD
//  Incluir: <script src="/blog/analytics.js" defer></script>
//  GA4 Measurement ID: G-7KN8ZP8NMF
// ═══════════════════════════════════════════════════════
(function() {
  var GA_ID = 'G-7KN8ZP8NMF';
  var CONSENT_KEY = 'mb_cookie_consent_v2';

  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  var consent = localStorage.getItem(CONSENT_KEY);

  gtag('consent', 'default', {
    analytics_storage: consent === 'accepted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(script);

  gtag('js', new Date());

  var path = location.pathname;
  var config = { page_title: document.title, send_page_view: true };

  if (path.includes('/blog/') && path !== '/blog/' && path !== '/blog/index.html') {
    var section = document.querySelector('meta[property="article:section"]');
    config.content_group = 'Blog' + (section ? ' - ' + section.content : '');
  }

  gtag('config', GA_ID, config);

  // Scroll Depth
  var scrollMarks = { 25: false, 50: false, 75: false, 100: false };
  window.addEventListener('scroll', function() {
    var pct = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
    [25, 50, 75, 100].forEach(function(mark) {
      if (pct >= mark && !scrollMarks[mark]) {
        scrollMarks[mark] = true;
        gtag('event', 'scroll_depth', { event_label: mark + '%', value: mark, non_interaction: true });
      }
    });
  });

  // CTA Click Tracking
  document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href*="wa.me"], a[href*="#contact"], a[href*="/agendar"], [data-track]').forEach(function(el) {
      el.addEventListener('click', function() {
        gtag('event', 'cta_click', { event_label: el.getAttribute('data-track') || el.textContent.trim().substring(0, 50) });
      });
    });
  });

  // O aviso de cookies é um só, o de /assets/components.js (antes o blog mostrava dois).
})();
