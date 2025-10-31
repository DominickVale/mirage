// ==============================
// BOOT: kill native restoration & hash jumps BEFORE first paint
// ==============================

export const bootScrollControl = () => {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  if (location.hash) {
    history.replaceState(null, '', location.pathname + location.search);
    window.scrollTo(0, 0);
  }

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      window.scrollTo(0, 0);
    }
  });
};

