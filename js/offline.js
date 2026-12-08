/* Cache application assets only. Local media and existing storage stay untouched. */
(() => {
  if (!('serviceWorker' in navigator) || !window.isSecureContext || !/^https?:$/.test(location.protocol)) return;
  const markReady = () => {
    if (!navigator.serviceWorker.controller) return;
    document.documentElement.dataset.offlineReady = 'true';
    console.info('OnFrame: offline application is ready.');
  };
  navigator.serviceWorker.addEventListener('controllerchange', markReady);
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
    .then(() => navigator.serviceWorker.ready)
    .then(markReady)
    .catch(error => console.warn('OnFrame: offline setup unavailable.', error));
})();
