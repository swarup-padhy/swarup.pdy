(function () {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#FFFFFF' : '#0E0E0E');
    }
  } catch (e) {
    void e;
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
