export const createHeroTimelines = ({ gsap, elements, splits }) => {
  const {
    heroBg,
    heroBgStrokes,
    navLogo,
    exploreButton,
    heroButtonItems,
    heroContent,
    animContainer,
  } = elements;

  const heroChars = splits.heroTitle?.chars ?? [];

  // Create preload timeline
  const preloadTl = gsap.timeline({ paused: true });

  preloadTl
    .to(heroBg, {
      duration: 1.2,
      autoAlpha: 1,
      x: 0,
      ease: 'ease-2',
    }, 0)
    .to(heroBgStrokes, {
      duration: 1.2,
      marginBottom: '-7.5rem',
      ease: 'ease-2',
    }, 0)
    .to(navLogo, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.4)
    .to(exploreButton, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.5)
    .from(heroChars, {
      duration: 0.6,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      stagger: 0.01,
      ease: 'ease',
    }, 0.65)
    .to(heroButtonItems, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.1,
      ease: 'ease',
    }, 0.75);

  // Create hero in timeline
  const heroInTl = gsap.timeline({ paused: true });

  heroInTl
    .to(heroContent, {
      visibility: 'visible',
    }, 0)
    .to(navLogo, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.35)
    .to(exploreButton, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.45)
    .fromTo(heroChars, {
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
    }, 0.65)
    .to(heroButtonItems, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.1,
      ease: 'ease',
    }, 0.75);

  const heroVideoXPercentInTl = gsap.timeline({ paused: true });

  heroVideoXPercentInTl
    .to(animContainer, {
      duration: 1.67,
      xPercent: 0,
      delay: 0,
      ease: 'ease-in-2',
    }, 0);

  // Create hero out timeline
  const heroOutTl = gsap.timeline({ paused: true });

  heroOutTl
    .to(heroChars, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0)
    .to(heroButtonItems, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0)
    .to(navLogo, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: -50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1)
    .to(exploreButton, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.15)
    .to(heroContent, {
      visibility: 'hidden',
    }, 0.6);

  const heroBgOutTl = gsap.timeline({ paused: true });

  heroBgOutTl
    .to(heroBg, {
      duration: 1.2,
      autoAlpha: 0,
      x: '15rem',
    }, 0)
    .to(heroBgStrokes, {
      duration: 1.2,
      marginBottom: '-9.5rem',
      ease: 'ease-2',
    }, 0);

  const heroBgInTl = gsap.timeline({ paused: true });

  heroBgInTl
    .to(heroBg, {
      duration: 1.2,
      autoAlpha: 1,
      x: '0rem',
    }, 0)
    .to(heroBgStrokes, {
      duration: 1.2,
      marginBottom: '-7.5rem',
      ease: 'ease-2',
    }, 0);

  return {
    preloadTl,
    heroInTl,
    heroOutTl,
    heroVideoXPercentInTl,
    heroBgInTl,
    heroBgOutTl,
  };
};

