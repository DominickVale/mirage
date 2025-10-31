export const attachNavigation = ({ exploreButton, goToSection }) => {
  if (!exploreButton) {
    return () => {};
  }

  const handleClick = (event) => {
    event.preventDefault();
    goToSection('mint');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      goToSection('mint');
    }
  };

  exploreButton.addEventListener('click', handleClick);
  exploreButton.addEventListener('keydown', handleKeyDown);

  return () => {
    exploreButton.removeEventListener('click', handleClick);
    exploreButton.removeEventListener('keydown', handleKeyDown);
  };
};

