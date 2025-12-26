export const createSectionRouter = ({
  gsap,
  Observer,
  elements,
  timelines,
  resetters,
  videoRouter,
}) => {
  const sections = ['hero', 'mint', 'earn', 'trade', 'built', 'community', 'footer'];
  let currentIndex = 0;
  let isAnimating = false;

  const {
    heroContent,
    mintContent,
    earnContent,
    tradeContent,
    builtContent,
    communityContent,
  } = elements;

  const {
    preloadTl,
    heroInTl,
    heroOutTl,
    heroVideoXPercentInTl,
    heroBgInTl,
    heroBgOutTl,
    mintInTl,
    mintAnimTl,
    mintNavInTl,
    mintOutTl,
    mintNavOutTl,
    earnInTl,
    earnOutTl,
    tradeInTl,
    tradeOutTl,
    builtInTl,
    builtOutTl,
    builtBgInTl,
    builtBgOutTl,
    builtNavInTl,
    builtNavOutTl,
    communityInTl,
    communityOutTl,
    communityBgInTl,
    communityBgOutTl,
    footerInTl,
    footerOutTl,
  } = timelines;

  const {
    resetPreloadStates,
    resetHeroStates,
    resetMintStates,
    resetEarnStates,
    resetTradeStates,
    resetBuiltStates,
    resetCommunityStates,
    resetFooterStates,
  } = resetters;

  const { playOnce, playLoop, durationFor, hideCurrent } = videoRouter;

  // Get video clip duration - this is critical for seamless video transitions
  const getClipDuration = (name) => {
    if (typeof durationFor !== 'function') {
      return 0;
    }
    const duration = durationFor(name);
    return Number.isFinite(duration) ? duration : 0;
  };

  // Simple lock/unlock for animations
  const lock = (duration, callback) => {
    isAnimating = true;
    gsap.delayedCall(duration, () => {
      isAnimating = false;
      callback?.();
    });
  };

  // Scroll to section element
  const scrollToSection = (sectionName) => {
    gsap.to(window, {
      duration: 0.6,
      ease: 'power2.inOut',
      scrollTo: `#${sectionName}`,
    });
  };

  // Define transitions - each returns the MINIMUM lock duration
  // For video transitions, we MUST wait for the video to finish
  const transitions = {
    // hero (0) → mint (1) - HAS VIDEO
    heroToMint: {
      play: () => {
        heroOutTl?.restart();
        resetMintStates();
        mintNavInTl?.restart();
        mintAnimTl?.restart();
        gsap.delayedCall(1.5, () => mintInTl?.restart());
        playOnce?.('heroToMint', 'mintLoop');
        
        // Lock for the VIDEO duration - this is critical for seamless transition
        const videoDuration = getClipDuration('heroToMint');
        return Math.max(videoDuration, 2.5);
      },
    },
    // mint (1) → hero (0) - HAS VIDEO
    mintToHero: {
      play: () => {
        mintOutTl?.restart();
        mintNavOutTl?.restart();
        resetHeroStates();
        heroVideoXPercentInTl?.restart();
        gsap.delayedCall(1, () => heroInTl?.restart());
        playOnce?.('mintToHero', 'heroLoop');
        
        // Lock for the VIDEO duration
        const videoDuration = getClipDuration('mintToHero');
        return Math.max(videoDuration, 2);
      },
    },
    // mint (1) → earn (2) - HAS VIDEO
    mintToEarn: {
      play: () => {
        mintOutTl?.restart();
        resetEarnStates();
        gsap.delayedCall(1, () => earnInTl?.restart());
        playOnce?.('mintToEarn', 'earnLoop');
        
        // Lock for the VIDEO duration
        const videoDuration = getClipDuration('mintToEarn');
        return Math.max(videoDuration, 2);
      },
    },
    // earn (2) → mint (1) - HAS VIDEO
    earnToMint: {
      play: () => {
        earnOutTl?.restart();
        resetMintStates();
        playOnce?.('earnToMint', 'mintLoop');
        gsap.delayedCall(1.5, () => mintInTl?.restart());
        
        // Lock for the VIDEO duration
        const videoDuration = getClipDuration('earnToMint');
        return Math.max(videoDuration, 2.5);
      },
    },
    // earn (2) → trade (3) - HAS VIDEO
    earnToTrade: {
      play: () => {
        earnOutTl?.restart();
        resetTradeStates();
        gsap.delayedCall(1, () => tradeInTl?.restart());
        playOnce?.('earnToTrade', 'tradeLoop');
        
        // Lock for the VIDEO duration
        const videoDuration = getClipDuration('earnToTrade');
        return Math.max(videoDuration, 2);
      },
    },
    // trade (3) → earn (2) - HAS VIDEO
    tradeToEarn: {
      play: () => {
        tradeOutTl?.restart();
        resetEarnStates();
        gsap.delayedCall(1, () => earnInTl?.restart());
        playOnce?.('tradeToEarn', 'earnLoop');
        
        // Lock for the VIDEO duration
        const videoDuration = getClipDuration('tradeToEarn');
        return Math.max(videoDuration, 2);
      },
    },
    // trade (3) → built (4) - HAS VIDEO
    tradeToBuilt: {
      play: () => {
        tradeOutTl?.restart();
        gsap.delayedCall(1, () => heroBgOutTl?.restart());
        resetBuiltStates();
        gsap.delayedCall(1, () => builtNavInTl?.restart());
        gsap.delayedCall(1.25, () => builtBgInTl?.restart());
        gsap.delayedCall(1.5, () => builtInTl?.restart());
        playOnce?.('tradeToBuilt');
        
        // Lock for the VIDEO duration - hide video after it finishes
        const videoDuration = getClipDuration('tradeToBuilt');
        if (videoDuration > 0) {
          gsap.delayedCall(videoDuration, () => hideCurrent?.());
        } else {
          hideCurrent?.();
        }
        
        return Math.max(videoDuration, 2.5);
      },
    },
    // built (4) → trade (3) - HAS VIDEO
    builtToTrade: {
      play: () => {
        builtOutTl?.restart();
        gsap.delayedCall(0.25, () => builtBgOutTl?.restart());
        builtNavOutTl?.restart();
        resetTradeStates();
        gsap.delayedCall(0.5, () => heroBgInTl?.restart());
        gsap.delayedCall(2, () => tradeInTl?.restart());
        
        // Play video after a delay, lock for video duration
        const videoDuration = getClipDuration('builtToTrade');
        gsap.delayedCall(1, () => playOnce?.('builtToTrade', 'tradeLoop'));
        
        // Total lock = delay + video duration
        return Math.max(1 + videoDuration, 3);
      },
    },
    // built (4) → community (5) - NO VIDEO
    builtToCommunity: {
      play: () => {
        builtOutTl?.restart();
        gsap.delayedCall(0.25, () => builtBgOutTl?.restart());
        resetCommunityStates();
        gsap.delayedCall(0.75, () => communityBgInTl?.restart());
        gsap.delayedCall(1.25, () => communityInTl?.restart());
        hideCurrent?.();
        return 2.5;
      },
    },
    // community (5) → built (4) - NO VIDEO
    communityToBuilt: {
      play: () => {
        communityOutTl?.restart();
        gsap.delayedCall(0.3, () => communityBgOutTl?.restart());
        resetBuiltStates();
        gsap.delayedCall(1.2, () => builtBgInTl?.restart());
        gsap.delayedCall(1.6, () => builtInTl?.restart());
        hideCurrent?.();
        return 2.5;
      },
    },
    // community (5) → footer (6) - NO VIDEO
    communityToFooter: {
      play: () => {
        footerInTl?.restart();
        hideCurrent?.();
        return 1;
      },
    },
    // footer (6) → community (5) - NO VIDEO
    footerToCommunity: {
      play: () => {
        footerOutTl?.restart();
        return 0.8;
      },
    },
  };

  // Get transition key based on from/to indices
  const getTransitionKey = (fromIndex, toIndex) => {
    const from = sections[fromIndex];
    const to = sections[toIndex];
    return `${from}To${to.charAt(0).toUpperCase() + to.slice(1)}`;
  };

  // Main navigation function
  const goToSection = (targetSectionOrIndex, { force = false } = {}) => {
    // Block if already animating (unless forced)
    if (isAnimating && !force) {
      return;
    }

    const targetIndex = typeof targetSectionOrIndex === 'number'
      ? targetSectionOrIndex
      : sections.indexOf(targetSectionOrIndex);

    // Validate target
    if (targetIndex < 0 || targetIndex >= sections.length || targetIndex === currentIndex) {
      return;
    }

    const transitionKey = getTransitionKey(currentIndex, targetIndex);
    const transition = transitions[transitionKey];

    if (!transition) {
      console.warn(`No transition defined for ${sections[currentIndex]} → ${sections[targetIndex]}`);
      return;
    }

    // Execute transition and get lock duration
    const duration = transition.play();
    
    // Update state
    currentIndex = targetIndex;

    // Scroll to new section
    scrollToSection(sections[targetIndex]);

    // Lock scrolling for the duration - ensures video finishes before next scroll
    lock(duration);
  };

  // Navigate by direction
  const next = () => {
    if (currentIndex < sections.length - 1) {
      goToSection(currentIndex + 1);
    }
  };

  const prev = () => {
    if (currentIndex > 0) {
      goToSection(currentIndex - 1);
    }
  };

  // Create observer for scroll/touch events
  const observer = Observer.create({
    target: window,
    type: 'wheel,touch',
    onUp: prev,
    onDown: next,
    tolerance: 50,
    preventDefault: true,
  });

  const cleanup = () => {
    observer.kill();
  };

  const setInitialState = () => {
    currentIndex = 0;
    isAnimating = false;

    gsap.set([mintContent, earnContent, tradeContent, builtContent, communityContent], { 
      visibility: 'hidden' 
    });
    gsap.set(heroContent, { visibility: 'visible' });

    resetPreloadStates();
  };

  const getCurrentSection = () => sections[currentIndex];

  return {
    goToSection,
    next,
    prev,
    observer,
    cleanup,
    setInitialState,
    sections,
    getCurrentSection,
  };
};
