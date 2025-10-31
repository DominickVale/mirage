export const createResetters = ({ gsap, elements, splits }) => {
  const {
    navLogo,
    exploreButton,
    heroButtonItems,
    menu,
    exploreButtonLabel,
    heroBg,
    heroBgStrokes,
    heroContent,
    mintContent,
    mintHd,
    mintVd,
    earnContent,
    earnHd,
    earnVd,
    tradeContent,
    tradeHd,
    tradeVd,
    builtContent,
    built1Hd,
    built2Hd,
    built3Hd,
    builtVd,
    builtButtonItems,
    builtBg,
    builtBgStrokes,
    communityContent,
    communityHd,
    communityVd,
    communityButtonItems,
    communityPartnerLogos,
    communityInvestorLogos,
    communityBg,
    communityBgStrokeWrapper,
    communityBgStrokes,
    footerLogo,
    footerCopy,
    footerLinks,
    footerContent,
  } = elements;

  const {
    heroTitle,
    mintTitle,
    earnTitle,
    tradeTitle,
    mintCopyLeft,
    mintCopyRight,
    earnCopyLeft,
    earnCopyRight,
    tradeCopyLeft,
    tradeCopyRight,
    builtTitle,
    built1Title,
    built2Title,
    built3Title,
    built1Copy,
    built2Copy,
    built3Copy,
    communityTitle,
    communityCopy,
    partnerLabel,
    investorLabel,
  } = splits;

  const resetPreloadStates = () => {
    gsap.set(navLogo, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(exploreButton, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(heroButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(heroTitle?.chars ?? heroTitle, { autoAlpha: 1, y: 0, filter: 'blur(0px)' });
    gsap.set(menu, { autoAlpha: 0, xPercent: 50, filter: 'blur(20px)' });
    gsap.set(exploreButtonLabel, { scrambleText: 'explore mirage' });
    gsap.set(heroBg, { autoAlpha: 0, x: '15rem' });
    gsap.set(heroBgStrokes, { marginBottom: '-9.5rem' });
  };

  const resetHeroStates = () => {
    gsap.set(heroContent, { visibility: 'hidden' });
    gsap.set(navLogo, { autoAlpha: 0, xPercent: -50, filter: 'blur(20px)' });
    gsap.set(heroButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(exploreButton, { autoAlpha: 0, xPercent: 50, filter: 'blur(20px)' });
  };

  const resetMintStates = () => {
    gsap.set(mintContent, { visibility: 'hidden' });
    gsap.set(mintHd, { autoAlpha: 0, xPercent: 100 });
    gsap.set(mintVd, { autoAlpha: 0, yPercent: 100 });
    gsap.set(mintCopyLeft?.words ?? mintCopyLeft, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(mintCopyRight?.words ?? mintCopyRight, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(mintTitle?.chars ?? mintTitle, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
  };

  const resetEarnStates = () => {
    gsap.set(earnContent, { visibility: 'hidden' });
    gsap.set(earnHd, { autoAlpha: 0, xPercent: 100 });
    gsap.set(earnVd, { autoAlpha: 0, yPercent: 100 });
    gsap.set(earnCopyLeft?.words ?? earnCopyLeft, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(earnCopyRight?.words ?? earnCopyRight, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(earnTitle?.chars ?? earnTitle, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
  };

  const resetTradeStates = () => {
    gsap.set(tradeContent, { visibility: 'hidden' });
    gsap.set(tradeHd, { autoAlpha: 0, xPercent: 100 });
    gsap.set(tradeVd, { autoAlpha: 0, yPercent: 100 });
    gsap.set(tradeCopyLeft?.words ?? tradeCopyLeft, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(tradeCopyRight?.words ?? tradeCopyRight, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(tradeTitle?.chars ?? tradeTitle, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
  };

  const resetBuiltStates = () => {
    gsap.set(builtContent, { visibility: 'hidden' });
    gsap.set(built1Hd, { autoAlpha: 0, xPercent: 100 });
    gsap.set(built2Hd, { autoAlpha: 0, xPercent: 100 });
    gsap.set(built3Hd, { autoAlpha: 0, xPercent: 100 });
    gsap.set(builtVd, { autoAlpha: 0, yPercent: 100 });
    gsap.set(builtButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(builtBg, { autoAlpha: 0 });
    gsap.set(builtBgStrokes, { marginBottom: '-8.5rem', marginLeft: '-40rem' });
    gsap.set(builtTitle?.chars ?? builtTitle, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(built1Title?.chars ?? built1Title, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(built2Title?.chars ?? built2Title, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(built3Title?.chars ?? built3Title, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(built1Copy?.words ?? built1Copy, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(built2Copy?.words ?? built2Copy, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(built3Copy?.words ?? built3Copy, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
  };

  const resetCommunityStates = () => {
    gsap.set(communityContent, { visibility: 'hidden' });
    gsap.set(communityContent, { height: '100vh', bottom: '0%' });
    gsap.set(communityHd, { autoAlpha: 0, xPercent: 100 });
    gsap.set(communityVd, { autoAlpha: 0, yPercent: 100 });
    gsap.set(communityButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(communityPartnerLogos, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(communityInvestorLogos, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(communityBg, { autoAlpha: 0 });
    gsap.set(communityBgStrokeWrapper, { right: '-25%' });
    gsap.set(communityBgStrokes, { marginRight: '-44.5rem' });
    gsap.set(communityTitle?.chars ?? communityTitle, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(communityCopy?.words ?? communityCopy, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(partnerLabel?.chars ?? partnerLabel, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
    gsap.set(investorLabel?.chars ?? investorLabel, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
  };

  const resetFooterStates = () => {
    gsap.set(footerLogo, { autoAlpha: 0, y: 20, filter: 'blur(20px)' });
    gsap.set(footerCopy, { autoAlpha: 0, y: 20, filter: 'blur(20px)' });
    gsap.set(footerLinks, { autoAlpha: 0, y: 20, filter: 'blur(20px)' });
    gsap.set(footerContent, { yPercent: 100, y: 1 });
  };

  return {
    resetPreloadStates,
    resetHeroStates,
    resetMintStates,
    resetEarnStates,
    resetTradeStates,
    resetBuiltStates,
    resetCommunityStates,
    resetFooterStates,
  };
};

