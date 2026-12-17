(() => {
  const key = 'curriculr-federmaeppchen:theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');

  try {
    const saved = sessionStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch {
    // Ohne Sitzungsspeicher gilt die Handwahl bis zum Seitenwechsel.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('#theme');
    const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    function render() {
      const isDark = dark();
      const label = isDark ? 'Hell' : 'Dunkel';
      button.querySelector('svg > path').style.display = isDark ? 'none' : '';
      button.querySelector('svg > g').style.display = isDark ? '' : 'none';
      button.querySelector('span').textContent = label;
      button.setAttribute('aria-label', label);
      button.hidden = false;
    }
    button.addEventListener('click', () => {
      root.dataset.theme = dark() ? 'light' : 'dark';
      render();
      try {
        sessionStorage.setItem(key, root.dataset.theme);
      } catch {
        // Lokales Umschalten funktioniert auch bei gesperrtem Speicher.
      }
    });
    system.addEventListener('change', render);
    render();
  });
})();
