const noop = () => {};

const onFirstDecoded = (video, callback) => {
  if (typeof video?.requestVideoFrameCallback === 'function') {
    video.requestVideoFrameCallback(() => callback());
    return;
  }

  const handleTimeUpdate = () => {
    video.removeEventListener('timeupdate', handleTimeUpdate);
    callback();
  };

  video.addEventListener('timeupdate', handleTimeUpdate, { once: true });
};

const ensureSrcLoaded = (video) => {
  if (video && video.dataset && video.dataset.src && !video.src) {
    video.src = video.dataset.src;
    video.load();
  }
};

export const createVideoRouter = ({ gsap, elements }) => {
  const {
    preloadAnim,
    heroAnim,
    heroToMintAnim,
    mintToHeroAnim,
    mintAnim,
    mintToEarnAnim,
    earnAnim,
    earnToMintAnim,
    earnToTradeAnim,
    tradeAnim,
    tradeToEarnAnim,
    tradeToBuiltAnim,
    builtToTradeAnim,
  } = elements;

  const clips = {
    preload: preloadAnim,
    heroLoop: heroAnim,
    heroToMint: heroToMintAnim,
    mintToHero: mintToHeroAnim,
    mintLoop: mintAnim,
    mintToEarn: mintToEarnAnim,
    earnLoop: earnAnim,
    earnToMint: earnToMintAnim,
    earnToTrade: earnToTradeAnim,
    tradeLoop: tradeAnim,
    tradeToEarn: tradeToEarnAnim,
    tradeToBuilt: tradeToBuiltAnim,
    builtToTrade: builtToTradeAnim,
  };

  if (!preloadAnim || !heroAnim) {
    return {
      playOnce: noop,
      playLoop: noop,
      resetVideoStates: noop,
      resetAnimStates: noop,
    };
  }

  let currentClip = null;

  const swapTo = (name) => {
    const clip = clips[name];
    if (!clip) {
      return null;
    }

    ensureSrcLoaded(clip);

    gsap.set(clip, { opacity: 0 });
    if (typeof clip.fastSeek === 'function') {
      clip.fastSeek(0);
    } else {
      clip.currentTime = 0.001;
    }

    clip.play().catch(() => {});

    onFirstDecoded(clip, () => {
      gsap.set(clip, { opacity: 1 });

      if (currentClip && currentClip !== clip) {
        currentClip.pause();
        gsap.set(currentClip, { opacity: 0 });
      }

      currentClip = clip;
    });

    return clip;
  };

  const playOnce = (name, thenName = null) => {
    const clip = swapTo(name);
    if (!clip) {
      return;
    }

    clip.loop = false;
    clip.onended = () => {
      clip.onended = null;
      if (!thenName) {
        return;
      }

      if (thenName.endsWith('Loop')) {
        playLoop(thenName);
        return;
      }

      playOnce(thenName);
    };
  };

  const playLoop = (name) => {
    swapTo(name);
  };

  const resetVideoStates = () => {
    gsap.set([
      mintToEarnAnim,
      mintAnim,
      earnAnim,
      earnToMintAnim,
      earnToTradeAnim,
      tradeAnim,
      tradeToEarnAnim,
      tradeToBuiltAnim,
      builtToTradeAnim,
    ], { opacity: 0 });
  };

  const resetAnimStates = () => {
    gsap.set(heroAnim, { opacity: 0 });
    gsap.set(heroToMintAnim, { opacity: 0 });
    gsap.set(mintToHeroAnim, { opacity: 0 });
    gsap.set(mintAnim, { opacity: 0 });
    gsap.set(preloadAnim, { opacity: 1 });
  };

  return {
    playOnce,
    playLoop,
    resetVideoStates,
    resetAnimStates,
  };
};

