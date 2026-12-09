(() => {
  const { gtmId, gaId } = document.currentScript.dataset;
  const key = 'kg-cookie-preferences-v1';
  const banner = document.getElementById('cookieBanner');
  const dialog = document.getElementById('cookieDialog');
  const checkbox = document.getElementById('analyticsConsent');
  const manage = document.getElementById('manageCookies');
  let active = false;

  function readChoice() {
    try {
      const choice = localStorage.getItem(key);
      return choice === 'accept' || choice === 'reject' ? choice : null;
    } catch {
      return null;
    }
  }

  function removeAnalyticsCookies() {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (name !== '_ga' && !name.startsWith('_ga_')) continue;
      const remove = name + '=; Max-Age=0; Path=/';
      document.cookie = remove;
      const labels = location.hostname.split('.');
      for (let index = 0; index < labels.length - 1; index += 1) {
        document.cookie = remove + '; Domain=' + labels.slice(index).join('.');
      }
    }
  }

  function applyChoice(choice) {
    banner.hidden = choice !== null;
    const enabled = Boolean(gtmId) && choice === 'accept';
    if (gaId) window['ga-disable-' + gaId] = !enabled;
    if (!enabled) {
      if (choice === 'reject') removeAnalyticsCookies();
      if (active) location.reload();
      return;
    }
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId);
    document.head.append(script);
  }

  let choice = readChoice();

  function trackButton(buttonId) {
    if (active && choice === 'accept' && buttonId) {
      window.dataLayer.push({ event: 'button_click', button_id: buttonId });
    }
  }

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('[data-track-button]');
    trackButton(button?.dataset.trackButton);
  }, { capture: true });

  document.addEventListener('submit', (event) => {
    trackButton(event.target.dataset.trackSubmit);
  }, { capture: true });

  function save(enabled) {
    choice = enabled && gtmId ? 'accept' : 'reject';
    try {
      localStorage.setItem(key, choice);
    } catch {
      // Apply the choice for this visit when storage is unavailable.
    }
    if (dialog.open) dialog.close();
    applyChoice(choice);
  }

  function openPreferences() {
    checkbox.checked = choice === 'accept' && Boolean(gtmId);
    dialog.showModal();
  }

  if (!gtmId) {
    checkbox.disabled = true;
    document.getElementById('analyticsUnavailable').hidden = false;
  }
  manage.hidden = false;
  manage.addEventListener('click', openPreferences);
  document.getElementById('cookiePreferences').addEventListener('click', openPreferences);
  document.getElementById('acceptCookies').addEventListener('click', () => save(true));
  document.getElementById('rejectCookies').addEventListener('click', () => save(false));
  document.getElementById('saveCookies').addEventListener('click', () => save(checkbox.checked));
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) {
      choice = readChoice();
      applyChoice(choice);
    }
  });
  applyChoice(choice);
})();
