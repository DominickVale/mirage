const noop = () => {};

const FALLBACK_DURATION = 1.6;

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

  const durations = new Map();

  const trackClipDuration = (name, clip) => {
    if (!clip) {
      return;
    }

    const capture = () => {
      if (Number.isFinite(clip.duration) && clip.duration > 0) {
        durations.set(name, clip.duration);
      }
    };

    if (clip.readyState >= 1) {
      capture();
    } else {
      clip.addEventListener('loadedmetadata', capture, { once: true });
    }
  };

  Object.entries(clips).forEach(([name, clip]) => {
    trackClipDuration(name, clip);
  });

  const durationFor = (name) => {
    const clip = clips[name];
    if (!clip) {
      return 0;
    }

    const stored = durations.get(name);
    if (Number.isFinite(stored) && stored > 0) {
      return stored;
    }

    if (Number.isFinite(clip.duration) && clip.duration > 0) {
      return clip.duration;
    }

    const datasetDuration = parseFloat(clip.dataset?.duration ?? '0');
    if (Number.isFinite(datasetDuration) && datasetDuration > 0) {
      return datasetDuration;
    }

    return FALLBACK_DURATION;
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
  let sequenceId = 0;

  const swapTo = (name) => {
    const clip = clips[name];
    if (!clip) {
      return null;
    }

    if (clip === currentClip) {
      if (clip.paused) {
        clip.play().catch(() => {});
      }
      return clip;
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
        currentClip.onended = null;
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

    const token = ++sequenceId;
    clip.loop = false;
    clip.onended = () => {
      if (sequenceId !== token) {
        return;
      }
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

    return durationFor(name);
  };

  const playLoop = (name) => {
    sequenceId += 1;
    swapTo(name);
    const clip = clips[name];
    if (clip) {
      clip.loop = true;
      clip.onended = null;
    }

    return 0;
  };

  const hideCurrent = () => {
    if (!currentClip) {
      return;
    }

    currentClip.pause();
    gsap.set(currentClip, { opacity: 0 });
    currentClip = null;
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
    durationFor,
    hideCurrent,
  };
};

