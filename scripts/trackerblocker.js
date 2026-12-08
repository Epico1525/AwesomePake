(function () {
  'use strict';

  const TRACKER_DOMAINS = [
    'google-analytics.com', 'googletagmanager.com', 'analytics.google.com',
    'connect.facebook.net', 'facebook.com/tr', 'pixel.facebook.com',
    'analytics.tiktok.com', 'bat.bing.com', 'clarity.ms',
    'hotjar.com', 'mixpanel.com', 'segment.io', 'segment.com',
    'amplitude.com', 'sentry.io', 'bugsnag.com', 'datadoghq.com',
    'newrelic.com', 'nr-data.net', 'fullstory.com', 'logrocket.com',
    'heapanalytics.com', 'intercom.io', 'hubspot.com', 'hs-analytics.net',
    'marketo.net', 'pardot.com', 'quantserve.com', 'scorecardresearch.com',
    'branch.io', 'appsflyer.com', 'adjust.com', 'kochava.com',
    'plausible.io', 'matomo.', 'mc.yandex.ru', 'stats.wp.com'
  ];

  const isTrackerUrl = (url) => {
    if (!url || typeof url !== 'string') return false;
    return TRACKER_DOMAINS.some((domain) => url.includes(domain));
  };

  // 1. Blocca navigator.sendBeacon
  if (navigator.sendBeacon) {
    const origBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      if (isTrackerUrl(url)) return true;
      return origBeacon(url, data);
    };
  }

  // 2. Intercetta fetch & XHR verso domini di telemetria
  const origFetch = window.fetch;
  window.fetch = function (resource) {
    const url = typeof resource === 'string' ? resource : resource?.url;
    if (isTrackerUrl(url)) {
      return Promise.resolve(new Response('{}', { status: 200 }));
    }
    return origFetch.apply(this, arguments);
  };

  const origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    if (isTrackerUrl(url)) this._blockedTracker = true;
    return origOpen.apply(this, arguments);
  };

  const origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function () {
    if (this._blockedTracker) return;
    return origSend.apply(this, arguments);
  };

  // 3. Blocca pixel 1x1 e tag <script> esterni di analytics
  const origCreateElement = document.createElement.bind(document);
  document.createElement = function (tagName) {
    const el = origCreateElement(tagName);
    if (tagName.toLowerCase() === 'script' || tagName.toLowerCase() === 'img') {
      const origSetAttr = el.setAttribute.bind(el);
      el.setAttribute = function (name, value) {
        if (name === 'src' && isTrackerUrl(value)) return;
        return origSetAttr(name, value);
      };
      Object.defineProperty(el, 'src', {
        set(value) {
          if (!isTrackerUrl(value)) origSetAttr('src', value);
        },
        get() {
          return el.getAttribute('src') || '';
        }
      });
    }
    return el;
  };

  // 4. Neutralizza stub globali
  window.ga = window.ga || function () {};
  window.gtag = window.gtag || function () {};
  window.fbq = window.fbq || function () {};
  window._hjSettings = {};
})();
