import { bootScrollControl } from './app/scroll_boot.js';
import { initApp } from './app/init_app.js';

bootScrollControl();

let teardown = null;

const handleLoad = () => {
  teardown = initApp();
};

const handlePageHide = () => {
  teardown?.();
  teardown = null;
};

window.addEventListener('load', handleLoad, { once: true });
window.addEventListener('pagehide', handlePageHide, { once: true });

