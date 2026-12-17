(() => {
  const key = 'curriculr-federmaeppchen:theme';
  const root = document.documentElement;

  try {
    const savedTheme = sessionStorage.getItem(key);
    if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  } catch {
    // When storage is unavailable, the current page can still change its scheme.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('#theme');
    select.value = root.dataset.theme ?? '';
    select.closest('label').hidden = false;

    select.addEventListener('change', () => {
      const theme = select.value;
      if (theme) root.dataset.theme = theme;
      else delete root.dataset.theme;
      try {
        if (theme) sessionStorage.setItem(key, theme);
        else sessionStorage.removeItem(key);
      } catch {
        // The freshly applied selection lasts until this page is left.
      }
    });
  });
})();
