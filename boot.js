/* Tara! — start-up: choose the language to open and the app's own language (English or German),
   then load their files and the app, in this order. */
(function () {
  const Tara = window.Tara;
  const find = (id) => Tara.languages.find((l) => l.id === id);
  const offered = (l) => l && l.status === 'available';

  // Android's browser offers to install the app, often before app.js has loaded; app.js shows it as a button.
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    Tara.installOffer = e;
    if (Tara.onInstallOffer) Tara.onInstallOffer();
  });

  let rec = null;
  try { rec = JSON.parse(localStorage.getItem('tara-v3')); } catch (e) { /* no saved progress yet */ }
  const params = new URLSearchParams(location.search);
  const asked = find(params.get('lang'));   // ?lang=xx opens any language, for testing
  const lang = asked || (offered(find(rec && rec.active)) ? find(rec.active) : Tara.languages.find(offered));

  // The language you learn from. Saved in settings.ui; a first start follows the phone's language.
  // Records from before German existed have no setting and stay English. ?ui=de|en overrides it, for testing.
  const saved = rec && rec.settings ? (rec.settings.ui || 'en') : (/^de\b/i.test(navigator.language || '') ? 'de' : 'en');
  Tara.ui = (params.get('ui') || saved) === 'de' ? 'de' : 'en';
  document.documentElement.lang = Tara.ui;

  Tara.base = `languages/${lang.id}/`;
  const files = [Tara.base + 'language.js', Tara.base + 'course.js', Tara.base + 'audio/index.js'];
  if (Tara.ui === 'de') files.push('languages/de.js', Tara.base + 'de.js');
  files.push('app.js');
  let failed = false;
  files.forEach((src) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;   // run in order
    s.onerror = () => {
      if (failed) return;
      failed = true;
      document.getElementById('app').innerHTML = Tara.ui === 'de'
        ? '<div class="empty"><h2>Tara! konnte nicht laden</h2><p>Prüfe deine Internetverbindung und öffne die App erneut.</p></div>'
        : '<div class="empty"><h2>Tara! couldn’t load</h2><p>Check your internet connection and open the app again.</p></div>';
    };
    document.body.appendChild(s);
  });
})();
