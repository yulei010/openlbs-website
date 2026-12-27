/* OpenLBS first-party analytics: pageviews and UI events, no IP/UA, no personal fields. */
(function () {
  'use strict';
  if (window.OPENLBS_ANALYTICS) return;
  var SID_KEY = 'openlbs_sid';

  function randomId() {
    try {
      if (window.crypto && window.crypto.getRandomValues) {
        var bytes = new Uint8Array(8);
        window.crypto.getRandomValues(bytes);
        var out = '';
        for (var i = 0; i < bytes.length; i++) out += ('0' + bytes[i].toString(16)).slice(-2);
        return out;
      }
    } catch (e) {}
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  function sessionId() {
    try {
      var existing = sessionStorage.getItem(SID_KEY);
      if (existing) return existing;
      var value = 's-' + randomId();
      sessionStorage.setItem(SID_KEY, value);
      return value;
    } catch (e) {
      return '';
    }
  }

  function referrerHost() {
    try {
      if (!document.referrer) return '';
      return new URL(document.referrer).hostname.replace(/^www\./i, '');
    } catch (e) {
      return '';
    }
  }

  function send(payload) {
    try {
      if (window.__OPENLBS_NO_TRACK) return;
      var body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        try {
          var blob = new Blob([body], { type: 'application/json' });
          if (navigator.sendBeacon('/api/track', blob)) return;
        } catch (e) {}
      }
      if (window.fetch) {
        fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: body,
          credentials: 'same-origin',
          keepalive: true
        }).catch(function () {});
      }
    } catch (e) {}
  }

  function track(name, extra) {
    try {
      if (!name || window.__OPENLBS_NO_TRACK) return;
      var attr = window.OPENLBS_ATTR || {};
      var host = referrerHost();
      var source = attr.source || host || 'direct';
      var props = {};
      if (extra && typeof extra === 'object') {
        Object.keys(extra).slice(0, 8).forEach(function (key) {
          var value = extra[key];
          if (value !== undefined && value !== null && typeof value !== 'object') {
            props[String(key).slice(0, 40)] = String(value).slice(0, 200);
          }
        });
      }
      send({
        event: String(name).slice(0, 40),
        page: location.pathname,
        title: document.title,
        session_id: sessionId(),
        source: source,
        referrer_host: host,
        utm_source: attr.utm_source || '',
        utm_medium: attr.utm_medium || '',
        utm_campaign: attr.utm_campaign || '',
        utm_term: attr.utm_term || '',
        utm_content: attr.utm_content || '',
        props: props
      });
    } catch (e) {}
  }

  if (document.body && document.body.getAttribute('data-analytics-clicks') === '1') {
    document.addEventListener('click', function (e) {
      var node = e.target, a = null;
      while (node && node !== document) {
        if (node.tagName === 'A') { a = node; break; }
        node = node.parentNode;
      }
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (href.indexOf('voice.zwlbs.com') >= 0) track('demo_click', { where: a.id || a.className || 'link' });
      else if (href.indexOf('#talk') >= 0) track('contact_click', { page: location.pathname });
      else if (href.indexOf('tel:') === 0) track('phone_click');
      else if (href.indexOf('mailto:') === 0) track('email_click');
    });
  }

  window.OPENLBS_ANALYTICS = {
    sessionId: sessionId,
    track: track
  };
  track('pageview', {});
})();
