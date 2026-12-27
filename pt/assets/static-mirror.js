/* GitHub Pages mirror: forward public API calls to the official site. */
(function () {
  'use strict';
  if (!/(^|\.)github\.io$/i.test(location.hostname)) return;
  var API_ORIGIN = 'https://openlbs.zwlbs.com:8444';
  var API_RE = /^\/(?:api\/(?:lead|question|track)|track)(?:[?#]|$)/;
  function rewrite(url) {
    if (typeof url !== 'string') return url;
    return API_RE.test(url) ? API_ORIGIN + url : url;
  }
  var nativeFetch = window.fetch;
  if (nativeFetch) {
    window.fetch = function (input, init) {
      if (typeof input === 'string') {
        input = rewrite(input);
      } else if (input && typeof input === 'object') {
        try {
          if (typeof Request !== 'undefined' && input instanceof Request) {
            var mapped = rewrite(input.url);
            if (mapped !== input.url) input = new Request(mapped, input);
          } else if (typeof URL !== 'undefined' && input instanceof URL) {
            input = new URL(rewrite(input.href));
          }
        } catch (e) {}
      }
      return nativeFetch.call(this, input, init);
    };
  }
  if (window.XMLHttpRequest) {
    var nativeOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
      var args = Array.prototype.slice.call(arguments);
      if (typeof url === 'string') args[1] = rewrite(url);
      return nativeOpen.apply(this, args);
    };
  }
  if (navigator.sendBeacon) {
    var nativeBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      return nativeBeacon(rewrite(url), data);
    };
  }
  try {
    var srcDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    if (srcDesc && srcDesc.set) {
      Object.defineProperty(HTMLImageElement.prototype, 'src', {
        configurable: true,
        enumerable: srcDesc.enumerable,
        get: srcDesc.get,
        set: function (value) { srcDesc.set.call(this, rewrite(value)); }
      });
    }
  } catch (e) {}
})();
