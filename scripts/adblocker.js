(function () {
  'use strict';

  const AD_DOMAINS = [
    'doubleclick.net', 'googlesyndication.com', 'googleadservices.com',
    'adnxs.com', 'adsrvr.org', 'advertising.com', 'taboola.com',
    'outbrain.com', 'criteo.com', 'pubmatic.com', 'rubiconproject.com',
    'openx.net', 'amazon-adsystem.com', 'media.net', 'moatads.com',
    'popads.net', 'propellerads.com', 'revcontent.com', 'mgid.com',
    'carbonads.net', 'buysellads.com', 'ethicalads.io'
  ];

  // 1. Iniezione CSS preventiva (evita FOUC)
  const style = document.createElement('style');
  style.textContent = `
    iframe[src*="ads"], iframe[src*="doubleclick"], iframe[src*="googlesyndication"],
    div[id^="div-gpt-ad"], div[id*="google_ads"], ins.adsbygoogle,
    [class*="ad-banner"], [class*="ad-container"], [class*="ad-wrapper"],
    [class*="sponsored-"], [data-ad-slot], [data-ad-unit], [data-testid="placementTracking"],
    .carbon-wrap, #carbonads, .ea-placement, .OUTBRAIN, .trc_rbox_container {
      display: none !important;
      visibility: hidden !important;
      height: 0 !important;
      width: 0 !important;
      pointer-events: none !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);

  // 2. Intercettazione fetch & XHR verso reti pubblicitarie
  const isAdUrl = (url) => {
    if (!url || typeof url !== 'string') return false;
    return AD_DOMAINS.some((domain) => url.includes(domain));
  };

  const origFetch = window.fetch;
  window.fetch = function (resource) {
    const url = typeof resource === 'string' ? resource : resource?.url;
    if (isAdUrl(url)) {
      return Promise.resolve(new Response('', { status: 204, statusText: 'Blocked' }));
    }
    return origFetch.apply(this, arguments);
  };

  const origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    if (isAdUrl(url)) this._blockedAd = true;
    return origOpen.apply(this, arguments);
  };

  const origSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function () {
    if (this._blockedAd) return;
    return origSend.apply(this, arguments);
  };

  // 3. Pulizia DOM dinamica + Auto-skip video ads
  const cleanDOM = () => {
    const selectors = [
      'iframe[src*="ads"]', 'iframe[src*="doubleclick"]', 'ins.adsbygoogle',
      'div[id^="div-gpt-ad"]', '[data-ad-slot]', '[aria-label="Sponsored"]',
      'ytd-ad-slot-renderer', 'ytmusic-mealbar-promo-renderer'
    ];
    selectors.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el) => el.remove());
    });

    const adOverlay = document.querySelector('.ad-showing, .ad-interrupting');
    if (adOverlay) {
      const video = document.querySelector('video');
      if (video && isFinite(video.duration)) {
        video.muted = true;
        video.currentTime = video.duration;
      }
      const skipBtn = document.querySelector('.ytp-ad-skip-button, .ytp-skip-ad-button, .ytp-ad-skip-button-modern');
      if (skipBtn) skipBtn.click();
    }
  };

  const initObserver = () => {
    cleanDOM();
    if (document.body) {
      new MutationObserver(cleanDOM).observe(document.body, { childList: true, subtree: true });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initObserver);
  } else {
    initObserver();
  }
})();
