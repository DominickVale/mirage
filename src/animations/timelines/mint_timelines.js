export const createMintTimelines = ({ gsap, elements, splits }) => {
  const {
    mintContent,
    mintVd,
    mintHd,
    animContainer,
    menu,
  } = elements;

  const mintTitleChars = splits.mintTitle?.chars ?? [];
  const mintCopyLeftWords = splits.mintCopyLeft?.words ?? [];
  const mintCopyRightWords = splits.mintCopyRight?.words ?? [];

  const mintInTl = gsap.timeline({ paused: true });

  mintInTl
    .to(mintContent, {
      visibility: 'visible',
    }, 0)
    .fromTo(mintCopyLeftWords, {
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
    .to(mintVd, {
      duration: 0.6,
      autoAlpha: 1,
      yPercent: 0,
      ease: 'ease',
    }, 0.3)
    .to(mintHd, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      ease: 'ease',
    }, 0.35)
    .fromTo(mintTitleChars, {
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
    .fromTo(mintCopyRightWords, {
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

  const mintAnimTl = gsap.timeline({ paused: true });

  mintAnimTl
    .to(animContainer, {
      duration: 1.67,
      xPercent: -50,
      delay: 0.04,
      ease: 'ease-3',
    }, 0.2);

  const mintNavInTl = gsap.timeline({ paused: true });

  mintNavInTl
    .to(menu, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.25);

  const mintOutTl = gsap.timeline({ paused: true });

  mintOutTl
    .to(mintTitleChars, {
      duration: 0.6,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0)
    .to(mintCopyLeftWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.05)
    .to(mintCopyRightWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1)
    .to(mintHd, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 100,
      ease: 'ease-in',
    }, 0.15)
    .to(mintVd, {
      duration: 0.4,
      autoAlpha: 0,
      yPercent: 100,
      ease: 'ease',
    }, 0.2)
    .to(mintContent, {
      visibility: 'hidden',
    }, 0.6);

  const mintNavOutTl = gsap.timeline({ paused: true });

  mintNavOutTl
    .to(menu, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1);

  return {
    mintInTl,
    mintAnimTl,
    mintNavInTl,
    mintOutTl,
    mintNavOutTl,
  };
};

