const getShift = (container, textEl, direction = 'left') => {
  const styles = getComputedStyle(container);
  const padLeft = parseFloat(styles.paddingLeft) || 0;
  const padRight = parseFloat(styles.paddingRight) || 0;
  const width = container.clientWidth;
  const textWidth = textEl.offsetWidth;

  return direction === 'left'
    ? padLeft - (width - padRight - textWidth)
    : (width - padRight - textWidth) - padLeft;
};

const createHoverTimeline = (gsap, element) => {
  const text = element.querySelector('.button-text')
    || element.querySelector('#explore-button-label')
    || element.querySelector('#menu-button-label');

  const leftDot = element.querySelector('.dot.is-left');
  const rightDot = element.querySelector('.dot.is-right');
  const icon = element.querySelector('.menu-icon');

  const hoverTl = gsap.timeline({ paused: true });

  if (text) {
    const shiftX = getShift(element, text, 'left');
    hoverTl.to(text, {
      x: shiftX,
      duration: 0.4,
      overwrite: 'auto',
      ease: 'ease',
    }, 0);
  }

  if (leftDot) {
    hoverTl.to(leftDot, { x: '-2rem', duration: 0.4, ease: 'ease' }, 0);
  }

  if (rightDot) {
    hoverTl.to(rightDot, { x: '-2rem', duration: 0.4, ease: 'ease' }, 0);
  }

  if (icon) {
    hoverTl.to(icon, { x: '2rem', duration: 0.4, ease: 'ease' }, 0);
  }

  return hoverTl;
};

export const attachHoverEffects = ({ gsap, elements, textScramble, debugLog }) => {
  const iconHoverHandlers = [];

  gsap.utils
    .toArray('.button.is-icon, .button.is-secondary.is-icon')
    .forEach((element) => {
      const hoverTl = createHoverTimeline(gsap, element);

      const handleEnter = () => {
        hoverTl.play();
        const labelEl = element.querySelector('.button-text');
        debugLog(labelEl?.textContent); // <-- THIS

        gsap.to(labelEl, {
          duration: 0.4,
          scrambleText: {
            text: labelEl?.textContent ?? '',
            chars: textScramble,
            speed: 0.2,
            revealDelay: 0.1,
            delimiter: ' ',
            tweenLength: false,
          },
          ease: 'ease',
        }, 0);
      };

      const handleLeave = () => {
        hoverTl.reverse();
      };

      element.addEventListener('mouseenter', handleEnter);
      element.addEventListener('mouseleave', handleLeave);

      iconHoverHandlers.push({ element, handleEnter, handleLeave });
    });

  const { exploreButton, menuButton } = elements;
  const individualHandlers = [];

  if (exploreButton) {
    const exploreTl = createHoverTimeline(gsap, exploreButton);
    const handleEnter = () => exploreTl.play();
    const handleLeave = () => exploreTl.reverse();

    exploreButton.addEventListener('mouseenter', handleEnter);
    exploreButton.addEventListener('mouseleave', handleLeave);

    individualHandlers.push({ element: exploreButton, handleEnter, handleLeave });
  }

  if (menuButton) {
    const menuTl = createHoverTimeline(gsap, menuButton);
    const handleEnter = () => menuTl.play();
    const handleLeave = () => menuTl.reverse();

    menuButton.addEventListener('mouseenter', handleEnter);
    menuButton.addEventListener('mouseleave', handleLeave);

    individualHandlers.push({ element: menuButton, handleEnter, handleLeave });
  }

  const cleanup = () => {
    iconHoverHandlers.forEach(({ element, handleEnter, handleLeave }) => {
      element.removeEventListener('mouseenter', handleEnter);
      element.removeEventListener('mouseleave', handleLeave);
    });

    individualHandlers.forEach(({ element, handleEnter, handleLeave }) => {
      element.removeEventListener('mouseenter', handleEnter);
      element.removeEventListener('mouseleave', handleLeave);
    });
  };

  return cleanup;
};

