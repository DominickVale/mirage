const noop = () => {};

const FALLBACK_DURATION = 1.6;

/**
 * Video Router with optimized seamless transitions.
 * 
 * Key performance optimizations:
 * 1. All videos are preloaded and buffered upfront
 * 2. Videos are kept "warm" (at frame 0, ready to play)
 * 3. Instant swap - new clip plays immediately, opacity swap is synchronous
 * 4. Background warming - clips are reset after use in background
 */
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
  // Track which clips are "warm" (at frame 0, ready to play instantly)
  const warmClips = new Set();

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
      preloadAllVideos: () => Promise.resolve(),
    };
  }

  // Current visible clip
  let currentClip = null;
  // Sequence ID incremented on each NEW user-initiated transition
  let commandSeq = 0;

  /**
   * Warm up a clip - reset to frame 0 and pause, ready for instant playback.
   * IMPORTANT: Always hide the clip first to prevent flashing frame 0.
   */
  const warmUpClip = (clip, name) => {
    if (!clip || warmClips.has(name)) {
      return;
    }

    // Don't warm up if it's the current playing clip
    if (clip === currentClip) {
      return;
    }

    // CRITICAL: Hide clip BEFORE resetting to frame 0 to prevent flash
    gsap.set(clip, { opacity: 0 });
    clip.pause();
    clip.currentTime = 0;
    warmClips.add(name);
  };

  /**
   * Warm up all non-playing clips in background.
   * Called after transitions to keep everything ready.
   */
  const warmUpAllClips = () => {
    Object.entries(clips).forEach(([name, clip]) => {
      if (clip && clip !== currentClip) {
        warmUpClip(clip, name);
      }
    });
  };

  /**
   * Hides and warms a clip so it's ready for future use.
   */
  const hideAndWarmClip = (clip, name) => {
    if (!clip) {
      return;
    }
    clip.onended = null;
    clip.pause();
    gsap.set(clip, { opacity: 0 });
    // Warm up in background - reset to 0 for instant next play
    clip.currentTime = 0;
    warmClips.add(name);
  };

  /**
   * Get clip name from clip element
   */
  const getClipName = (clip) => {
    for (const [name, c] of Object.entries(clips)) {
      if (c === clip) {
        return name;
      }
    }
    return null;
  };

  /**
   * Instant swap - hides old clip, then shows new clip.
   * Order is critical to prevent flash: hide first, show second.
   */
  const instantSwapTo = (name, seq) => {
    const clip = clips[name];
    if (!clip) {
      return null;
    }

    // Check if command was superseded
    if (commandSeq !== seq) {
      return null;
    }

    // Same clip already current - just ensure it's playing
    if (clip === currentClip) {
      if (clip.paused) {
        clip.play().catch(() => {});
      }
      return clip;
    }

    const oldClip = currentClip;
    const oldClipName = oldClip ? getClipName(oldClip) : null;

    // STEP 1: Hide old clip FIRST to prevent overlap flash
    if (oldClip && oldClip !== clip) {
      hideAndWarmClip(oldClip, oldClipName);
    }

    // STEP 2: Prepare new clip
    const isWarm = warmClips.has(name);
    warmClips.delete(name);

    // If the clip is not warm, ensure it's at start position
    if (!isWarm && clip.currentTime > 0.05) {
      clip.currentTime = 0;
    }

    // STEP 3: Show new clip and start playing
    gsap.set(clip, { opacity: 1 });
    clip.play().catch(() => {});

    currentClip = clip;
    return clip;
  };

  /**
   * Proactively warm up clips that are likely to be needed next.
   * This is called after transitions to ensure smooth subsequent swaps.
   */
  const warmUpLikelyNext = (currentName) => {
    // Schedule warming in next frame to not block current operations
    requestAnimationFrame(() => {
      // Warm up all non-playing clips
      Object.entries(clips).forEach(([clipName, clip]) => {
        if (clip && clipName !== currentName && clip !== currentClip) {
          warmUpClip(clip, clipName);
        }
      });
    });
  };

  const playOnce = (name, thenName = null) => {
    const seq = ++commandSeq;

    const clip = instantSwapTo(name, seq);
    if (!clip) {
      return 0;
    }

    clip.loop = false;

    // Proactively warm up other clips after this transition
    warmUpLikelyNext(name);

    if (thenName) {
      clip.onended = () => {
        if (commandSeq !== seq) {
          return;
        }
        clip.onended = null;
        
        if (thenName.endsWith('Loop')) {
          playLoopInternal(thenName, seq);
        } else {
          playOnceInternal(thenName, null, seq);
        }
      };
    } else {
      clip.onended = null;
    }

    return durationFor(name);
  };

  // Internal playOnce that doesn't increment commandSeq (for chaining)
  const playOnceInternal = (name, thenName, seq) => {
    const clip = instantSwapTo(name, seq);
    if (!clip) {
      return 0;
    }

    clip.loop = false;
    
    // Warm up other clips after chain transition
    warmUpLikelyNext(name);

    if (thenName) {
      clip.onended = () => {
        if (commandSeq !== seq) {
          return;
        }
        clip.onended = null;
        
        if (thenName.endsWith('Loop')) {
          playLoopInternal(thenName, seq);
        } else {
          playOnceInternal(thenName, null, seq);
        }
      };
    } else {
      clip.onended = null;
    }

    return durationFor(name);
  };

  const playLoop = (name) => {
    const seq = ++commandSeq;
    playLoopInternal(name, seq);
    
    // Proactively warm up other clips after starting a loop
    warmUpLikelyNext(name);
    
    return 0;
  };

  // Internal playLoop that doesn't increment commandSeq (for chaining)
  const playLoopInternal = (name, seq) => {
    const clip = instantSwapTo(name, seq);
    if (clip) {
      clip.loop = true;
      clip.onended = null;
      
      // Warm up other clips when loop starts (internal chain)
      warmUpLikelyNext(name);
    }
  };

  const hideCurrent = () => {
    if (!currentClip) {
      return;
    }
    const name = getClipName(currentClip);
    hideAndWarmClip(currentClip, name);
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

  /**
   * Preload all videos and buffer them completely.
   * Returns a promise that resolves when all videos are ready.
   */
  const preloadAllVideos = () => {
    const clipEntries = Object.entries(clips).filter(([, clip]) => clip);
    
    const preloadPromises = clipEntries.map(([name, clip]) => {
      return new Promise((resolve) => {
        // If already sufficiently buffered, resolve immediately
        if (clip.readyState >= 3) {
          warmUpClip(clip, name);
          resolve();
          return;
        }

        const onCanPlay = () => {
          clip.removeEventListener('canplay', onCanPlay);
          warmUpClip(clip, name);
          resolve();
        };

        clip.addEventListener('canplay', onCanPlay, { once: true });

        // Trigger load if needed
        if (clip.readyState < 1) {
          clip.load();
        }

        // Fallback timeout - don't block forever
        setTimeout(() => {
          clip.removeEventListener('canplay', onCanPlay);
          warmUpClip(clip, name);
          resolve();
        }, 5000);
      });
    });

    return Promise.all(preloadPromises).then(() => {
      // Warm up all clips after preload
      warmUpAllClips();
    });
  };

  return {
    playOnce,
    playLoop,
    resetVideoStates,
    resetAnimStates,
    durationFor,
    hideCurrent,
    preloadAllVideos,
    warmUpAllClips,
  };
};
