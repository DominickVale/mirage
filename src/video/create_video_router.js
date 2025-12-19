const noop = () => {};

const FALLBACK_DURATION = 1.6;

const ensureSrcLoaded = (video) => {
  if (video && video.dataset && video.dataset.src && !video.src) {
    video.src = video.dataset.src;
    video.load();
  }
};

/**
 * Resets a video clip to the beginning and waits for the seek to complete.
 * This ensures the video is ready to play from frame 0.
 */
const resetClipToStart = (clip) => {
  return new Promise((resolve) => {
    // If already at start, resolve immediately
    if (clip.currentTime < 0.1 && !clip.ended) {
      resolve();
      return;
    }

    const onSeeked = () => {
      clip.removeEventListener('seeked', onSeeked);
      resolve();
    };

    clip.addEventListener('seeked', onSeeked, { once: true });
    clip.currentTime = 0;

    // Fallback timeout in case seeked doesn't fire
    setTimeout(() => {
      clip.removeEventListener('seeked', onSeeked);
      resolve();
    }, 100);
  });
};

/**
 * Waits for the first video frame to be decoded and ready to display.
 */
const waitForFirstFrame = (clip) => {
  return new Promise((resolve) => {
    if (typeof clip.requestVideoFrameCallback === 'function') {
      clip.requestVideoFrameCallback(() => resolve());
    } else {
      const handleTimeUpdate = () => {
        clip.removeEventListener('timeupdate', handleTimeUpdate);
        resolve();
      };
      clip.addEventListener('timeupdate', handleTimeUpdate, { once: true });

      // Fallback timeout
      setTimeout(() => {
        clip.removeEventListener('timeupdate', handleTimeUpdate);
        resolve();
      }, 100);
    }
  });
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
      setPlaybackRate: noop,
      isInTransition: () => false,
    };
  }

  // Current visible clip
  let currentClip = null;
  // Sequence ID incremented on each NEW user-initiated transition (not on follow-up chains)
  let commandSeq = 0;
  // Track if we're currently in a transition (non-loop) clip
  let inTransition = false;
  // Current playback rate
  let currentRate = 1;

  /**
   * Hides and resets a clip so it's ready for future use.
   */
  const hideAndResetClip = (clip) => {
    if (!clip) {
      return;
    }
    clip.onended = null;
    clip.pause();
    clip.playbackRate = 1; // Reset to normal speed
    gsap.set(clip, { opacity: 0 });
    // Reset to start for next use - don't await, just fire and forget
    clip.currentTime = 0;
  };

  /**
   * Sets the playback rate for the current clip.
   * @param {number} rate - Playback rate (1 = normal, 2 = 2x speed, etc.)
   */
  const setPlaybackRate = (rate) => {
    currentRate = rate;
    if (currentClip) {
      currentClip.playbackRate = rate;
    }
  };

  /**
   * Returns true if currently playing a transition (non-loop) clip.
   */
  const isInTransition = () => inTransition;

  /**
   * Core swap function that handles showing a new clip and hiding the old one.
   * @param {string} name - Clip name
   * @param {number} seq - The command sequence this swap belongs to
   * @returns {{ clip: HTMLVideoElement | null, ready: Promise<boolean> }}
   */
  const swapTo = (name, seq) => {
    const clip = clips[name];
    if (!clip) {
      return { clip: null, ready: Promise.resolve(false) };
    }

    // Same clip already current - just ensure it's playing
    if (clip === currentClip) {
      if (clip.paused) {
        clip.play().catch(() => {});
      }
      return { clip, ready: Promise.resolve(true) };
    }

    ensureSrcLoaded(clip);

    // Prepare clip invisibly
    clip.pause();
    gsap.set(clip, { opacity: 0 });

    // Create a promise that resolves when the clip is ready to show
    const ready = (async () => {
      // First, reset the clip to the start and wait for seek to complete
      await resetClipToStart(clip);

      // Check if command was superseded during the seek
      if (commandSeq !== seq) {
        hideAndResetClip(clip);
        return false;
      }

      // Apply current playback rate
      clip.playbackRate = currentRate;

      // Start playing (still invisible)
      clip.play().catch(() => {});

      // Wait for the first frame to be decoded
      await waitForFirstFrame(clip);

      // Check again if command was superseded during frame decode
      if (commandSeq !== seq) {
        hideAndResetClip(clip);
        return false;
      }

      // Show the new clip
      gsap.set(clip, { opacity: 1 });

      // Hide and reset the old clip
      if (currentClip && currentClip !== clip) {
        hideAndResetClip(currentClip);
      }

      currentClip = clip;
      return true;
    })();

    return { clip, ready };
  };

  const playOnce = (name, thenName = null) => {
    // Increment command sequence - this invalidates any pending transitions from previous commands
    const seq = ++commandSeq;
    inTransition = true;

    const { clip, ready } = swapTo(name, seq);
    if (!clip) {
      return;
    }

    clip.loop = false;

    // Track if the clip has been committed (shown on screen)
    let committed = false;
    // Track if the video has ended
    let ended = false;

    const triggerChain = () => {
      if (!thenName || commandSeq !== seq) {
        return;
      }

      if (thenName.endsWith('Loop')) {
        playLoopInternal(thenName, seq);
      } else {
        playOnceInternal(thenName, null, seq);
      }
    };

    // When ready resolves, mark as committed
    ready.then((success) => {
      if (!success) {
        return;
      }
      committed = true;

      // If video already ended while we were waiting for decode, trigger chain now
      if (ended) {
        triggerChain();
      }
    });

    clip.onended = () => {
      // Check if this command is still valid
      if (commandSeq !== seq) {
        return;
      }

      clip.onended = null;
      ended = true;

      // Only chain if already committed (shown on screen)
      // If not committed yet, the ready.then will trigger the chain
      if (committed) {
        triggerChain();
      }
    };

    return durationFor(name);
  };

  // Internal playOnce that doesn't increment commandSeq (for chaining)
  const playOnceInternal = (name, thenName, seq) => {
    inTransition = true;
    const { clip, ready } = swapTo(name, seq);
    if (!clip) {
      return;
    }

    clip.loop = false;

    let committed = false;
    let ended = false;

    const triggerChain = () => {
      if (!thenName || commandSeq !== seq) {
        return;
      }
      if (thenName.endsWith('Loop')) {
        playLoopInternal(thenName, seq);
      } else {
        playOnceInternal(thenName, null, seq);
      }
    };

    ready.then((success) => {
      if (!success) {
        return;
      }
      committed = true;
      if (ended) {
        triggerChain();
      }
    });

    clip.onended = () => {
      if (commandSeq !== seq) {
        return;
      }
      clip.onended = null;
      ended = true;
      if (committed) {
        triggerChain();
      }
    };

    return durationFor(name);
  };

  const playLoop = (name) => {
    // Increment command sequence for user-initiated loop
    const seq = ++commandSeq;
    playLoopInternal(name, seq);
    return 0;
  };

  // Internal playLoop that doesn't increment commandSeq (for chaining)
  const playLoopInternal = (name, seq) => {
    inTransition = false; // Loop means transition is complete
    const { clip } = swapTo(name, seq);
    if (clip) {
      clip.loop = true;
      clip.onended = null;
    }
  };

  const hideCurrent = () => {
    if (!currentClip) {
      return;
    }
    hideAndResetClip(currentClip);
    currentClip = null;
    inTransition = false;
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
    setPlaybackRate,
    isInTransition,
  };
};
