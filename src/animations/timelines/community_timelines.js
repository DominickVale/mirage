export const createCommunityTimelines = ({ gsap, elements, splits }) => {
  const {
    communityContent,
    communityButtonItems,
    communityHd,
    communityVd,
    communityInvestorLogos,
    communityPartnerLogos,
    communityBg,
    communityBgStrokeWrapper,
    communityBgStrokes,
    menuLabel,
  } = elements;

  const communityTitleChars = splits.communityTitle?.chars ?? [];
  const communityCopyWords = splits.communityCopy?.words ?? [];
  const investorLabelChars = splits.investorLabel?.chars ?? [];
  const partnerLabelChars = splits.partnerLabel?.chars ?? [];

  const communityInTl = gsap.timeline({ paused: true });

  communityInTl
    .to(communityContent, {
      visibility: 'visible',
    }, 0)
    .to(menuLabel, {
      duration: 0.6,
      scrambleText: 'community',
      ease: 'ease',
    }, 0.25)
    .fromTo(communityTitleChars, {
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
    }, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.01,
      ease: 'ease',
    }, 0.2)
    .to(communityButtonItems, {
      duration: 0.4,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.1,
      ease: 'ease',
    }, 0.3)
    .to(communityHd, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      ease: 'ease',
    }, 0.4)
    .to(communityVd, {
      duration: 0.6,
      autoAlpha: 1,
      yPercent: 0,
      ease: 'ease',
    }, 0.5)
    .to(communityInvestorLogos, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.05,
      ease: 'ease',
    }, 0.7)
    .fromTo(investorLabelChars, {
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
    }, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.01,
      ease: 'ease',
    }, 0.8)
    .to(communityPartnerLogos, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.05,
      ease: 'ease',
    }, 0.9)
    .fromTo(partnerLabelChars, {
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
    }, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.01,
      ease: 'ease',
    }, 1)
    .fromTo(communityCopyWords, {
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
    }, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.0075,
      ease: 'ease',
    }, 0.8);

  const communityOutTl = gsap.timeline({ paused: true });

  communityOutTl
    .to(communityPartnerLogos, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      ease: 'ease-in',
    }, 0.1)
    .to(partnerLabelChars, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1)
    .to(communityInvestorLogos, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      ease: 'ease-in',
    }, 0.2)
    .to(investorLabelChars, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.2)
    .to(communityCopyWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.15)
    .to(communityTitleChars, {
      duration: 0.6,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.15)
    .to(communityButtonItems, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.2)
    .to(communityVd, {
      duration: 0.4,
      autoAlpha: 0,
      yPercent: 100,
      ease: 'ease-in',
    }, 0.2)
    .to(communityHd, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 100,
      ease: 'ease-in',
    }, 0.25)
    .to(communityContent, {
      visibility: 'hidden',
    }, 0.75);

  const communityBgInTl = gsap.timeline({ paused: true });

  communityBgInTl
    .to(communityBg, {
      duration: 1.2,
      autoAlpha: 1,
      ease: 'ease-2',
    }, 0)
    .to(communityBgStrokeWrapper, {
      duration: 1.2,
      right: '0%',
      ease: 'ease-2',
    }, 0)
    .to(communityBgStrokes, {
      duration: 1.2,
      marginRight: '-40.425rem',
      ease: 'ease-2',
    }, 0);

  const communityBgOutTl = gsap.timeline({ paused: true });

  communityBgOutTl
    .to(communityBg, {
      duration: 1.2,
      autoAlpha: 0,
      ease: 'ease-2',
    }, 0)
    .to(communityBgStrokeWrapper, {
      duration: 1.2,
      right: '-25%',
      ease: 'ease-2',
    }, 0)
    .to(communityBgStrokes, {
      duration: 1.2,
      marginRight: '-44.5rem',
      ease: 'ease-2',
    }, 0);

  return {
    communityInTl,
    communityOutTl,
    communityBgInTl,
    communityBgOutTl,
  };
};

