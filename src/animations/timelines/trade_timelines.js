export const createTradeTimelines = ({ gsap, elements, splits }) => {
  const {
    tradeContent,
    tradeVd,
    tradeHd,
  } = elements;

  const tradeTitleChars = splits.tradeTitle?.chars ?? [];
  const tradeCopyLeftWords = splits.tradeCopyLeft?.words ?? [];
  const tradeCopyRightWords = splits.tradeCopyRight?.words ?? [];

  const tradeInTl = gsap.timeline({ paused: true });

  tradeInTl
    .to(tradeContent, {
      visibility: 'visible',
    }, 0)
    .fromTo(tradeCopyLeftWords, {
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
    .to(tradeVd, {
      duration: 0.6,
      autoAlpha: 1,
      yPercent: 0,
      ease: 'ease',
    }, 0.3)
    .to(tradeHd, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      ease: 'ease',
    }, 0.35)
    .fromTo(tradeTitleChars, {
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
    }, 0.55)
    .fromTo(tradeCopyRightWords, {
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
    }, 0.6);

  const tradeOutTl = gsap.timeline({ paused: true });

  tradeOutTl
    .to(tradeTitleChars, {
      duration: 0.6,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0)
    .to(tradeCopyLeftWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.05)
    .to(tradeCopyRightWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1)
    .to(tradeHd, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 100,
      ease: 'ease-in',
    }, 0.15)
    .to(tradeVd, {
      duration: 0.4,
      autoAlpha: 0,
      yPercent: 100,
      ease: 'ease',
    }, 0.2)
    .to(tradeContent, {
      visibility: 'hidden',
    }, 0.6);

  return {
    tradeInTl,
    tradeOutTl,
  };
};

