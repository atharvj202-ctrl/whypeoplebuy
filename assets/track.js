/* Why People Buy: ad tracking.
   Paste your IDs below. While both are empty, nothing loads and no notice shows. */
(function () {
  var META_PIXEL_ID = '1658395439025859';   // e.g. '123456789012345'
  var GA_ID = 'G-Z82VQ5KQ80';           // e.g. 'G-XXXXXXXXXX'

  var KEY = 'wpb-consent';
  var queue = [];
  var ready = false;
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  window.wpbTrack = function (name, data) {
    if (!ready) { queue.push([name, data]); return; }
    data = data || {};
    if (window.fbq) fbq('track', name === 'lead' ? 'Lead' : 'Contact', data);
    if (window.gtag) gtag('event', name === 'lead' ? 'generate_lead' : 'contact', data);
  };

  function load() {
    if (META_PIXEL_ID) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
      document,'script','https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', META_PIXEL_ID); fbq('track', 'PageView');
    }
    if (GA_ID) {
      var g = document.createElement('script'); g.async = true;
      g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); gtag('config', GA_ID);
    }
    ready = true;
    queue.splice(0).forEach(function (q) { window.wpbTrack(q[0], q[1]); });
  }

  // Count every WhatsApp tap on the site as a "contact".
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) window.wpbTrack('contact', { page: location.pathname });
  });

  if (!META_PIXEL_ID && !GA_ID) return;
  var c = stored();
  if (c === 'yes') { load(); return; }
  if (c === 'no') return;

  function notice() {
    var d = document.createElement('div');
    d.className = 'wpb-consent';
    d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Cookie notice');
    d.innerHTML = '<p>I use cookies to see which posts and ads bring people here. No selling your data, I promise. I barely have time to read it.</p>' +
      '<div><button type="button" data-v="yes">Fine, allow</button><button type="button" data-v="no">No thanks</button></div>';
    d.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      store(v); d.remove(); if (v === 'yes') load();
    });
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', notice); else notice();
})();
