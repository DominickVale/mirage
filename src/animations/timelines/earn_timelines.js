export const createEarnTimelines = ({ gsap, elements, splits }) => {
  const {
    earnContent,
    earnVd,
    earnHd,
  } = elements;

  const earnTitleChars = splits.earnTitle?.chars ?? [];
  const earnCopyLeftWords = splits.earnCopyLeft?.words ?? [];
  const earnCopyRightWords = splits.earnCopyRight?.words ?? [];

  const earnInTl = gsap.timeline({ paused: true });

  earnInTl
    .to(earnContent, {
      visibility: 'visible',
    }, 0)
    .fromTo(earnCopyLeftWords, {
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
    .to(earnVd, {
      duration: 0.6,
      autoAlpha: 1,
      yPercent: 0,
      ease: 'ease',
    }, 0.3)
    .to(earnHd, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      ease: 'ease',
    }, 0.35)
    .fromTo(earnTitleChars, {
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
    .fromTo(earnCopyRightWords, {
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

  const earnOutTl = gsap.timeline({ paused: true });

  earnOutTl
    .to(earnTitleChars, {
      duration: 0.6,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0)
    .to(earnCopyLeftWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.05)
    .to(earnCopyRightWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1)
    .to(earnHd, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 100,
      ease: 'ease-in',
    }, 0.15)
    .to(earnVd, {
      duration: 0.4,
      autoAlpha: 0,
      yPercent: 100,
      ease: 'ease',
    }, 0.2)
    .to(earnContent, {
      visibility: 'hidden',
    }, 0.6);

  return {
    earnInTl,
    earnOutTl,
  };
};

