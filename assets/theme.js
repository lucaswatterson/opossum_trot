// Apply the saved appearance before the stylesheet paints the page.
(() => {
  let theme = 'light';
  try {
    if (localStorage.getItem('opossum-trot-theme') === 'dark') theme = 'dark';
  } catch { /* Default to the original light design when storage is unavailable. */ }
  document.documentElement.dataset.theme = theme;
})();
