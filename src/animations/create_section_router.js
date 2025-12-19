export const createSectionRouter = ({
  gsap,
  Observer,
  elements,
  timelines,
  resetters,
  videoRouter,
}) => {
  const sections = ['hero', 'mint', 'earn', 'trade', 'built', 'community', 'footer'];
  let currentSection = 'hero';
  let isAnimating = false;
  let lastScrollTime = 0;
  const scrollDebounce = typeof window.config?.sectionScrollDelay === 'number' 
    ? window.config.sectionScrollDelay 
    : 650;

  const pendingCalls = new Set();
  let releaseCall = null;
  let activeEndTime = 0;

  // Speed control state (only enabled if window.config.impatientScrollGracePeriod is set)
  const NORMAL_SPEED = 1;
  const FAST_SPEED = 2;
  const SPEED_RESET_DELAY = 1500; // 1.5 seconds after stopping scroll
  const impatientScrollEnabled = typeof window.config?.impatientScrollGracePeriod === 'number';
  const SCROLL_GRACE_PERIOD = impatientScrollEnabled ? window.config.impatientScrollGracePeriod : 0;
  let speedResetTimeout = null;
  let currentSpeed = NORMAL_SPEED;
  let animationStartTime = 0; // When the current animation started

  const schedule = (delay, callback) => {
    if (delay <= 0) {
      callback();
      return null;
    }

    const delayedCall = gsap.delayedCall(delay, () => {
      pendingCalls.delete(delayedCall);
      callback();
    });

    pendingCalls.add(delayedCall);
    return delayedCall;
  };

  const clearPendingCalls = () => {
    pendingCalls.forEach((call) => call.kill());
    pendingCalls.clear();
  };

  const timelineDuration = (timeline) => timeline?.duration?.() ?? 0;

  const restartTimeline = (timeline) => {
    if (!timeline) {
      return 0;
    }

    timeline.restart();
    return timelineDuration(timeline);
  };

  const scheduleTimeline = (timeline, delay = 0) => {
    if (!timeline) {
      return 0;
    }

    schedule(delay, () => timeline.restart());
    return delay + timelineDuration(timeline);
  };

  /**
   * Sets the speed for both video and GSAP animations.
   */
  const setSpeed = (speed) => {
    if (currentSpeed === speed) {
      return;
    }

    currentSpeed = speed;

    // Speed up video playback
    if (typeof videoRouter.setPlaybackRate === 'function') {
      videoRouter.setPlaybackRate(speed);
    }

    // Speed up GSAP global timeline (affects all animations)
    gsap.globalTimeline.timeScale(speed);
  };

  /**
   * Resets speed to normal after a delay.
   */
  const scheduleSpeedReset = () => {
    if (speedResetTimeout) {
      clearTimeout(speedResetTimeout);
    }

    speedResetTimeout = setTimeout(() => {
      setSpeed(NORMAL_SPEED);
      speedResetTimeout = null;
    }, SPEED_RESET_DELAY);
  };

  /**
   * Called when user scrolls during animation (after grace period) - speeds things up.
   * Only active if window.config.impatientScrollGracePeriod is set.
   */
  const onImpatientScroll = () => {
    if (!impatientScrollEnabled) {
      return;
    }

    // Only speed up if we're past the grace period (not the initial swipe that started the animation)
    const timeSinceAnimationStart = Date.now() - animationStartTime;
    if (timeSinceAnimationStart < SCROLL_GRACE_PERIOD) {
      return;
    }

    setSpeed(FAST_SPEED);
    scheduleSpeedReset();
  };

  const releaseAnimation = () => {
    if (releaseCall) {
      pendingCalls.delete(releaseCall);
      releaseCall = null;
    }

    isAnimating = false;
    // Don't set lastScrollTime here - it would block immediate scrolling after animation ends

    // Reset speed when animation completes
    setSpeed(NORMAL_SPEED);
    if (speedResetTimeout) {
      clearTimeout(speedResetTimeout);
      speedResetTimeout = null;
    }
  };

  const beginAnimationWindow = (duration) => {
    releaseAnimation();
    isAnimating = true;
    animationStartTime = Date.now(); // Record when this animation started
    activeEndTime = Date.now() + duration * 1000;
    releaseCall = schedule(duration, releaseAnimation);
  };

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

  const getClipDuration = (name) => (typeof durationFor === 'function' ? durationFor(name) : 0);

  const schedulePlayOnce = (name, nextName, delay = 0) => {
    const total = delay + getClipDuration(name);
    schedule(delay, () => playOnce(name, nextName));
    return total;
  };

  const goToSection = (sectionName, { force = false } = {}) => {
    if (!force && sectionName === currentSection) {
      return;
    }

    if (!force && isAnimating) {
      // User is scrolling during animation - check if we should speed up
      onImpatientScroll();
      return;
    }

    const now = Date.now();
    if (!force && now - lastScrollTime < scrollDebounce) {
      return;
    }

    clearPendingCalls();

    const previousSection = currentSection;
    lastScrollTime = now;
    isAnimating = true;
    currentSection = sectionName;

    let lockDuration = 0.3;

    if (sectionName === 'hero') {
      if (previousSection === 'mint') {
        lockDuration = Math.max(lockDuration, restartTimeline(mintOutTl));
        lockDuration = Math.max(lockDuration, restartTimeline(mintNavOutTl));
        resetHeroStates();
        lockDuration = Math.max(lockDuration, restartTimeline(heroVideoXPercentInTl));
        lockDuration = Math.max(lockDuration, scheduleTimeline(heroInTl, 1));
        lockDuration = Math.max(lockDuration, playOnce('mintToHero', 'heroLoop') ?? getClipDuration('mintToHero'));
      } else {
        resetPreloadStates();
        lockDuration = Math.max(lockDuration, restartTimeline(preloadTl));
        lockDuration = Math.max(lockDuration, playLoop('heroLoop'));
      }
    } else if (sectionName === 'mint') {
      if (previousSection === 'hero') {
        lockDuration = Math.max(lockDuration, restartTimeline(heroOutTl));
        resetMintStates();
        lockDuration = Math.max(lockDuration, restartTimeline(mintNavInTl));
        lockDuration = Math.max(lockDuration, restartTimeline(mintAnimTl));
        lockDuration = Math.max(lockDuration, scheduleTimeline(mintInTl, 1.5));
        lockDuration = Math.max(lockDuration, playOnce('heroToMint', 'mintLoop') ?? getClipDuration('heroToMint'));
      } else if (previousSection === 'earn') {
        lockDuration = Math.max(lockDuration, restartTimeline(earnOutTl));
        resetMintStates();
        lockDuration = Math.max(lockDuration, playOnce('earnToMint', 'mintLoop') ?? getClipDuration('earnToMint'));
        lockDuration = Math.max(lockDuration, scheduleTimeline(mintInTl, 1.5));
      } else {
        lockDuration = Math.max(lockDuration, playLoop('mintLoop'));
      }
    } else if (sectionName === 'earn') {
      if (previousSection === 'mint') {
        lockDuration = Math.max(lockDuration, restartTimeline(mintOutTl));
        resetEarnStates();
        lockDuration = Math.max(lockDuration, scheduleTimeline(earnInTl, 1));
        lockDuration = Math.max(lockDuration, playOnce('mintToEarn', 'earnLoop') ?? getClipDuration('mintToEarn'));
      } else if (previousSection === 'trade') {
        lockDuration = Math.max(lockDuration, restartTimeline(tradeOutTl));
        resetEarnStates();
        lockDuration = Math.max(lockDuration, scheduleTimeline(earnInTl, 1));
        lockDuration = Math.max(lockDuration, playOnce('tradeToEarn', 'earnLoop') ?? getClipDuration('tradeToEarn'));
      } else {
        lockDuration = Math.max(lockDuration, playLoop('earnLoop'));
      }
    } else if (sectionName === 'trade') {
      if (previousSection === 'earn') {
        lockDuration = Math.max(lockDuration, restartTimeline(earnOutTl));
        resetTradeStates();
        lockDuration = Math.max(lockDuration, scheduleTimeline(tradeInTl, 1));
        lockDuration = Math.max(lockDuration, playOnce('earnToTrade', 'tradeLoop') ?? getClipDuration('earnToTrade'));
      } else if (previousSection === 'built') {
        lockDuration = Math.max(lockDuration, restartTimeline(builtOutTl));
        lockDuration = Math.max(lockDuration, scheduleTimeline(builtBgOutTl, 0.25));
        lockDuration = Math.max(lockDuration, restartTimeline(builtNavOutTl));
        resetTradeStates();
        lockDuration = Math.max(lockDuration, scheduleTimeline(heroBgInTl, 0.5));
        lockDuration = Math.max(lockDuration, scheduleTimeline(tradeInTl, 2));
        lockDuration = Math.max(lockDuration, schedulePlayOnce('builtToTrade', 'tradeLoop', 1));
      } else {
        lockDuration = Math.max(lockDuration, playLoop('tradeLoop'));
      }
    } else if (sectionName === 'built') {
      if (previousSection === 'trade') {
        lockDuration = Math.max(lockDuration, restartTimeline(tradeOutTl));
        lockDuration = Math.max(lockDuration, scheduleTimeline(heroBgOutTl, 1));
        resetBuiltStates();
        lockDuration = Math.max(lockDuration, scheduleTimeline(builtNavInTl, 1));
        lockDuration = Math.max(lockDuration, scheduleTimeline(builtBgInTl, 1.25));
        lockDuration = Math.max(lockDuration, scheduleTimeline(builtInTl, 1.5));
        lockDuration = Math.max(lockDuration, playOnce('tradeToBuilt') ?? getClipDuration('tradeToBuilt'));
        const tradeToBuiltDuration = getClipDuration('tradeToBuilt');
        if (tradeToBuiltDuration > 0) {
          schedule(tradeToBuiltDuration, () => hideCurrent?.());
        } else {
          hideCurrent?.();
        }
      } else if (previousSection === 'community') {
        lockDuration = Math.max(lockDuration, restartTimeline(communityOutTl));
        lockDuration = Math.max(lockDuration, scheduleTimeline(communityBgOutTl, 0.3));
        resetBuiltStates();
        lockDuration = Math.max(lockDuration, scheduleTimeline(builtBgInTl, 1.2));
        lockDuration = Math.max(lockDuration, scheduleTimeline(builtInTl, 1.6));
        hideCurrent?.();
      }
    } else if (sectionName === 'community') {
      if (previousSection === 'built') {
        lockDuration = Math.max(lockDuration, restartTimeline(builtOutTl));
        lockDuration = Math.max(lockDuration, scheduleTimeline(builtBgOutTl, 0.25));
        resetCommunityStates();
        lockDuration = Math.max(lockDuration, scheduleTimeline(communityBgInTl, 0.75));
        lockDuration = Math.max(lockDuration, scheduleTimeline(communityInTl, 1.25));
        hideCurrent?.();
      } else if (previousSection === 'footer') {
        lockDuration = Math.max(lockDuration, restartTimeline(footerOutTl));
      }
    } else if (sectionName === 'footer') {
      if (previousSection === 'community') {
        lockDuration = Math.max(lockDuration, restartTimeline(footerInTl));
        if (typeof hideCurrent === 'function') {
          hideCurrent();
        }
      }
    }

    const scrollDuration = 0.6;
    lockDuration = Math.max(lockDuration, scrollDuration);

    gsap.to(window, {
      duration: scrollDuration,
      ease: 'ease',
      scrollTo: `#${sectionName}`,
    });

    beginAnimationWindow(lockDuration + 0.1);
  };

  const observer = Observer.create({
    target: window,
    type: 'wheel,touch',
    onUp: () => {
      const index = sections.indexOf(currentSection);
      if (index > 0) {
        goToSection(sections[index - 1]);
      }
    },
    onDown: () => {
      const index = sections.indexOf(currentSection);
      if (index < sections.length - 1) {
        goToSection(sections[index + 1]);
      }
    },
    tolerance: 50,
    preventDefault: true,
  });

  const cleanup = () => {
    clearPendingCalls();
    observer.kill();
    if (speedResetTimeout) {
      clearTimeout(speedResetTimeout);
    }
    setSpeed(NORMAL_SPEED);
  };

  const setInitialState = () => {
    currentSection = 'hero';
    isAnimating = false;

    gsap.set([mintContent, earnContent, tradeContent, builtContent, communityContent], { visibility: 'hidden' });
    gsap.set(heroContent, { visibility: 'visible' });

    resetPreloadStates();
  };

  return {
    goToSection,
    observer,
    cleanup,
    setInitialState,
    sections,
  };
};
