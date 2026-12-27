(function () {
  'use strict';
  var params;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }
  var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'bd_vid', 'msclkid'];
  var ttl = 30 * 24 * 60 * 60 * 1000;
  var now = Date.now();
  var stored = null;
  try { stored = JSON.parse(localStorage.getItem('openlbs_attr') || 'null'); } catch (e) {}
  if (!stored || !stored.ts || (now - stored.ts) > ttl) stored = {};
  if (!stored.first_landing) stored.first_landing = location.pathname + location.search;
  if (!stored.referrer && document.referrer) stored.referrer = document.referrer;

  var changed = false;
  if (params) {
    keys.forEach(function (k) {
      var v = params.get(k);
      if (v) { stored[k] = v; changed = true; }
    });
  }
  if (changed) stored.ts = now;
  if (!stored.ts) stored.ts = now;
  if (!stored.landing) stored.landing = location.pathname + location.search;

  stored.source = stored.utm_source || stored.utm_medium || stored.gclid || stored.bd_vid || stored.msclkid || '';
  if (!stored.source && stored.referrer) {
    try { stored.source = new URL(stored.referrer).hostname.replace(/^www\./, ''); }
    catch (e) { stored.source = 'referrer'; }
  }
  if (!stored.source) stored.source = 'direct';

  try { localStorage.setItem('openlbs_attr', JSON.stringify(stored)); } catch (e) {}
  window.OPENLBS_ATTR = stored;
})();
