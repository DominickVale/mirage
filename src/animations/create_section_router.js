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
  const scrollDebounce = 1000;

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

  const { playOnce, playLoop } = videoRouter;

  const goToSection = (sectionName) => {
    const now = Date.now();

    if (now - lastScrollTime < scrollDebounce) {
      return;
    }

    if (isAnimating || currentSection === sectionName) {
      return;
    }

    const previousSection = currentSection;
    lastScrollTime = now;
    isAnimating = true;
    currentSection = sectionName;

    if (sectionName === 'hero') {
      if (previousSection === 'mint') {
        mintOutTl.restart();
        mintNavOutTl.restart();
        resetHeroStates();
        heroVideoXPercentInTl.restart();
        gsap.delayedCall(1, () => heroInTl.restart());
        playOnce('mintToHero', 'heroLoop');
      } else {
        resetPreloadStates();
        preloadTl.restart();
        playLoop('heroLoop');
      }
    } else if (sectionName === 'mint') {
      if (previousSection === 'hero') {
        heroOutTl.restart();
        resetMintStates();
        mintNavInTl.restart();
        mintAnimTl.restart();
        gsap.delayedCall(1.5, () => mintInTl.restart());
        playOnce('heroToMint', 'mintLoop');
      } else if (previousSection === 'earn') {
        earnOutTl.restart();
        resetMintStates();
        playOnce('earnToMint', 'mintLoop');
        gsap.delayedCall(1.5, () => mintInTl.restart());
      } else {
        playLoop('mintLoop');
      }
    } else if (sectionName === 'earn') {
      if (previousSection === 'mint') {
        mintOutTl.restart();
        resetEarnStates();
        gsap.delayedCall(1, () => earnInTl.restart());
        playOnce('mintToEarn', 'earnLoop');
      } else if (previousSection === 'trade') {
        tradeOutTl.restart();
        resetEarnStates();
        gsap.delayedCall(1, () => earnInTl.restart());
        playOnce('tradeToEarn', 'earnLoop');
      } else {
        playLoop('earnLoop');
      }
    } else if (sectionName === 'trade') {
      if (previousSection === 'earn') {
        earnOutTl.restart();
        resetTradeStates();
        gsap.delayedCall(1, () => tradeInTl.restart());
        playOnce('earnToTrade', 'tradeLoop');
      } else if (previousSection === 'built') {
        builtOutTl.restart();
        gsap.delayedCall(0.25, () => builtBgOutTl.restart());
        builtNavOutTl.restart();
        resetTradeStates();
        gsap.delayedCall(0.5, () => heroBgInTl.restart());
        gsap.delayedCall(2, () => tradeInTl.restart());
        gsap.delayedCall(1, () => playOnce('builtToTrade', 'tradeLoop'));
      } else {
        playLoop('tradeLoop');
      }
    } else if (sectionName === 'built') {
      if (previousSection === 'trade') {
        tradeOutTl.restart();
        gsap.delayedCall(1, () => heroBgOutTl.restart());
        resetBuiltStates();
        gsap.delayedCall(1, () => builtNavInTl.restart());
        gsap.delayedCall(1.25, () => builtBgInTl.restart());
        gsap.delayedCall(1.5, () => builtInTl.restart());
        playOnce('tradeToBuilt');
      } else if (previousSection === 'community') {
        communityOutTl.restart();
        gsap.delayedCall(0.3, () => communityBgOutTl.restart());
        resetBuiltStates();
        gsap.delayedCall(1.6, () => builtInTl.restart());
        gsap.delayedCall(1.2, () => builtBgInTl.restart());
      }
    } else if (sectionName === 'community') {
      if (previousSection === 'built') {
        builtOutTl.restart();
        gsap.delayedCall(0.25, () => builtBgOutTl.restart());
        resetCommunityStates();
        gsap.delayedCall(0.75, () => communityBgInTl.restart());
        gsap.delayedCall(1.25, () => communityInTl.restart());
      } else if (previousSection === 'footer') {
        footerOutTl.restart();
      }
    } else if (sectionName === 'footer') {
      if (previousSection === 'community') {
        footerInTl.restart();
      }
    }

    gsap.to(window, {
      duration: 0.6,
      ease: 'ease',
      scrollTo: `#${sectionName}`,
      onComplete: () => {
        isAnimating = false;
      },
    });
  };

  const observer = Observer.create({
    target: window,
    type: 'wheel,touch,scroll,pointer',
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
    observer.kill();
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

