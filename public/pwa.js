/* Registers the service worker and, on the hub page only, shows iPhone / iPad users how to install the hub.
   iOS Safari has no install prompt: the only way is Share, then Add to Home Screen. */
(() => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
    });
  }

  const KEY = 'nca-aiio:install-hint-dismissed';
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const isHub = location.pathname === '/' || location.pathname === '/index.html' || location.pathname === '/index';
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  let dismissed = false;
  try { dismissed = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (!isIOS || standalone || !isHub || dismissed) return;

  const show = () => {
    const share = '<svg aria-hidden="true" width="16" height="20" viewBox="0 0 16 20" style="vertical-align:-3px"><path d="M8 1v12M4 5l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 8H2v11h12V8h-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
    const box = document.createElement('aside');
    box.setAttribute('role', 'note');
    box.setAttribute('aria-label', 'Install this study hub');
    box.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));z-index:50;' +
      'width:min(560px,calc(100% - 24px));box-sizing:border-box;display:flex;gap:12px;align-items:flex-start;padding:14px 14px 14px 16px;' +
      'background:var(--panel,#f3f6f2);color:var(--ink,#121614);border:1.5px solid var(--g,#76b900);border-radius:14px;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.18);font:15px/1.5 Inter,system-ui,sans-serif';
    box.innerHTML =
      '<img src="/icons/apple-touch-icon.png" alt="" width="44" height="44" style="border-radius:10px;flex:none">' +
      '<div style="flex:1"><b style="font-family:\'Inter Tight\',Inter,sans-serif">Install the study hub</b><br>' +
      (isSafari
        ? 'Tap ' + share + ' <b>Share</b>, then <b>Add to Home Screen</b>. It opens full screen and works offline.'
        : 'Open this page in <b>Safari</b>, tap ' + share + ' <b>Share</b>, then <b>Add to Home Screen</b>.') +
      '</div>' +
      '<button type="button" aria-label="Dismiss" style="flex:none;min-width:44px;min-height:44px;margin:-8px -6px 0 0;border:0;background:none;color:inherit;font-size:24px;line-height:1;cursor:pointer">×</button>';
    box.querySelector('button').addEventListener('click', () => {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      box.remove();
    });
    document.body.appendChild(box);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
