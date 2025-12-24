import gsap from 'gsap';

import { registerGsapPlugins } from '../gsap/register_gsap_plugins.js';
import { createCustomEases } from '../gsap/create_custom_eases.js';
import { createTextSplits } from '../gsap/create_text_splits.js';
import { queryElements } from '../dom/query_elements.js';
import { createVideoRouter } from '../video/create_video_router.js';
import { createResetters } from '../animations/create_resetters.js';
import { createTimelines } from '../animations/create_timelines.js';
import { createSectionRouter } from '../animations/create_section_router.js';
import { attachHoverEffects } from '../animations/attach_hover_effects.js';
import { attachNavigation } from '../animations/attach_navigation.js';

const DEBUG = false;
const debugLog = (...args) => {
  if (!DEBUG) {
    return;
  }

  console.log('[mirage]', ...args);
};

const TEXT_SCRAMBLE = '$@%#&*+=-/?><~';

export const initApp = () => {
  const plugins = registerGsapPlugins(gsap);
  createCustomEases(plugins.CustomEase);

  const elements = queryElements();
  const { splits, revertAll } = createTextSplits(plugins.SplitText);

  const videoRouter = createVideoRouter({ gsap, elements });
  const resetters = createResetters({ gsap, elements, splits });
  const timelines = createTimelines({ gsap, elements, splits });

  const sectionRouter = createSectionRouter({
    gsap,
    Observer: plugins.Observer,
    elements,
    timelines,
    resetters,
    videoRouter,
  });

  const hoverCleanup = attachHoverEffects({
    gsap,
    elements,
    textScramble: TEXT_SCRAMBLE,
    debugLog,
  });

  const navigationCleanup = attachNavigation({
    exploreButton: elements.exploreButton,
    goToSection: sectionRouter.goToSection,
  });

  videoRouter.resetVideoStates?.();
  videoRouter.resetAnimStates?.();

  resetters.resetMintStates();
  resetters.resetEarnStates();
  resetters.resetTradeStates();
  resetters.resetBuiltStates();
  resetters.resetCommunityStates();
  resetters.resetFooterStates();

  sectionRouter.setInitialState();

  // Start preload animation immediately for responsiveness
  timelines.preloadTl.play();
  
  // Preload all videos in background for seamless transitions
  // The preload video plays first, giving time for other videos to buffer
  videoRouter.preloadAllVideos?.();
  
  // Start the preload -> hero transition after a delay
  gsap.delayedCall(1, () => videoRouter.playOnce?.('preload', 'heroLoop'));

  gsap.set(window, { scrollTo: 0 });

  const cleanup = () => {
    revertAll();

    Object.values(timelines).forEach((timeline) => {
      timeline?.kill?.();
    });

    sectionRouter.cleanup();
    hoverCleanup();
    navigationCleanup();
  };

  return cleanup;
};

