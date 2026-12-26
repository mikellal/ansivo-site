/* ANSIVO analytics — aggregate counters only, no cookies, no personal data. */
(function () {
  var API = 'https://ansivo-analytics.mikellaly1520.workers.dev/collect';
  function send(e, extra) {
    try {
      var body = JSON.stringify(Object.assign({ e: e, p: location.pathname }, extra || {}));
      if (navigator.sendBeacon) navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' }));
      else fetch(API, { method: 'POST', body: body, keepalive: true }).catch(function () {});
    } catch (err) {}
  }
  send('pageview');
  try {
    if (!sessionStorage.getItem('ansivoSeen')) {
      sessionStorage.setItem('ansivoSeen', '1');
      var src = new URLSearchParams(location.search).get('utm_source');
      if (!src && document.referrer) { try { src = new URL(document.referrer).hostname; } catch (e) {} }
      send('visitor', { s: src || 'direct' });
    }
  } catch (e) {}
  function productName() {
    var el = document.getElementById('mName');
    return el ? el.textContent.trim() : '';
  }
  document.addEventListener('click', function (e) {
    try {
      if (e.target.closest('#mAdd')) {
        if (document.querySelector('#mSizes .size.sel')) send('add_to_cart', { pr: productName() });
      } else if (e.target.closest('#mBuy')) {
        if (document.querySelector('#mSizes .size.sel')) send('buy_click', { pr: productName() });
      } else if (e.target.closest('#checkoutBtn')) {
        send('checkout_click');
      }
    } catch (err) {}
  }, true);
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'dropForm') send('join_submit');
  }, true);
})();
