/* Tara! — start-up: choose the language to open, then load its files and the app, in this order. */
(function () {
  const Tara = window.Tara;
  const find = (id) => Tara.languages.find((l) => l.id === id);
  const offered = (l) => l && l.status === 'available';

  let saved = null;
  try { saved = (JSON.parse(localStorage.getItem('tara-v3')) || {}).active; } catch (e) { /* no saved progress yet */ }
  const asked = find(new URLSearchParams(location.search).get('lang'));   // ?lang=xx opens any language, for testing
  const lang = asked || (offered(find(saved)) ? find(saved) : Tara.languages.find(offered));

  Tara.base = `languages/${lang.id}/`;
  let failed = false;
  [Tara.base + 'language.js', Tara.base + 'course.js', Tara.base + 'audio/index.js', 'app.js'].forEach((src) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = false;   // run in order
    s.onerror = () => {
      if (failed) return;
      failed = true;
      document.getElementById('app').innerHTML = '<div class="empty"><h2>Tara! couldn’t load</h2><p>Check your internet connection and open the app again.</p></div>';
    };
    document.body.appendChild(s);
  });
})();
