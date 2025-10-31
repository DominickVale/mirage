export const createBuiltTimelines = ({ gsap, elements, splits }) => {
  const {
    builtContent,
    builtButtonItems,
    builtVd,
    built3Hd,
    built2Hd,
    built1Hd,
    builtBg,
    builtBgStrokes,
    navLogo,
    menuLabel,
  } = elements;

  const builtTitleChars = splits.builtTitle?.chars ?? [];
  const built1TitleChars = splits.built1Title?.chars ?? [];
  const built2TitleChars = splits.built2Title?.chars ?? [];
  const built3TitleChars = splits.built3Title?.chars ?? [];
  const built1CopyWords = splits.built1Copy?.words ?? [];
  const built2CopyWords = splits.built2Copy?.words ?? [];
  const built3CopyWords = splits.built3Copy?.words ?? [];

  const builtInTl = gsap.timeline({ paused: true });

  builtInTl
    .to(builtContent, {
      visibility: 'visible',
    }, 0)
    .to(menuLabel, {
      duration: 0.6,
      scrambleText: 'API/BUILT',
      ease: 'ease',
    }, 0.25)
    .fromTo(builtTitleChars, {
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
    .to(builtButtonItems, {
      duration: 0.4,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.1,
      ease: 'ease',
    }, 0.3)
    .to(builtVd, {
      duration: 0.4,
      autoAlpha: 1,
      yPercent: 0,
      ease: 'ease',
    }, 0.55)
    .to(built3Hd, {
      duration: 0.4,
      autoAlpha: 1,
      xPercent: 0,
      ease: 'ease',
    }, 0.65)
    .to(built2Hd, {
      duration: 0.4,
      autoAlpha: 1,
      xPercent: 0,
      ease: 'ease',
    }, 0.75)
    .to(built1Hd, {
      duration: 0.4,
      autoAlpha: 1,
      xPercent: 0,
      ease: 'ease',
    }, 0.85)
    .fromTo(built3TitleChars, {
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
    }, 0.5)
    .fromTo(built2TitleChars, {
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
    }, 0.6)
    .fromTo(built1TitleChars, {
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
    }, 0.7)
    .fromTo(built3CopyWords, {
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
    .fromTo(built2CopyWords, {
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
    }, 0.75)
    .fromTo(built1CopyWords, {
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
    }, 0.85);

  const builtOutTl = gsap.timeline({ paused: true });

  builtOutTl
    .to(builtTitleChars, {
      duration: 0.6,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0)
    .to(builtButtonItems, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.05)
    .to(builtVd, {
      duration: 0.4,
      autoAlpha: 0,
      yPercent: 100,
      ease: 'ease-in',
    }, 0.15)
    .to(built1Hd, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 100,
      ease: 'ease-in',
    }, 0.15)
    .to(built2Hd, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 100,
      ease: 'ease-in',
    }, 0.2)
    .to(built3Hd, {
      duration: 0.4,
      autoAlpha: 0,
      xPercent: 100,
      ease: 'ease-in',
    }, 0.3)
    .to(built1TitleChars, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.05)
    .to(built2TitleChars, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1)
    .to(built3TitleChars, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.15)
    .to(built1CopyWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.05)
    .to(built2CopyWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1)
    .to(built3CopyWords, {
      duration: 0.4,
      autoAlpha: 0,
      y: 50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.15)
    .to(builtContent, {
      visibility: 'hidden',
    }, 0.7);

  const builtBgInTl = gsap.timeline({ paused: true });

  builtBgInTl
    .to(builtBg, {
      duration: 1.2,
      autoAlpha: 1,
      ease: 'ease-2',
    }, 0)
    .to(builtBgStrokes, {
      duration: 1.2,
      marginBottom: '-6.625rem',
      marginLeft: '-35.5rem',
      ease: 'ease-2',
    }, 0);

  const builtBgOutTl = gsap.timeline({ paused: true });

  builtBgOutTl
    .to(builtBg, {
      duration: 1.2,
      autoAlpha: 0,
      ease: 'ease-2',
    }, 0)
    .to(builtBgStrokes, {
      duration: 1.2,
      marginBottom: '-8.5rem',
      marginLeft: '-40rem',
      ease: 'ease-2',
    }, 0);

  const builtNavInTl = gsap.timeline({ paused: true });

  builtNavInTl
    .to(navLogo, {
      duration: 0.6,
      autoAlpha: 1,
      xPercent: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.45);

  const builtNavOutTl = gsap.timeline({ paused: true });

  builtNavOutTl
    .to(navLogo, {
      duration: 0.6,
      autoAlpha: 0,
      xPercent: -50,
      filter: 'blur(20px)',
      ease: 'ease-in',
    }, 0.1);

  return {
    builtInTl,
    builtOutTl,
    builtBgInTl,
    builtBgOutTl,
    builtNavInTl,
    builtNavOutTl,
  };
};

