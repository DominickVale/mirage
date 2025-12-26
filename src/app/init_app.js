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

const TEXT_SCRAMBLE = '$@%#&*+=-/?><~';

export const initApp = () => {
  // Register GSAP plugins
  const plugins = registerGsapPlugins(gsap);
  createCustomEases(plugins.CustomEase);

  // Query DOM elements
  const elements = queryElements();
  const { splits, revertAll } = createTextSplits(plugins.SplitText);

  // Create routers and animation systems
  const videoRouter = createVideoRouter({ gsap, elements });
  const resetters = createResetters({ gsap, elements, splits });
  const timelines = createTimelines({ gsap, elements, splits });

  // Create the simplified section router
  const sectionRouter = createSectionRouter({
    gsap,
    Observer: plugins.Observer,
    elements,
    timelines,
    resetters,
    videoRouter,
  });

  // Attach hover effects
  const hoverCleanup = attachHoverEffects({
    gsap,
    elements,
    textScramble: TEXT_SCRAMBLE,
  });

  // Attach navigation
  const navigationCleanup = attachNavigation({
    exploreButton: elements.exploreButton,
    goToSection: sectionRouter.goToSection,
  });

  // Reset video states
  videoRouter.resetVideoStates?.();
  videoRouter.resetAnimStates?.();

  // Reset all section states
  resetters.resetMintStates();
  resetters.resetEarnStates();
  resetters.resetTradeStates();
  resetters.resetBuiltStates();
  resetters.resetCommunityStates();
  resetters.resetFooterStates();

  // Set initial state
  sectionRouter.setInitialState();

  // Start preload animation
  timelines.preloadTl.play();

  // Preload videos in background
  videoRouter.preloadAllVideos?.();

  // Start hero transition after preload
  gsap.delayedCall(1, () => videoRouter.playOnce?.('preload', 'heroLoop'));

  // Ensure scroll position is at top
  gsap.set(window, { scrollTo: 0 });

  // Cleanup function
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
