export const createFooterTimelines = ({ gsap, elements }) => {
  const {
    footerContent,
    communityContent,
    footerLogo,
    footerCopy,
    footerLinks,
  } = elements;

  const footerInTl = gsap.timeline({ paused: true });

  footerInTl
    .to(footerContent, {
      duration: 0.6,
      yPercent: 0,
      y: 0,
      ease: 'ease',
    }, 0)
    .to(communityContent, {
      duration: 0.6,
      height: `calc(100vh - ${footerContent.offsetHeight}px)`,
      bottom: `${footerContent.offsetHeight}px`,
      ease: 'ease',
    }, 0)
    .to(footerLogo, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.1)
    .to(footerCopy, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      ease: 'ease',
    }, 0.15)
    .to(footerLinks, {
      duration: 0.6,
      autoAlpha: 1,
      y: 0,
      filter: 'blur(0px)',
      stagger: 0.1,
      ease: 'ease',
    }, 0.2);

  const footerOutTl = gsap.timeline({ paused: true });

  footerOutTl
    .to(footerLinks, {
      duration: 0.6,
      autoAlpha: 0,
      y: 20,
      filter: 'blur(20px)',
      ease: 'ease',
    }, 0)
    .to(footerCopy, {
      duration: 0.6,
      autoAlpha: 0,
      y: 20,
      filter: 'blur(20px)',
      ease: 'ease',
    }, 0)
    .to(footerLogo, {
      duration: 0.6,
      autoAlpha: 0,
      y: 20,
      filter: 'blur(20px)',
      ease: 'ease',
    }, 0)
    .to(footerContent, {
      duration: 0.6,
      yPercent: 100,
      y: 1,
      ease: 'ease',
    }, 0)
    .to(communityContent, {
      duration: 0.6,
      height: '100vh',
      bottom: '0%',
      ease: 'ease',
    }, 0);

  return {
    footerInTl,
    footerOutTl,
  };
};

