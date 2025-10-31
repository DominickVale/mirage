// ==============================
// BOOT: kill native restoration & hash jumps BEFORE first paint
// ==============================
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

// If URL has a section hash (e.g. #mint), strip it and jump to top immediately
if (location.hash) {
  history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0, 0); // sync before layout
}

// Handle BFCache restores too
window.addEventListener('pageshow', (e) => {
  if (e.persisted) window.scrollTo(0, 0);
});

window.addEventListener('load', () => {
    gsap.registerPlugin(Observer, ScrambleTextPlugin, ScrollTrigger, SplitText, TextPlugin, CustomEase, ScrollToPlugin);


    const DEBUG = false;
    const log = (...a) => DEBUG && console.log('[gsap]', ...a);

    const AnimContainer = document.querySelector("#video-container");
    
    const preloadAnim = document.querySelector("#preload-anim");
    const heroAnim = document.querySelector("#hero-anim");
    const heroToMintAnim = document.querySelector("#hero-to-mint-anim");
    const mintToHeroAnim = document.querySelector("#mint-to-hero-anim");
    const mintAnim = document.querySelector("#mint-anim");
    const mintToEarnAnim = document.querySelector("#mint-to-earn-anim");
    const earnAnim = document.querySelector("#earn-anim");
    const earnToMintAnim = document.querySelector("#earn-to-mint-anim");
    const earnToTradeAnim = document.querySelector("#earn-to-trade-anim");
    const tradeAnim = document.querySelector("#trade-anim");
    const tradeToEarnAnim = document.querySelector("#trade-to-earn-anim");
    const tradeToBuiltAnim = document.querySelector("#trade-to-built-anim");
    const builtToTradeAnim = document.querySelector("#built-to-trade-anim");

    const heroBg = document.querySelector("#bg-1-wrapper");
    const heroBgStrokes = document.querySelectorAll("#bg-1-strokes > *");
    const builtBg = document.querySelector("#bg-2-wrapper");
    const builtBgStrokes = document.querySelectorAll("#bg-2-strokes > *");
    const communityBg = document.querySelector("#bg-3-wrapper");
    const communityBgStrokeWrapper = document.querySelector("#bg-3-pos-wrapper");
    const communityBgStrokes = document.querySelectorAll("#bg-3-strokes > *");

    const navLogo = document.querySelector("#nav-logo");
    const heroButtonItems = document.querySelectorAll("#hero-buttons > *"); // Individual buttons inside hero-buttons
    const exploreButton = document.querySelector("#explore-button");
    const exploreButtonLabel = document.querySelector("#explore-button-label");
    const menuButton = document.querySelector("#menu-button");
    const menuButtonLabel = document.querySelector("#menu-button-label");
    const menu = document.querySelector("#menu");
    const menuLabel = document.querySelector("#menu-label");

    const heroContent = document.querySelector("#section-hero");
    const mintContent = document.querySelector("#section-mint");
    const earnContent = document.querySelector("#section-earn");
    const tradeContent = document.querySelector("#section-trade");
    const mintHd = document.querySelector("#mint-hd");
    const mintVd = document.querySelector("#mint-vd");
    const earnHd = document.querySelector("#earn-hd");
    const earnVd = document.querySelector("#earn-vd");
    const tradeHd = document.querySelector("#trade-hd");
    const tradeVd = document.querySelector("#trade-vd");

    const builtButtonItems = document.querySelectorAll("#built-buttons > *"); // Individual buttons inside built-buttons
    const builtContent = document.querySelector("#section-built");
    const built1Hd = document.querySelector("#built-1-hd");
    const built2Hd = document.querySelector("#built-2-hd");
    const built3Hd = document.querySelector("#built-3-hd");
    const builtVd = document.querySelector("#built-vd");

    const communityButtonItems = document.querySelectorAll("#community-buttons > *"); // Individual buttons inside community-buttons
    const communityContent = document.querySelector("#section-community");
    const communityHd = document.querySelector("#community-hd");
    const communityVd = document.querySelector("#community-vd");
    const communityInvestorLogos = document.querySelectorAll("#investor-logos > *");
    const communityPartnerLogos = document.querySelectorAll("#partner-logos > *");

    const footerLogo = document.querySelector("#footer-logo");
    const footerContent = document.querySelector("#section-footer");
    const footerCopy = document.querySelector("#footer-copyright-text");
    const footerLinks = document.querySelectorAll("#footer-links > *");



    // Split text into characters
    let heroTitleSplit = SplitText.create("#hero-title", { type: "chars" });

    let mintTitleSplit = SplitText.create("#mint-title", { type: "chars" });
    let earnTitleSplit = SplitText.create("#earn-title", { type: "chars" });
    let tradeTitleSplit = SplitText.create("#trade-title", { type: "chars" });
    let mintCopyLeftSplit = SplitText.create("#mint-copy-left", { type: "words" });
    let mintCopyRightSplit = SplitText.create("#mint-copy-right", { type: "words" });
    let earnCopyLeftSplit = SplitText.create("#earn-copy-left", { type: "words" });
    let earnCopyRightSplit = SplitText.create("#earn-copy-right", { type: "words" });
    let tradeCopyLeftSplit = SplitText.create("#trade-copy-left", { type: "words" });
    let tradeCopyRightSplit = SplitText.create("#trade-copy-right", { type: "words" });

    let communityTitleSplit = SplitText.create("#community-title", { type: "chars" });
    let communityCopySplit = SplitText.create("#community-copy", { type: "words" });
    let communityPartnerLabelSplit = SplitText.create("#partner-label", { type: "chars" });
    let communityInvestorLabelSplit = SplitText.create("#investor-label", { type: "chars" });

    let builtTitleSplit = SplitText.create("#built-title", { type: "chars" });
    let built1TitleSplit = SplitText.create("#built-1-title", { type: "chars" });
    let built2TitleSplit = SplitText.create("#built-2-title", { type: "chars" });
    let built3TitleSplit = SplitText.create("#built-3-title", { type: "chars" });
    let built1CopySplit = SplitText.create("#built-1-copy", { type: "words" });
    let built2CopySplit = SplitText.create("#built-2-copy", { type: "words" });
    let built3CopySplit = SplitText.create("#built-3-copy", { type: "words" });

     
    CustomEase.create("ease", ".3,.0,.2,1");
    CustomEase.create("ease-2", "0.45, 0.15, 0.33, 0.88");
    CustomEase.create("ease-3", "0.233, 0, 0.407, 1");
    CustomEase.create("ease-in", ".75, 0, .75, 1");
    CustomEase.create("ease-in-2", "0.593, 0, 0.767, 1");

    const textScramble = "$@%#&*+=-/?><~";

    let currentClip = null;

    // --- Video Router (lean, opacity-only) ----------------------
    const Clips = {
        preload:      document.querySelector("#preload-anim"),
        heroLoop:     document.querySelector("#hero-anim"),
        heroToMint:   document.querySelector("#hero-to-mint-anim"),
        mintToHero:   document.querySelector("#mint-to-hero-anim"),
        mintLoop:     document.querySelector("#mint-anim"),
        mintToEarn:   document.querySelector("#mint-to-earn-anim"),
        earnToMint:   document.querySelector("#earn-to-mint-anim"),
        earnLoop:     document.querySelector("#earn-anim"),
        earnToTrade:  document.querySelector("#earn-to-trade-anim"),
        tradeToEarn:  document.querySelector("#trade-to-earn-anim"),
        tradeLoop:    document.querySelector("#trade-anim"),
        tradeToBuilt: document.querySelector("#trade-to-built-anim"),
        builtToTrade: document.querySelector("#built-to-trade-anim"),
        // add more when ready: earnLoop, earnToTrade, tradeLoop, builtLoop, …
    };

    // --- helpers ---
    const onFirstDecoded = (v, cb) => {
        if (typeof v.requestVideoFrameCallback === "function") {
        v.requestVideoFrameCallback(() => cb());
        } else {
        const tu = () => { v.removeEventListener("timeupdate", tu); cb(); };
        v.addEventListener("timeupdate", tu, { once: true });
        }
    };
    
    const ensureSrcLoaded = (v) => {
        if (v && v.dataset && v.dataset.src && !v.src) {
        v.src = v.dataset.src;
        v.load(); // purge any stale buffer
        }
    };
    
    // Core: prepare next clip, reveal it atomically after its first frame, THEN hide old
    const swapTo = (name) => {
        const v = Clips[name]; if (!v) return null;
    
        ensureSrcLoaded(v);
    
        // prepare new clip (hidden)
        gsap.set(v, { opacity: 0 });      // opacity only (no autoAlpha)
        // start at the beginning (tiny epsilon helps on some encodes)
        if (typeof v.fastSeek === "function") v.fastSeek(0);
        else v.currentTime = 0.001;
    
        v.play().catch(()=>{});
    
        onFirstDecoded(v, () => {
        // show new
        gsap.set(v, { opacity: 1 });
    
        // hide + pause previous *after* new is visible → no gap
        if (currentClip && currentClip !== v) {
            currentClip.pause();
            gsap.set(currentClip, { opacity: 0 });
        }
        currentClip = v;
        });
    
        return v;
    };
    
    // Public API
    const playOnce = (name, thenName = null) => {
        const v = swapTo(name); if (!v) return;
        v.loop = false; // transition; HTML loop attrs for loops stay untouched
        v.onended = () => {
        v.onended = null;
        if (thenName) {
            if (thenName.endsWith("Loop")) playLoop(thenName);
            else playOnce(thenName);
        }
        };
    };
    
    const playLoop = (name) => {
        const v = swapTo(name); if (!v) return;
        // loop behavior comes from HTML (or you can force: v.loop = true;)
    };
    
    // Guard nulls - return early if videos not found
    if (!preloadAnim || !heroAnim) {
        return;
    } 

    const resetVideoStates = () => {
        gsap.set(mintToEarnAnim, { opacity: 0 });
        gsap.set(mintAnim, { opacity: 0 });
        gsap.set(earnAnim, { opacity: 0 });
        gsap.set(earnToMintAnim, { opacity: 0 });
        gsap.set(earnToTradeAnim, { opacity: 0 });
        gsap.set(tradeAnim, { opacity: 0 });
        gsap.set(tradeToEarnAnim, { opacity: 0 });
        gsap.set(tradeToBuiltAnim, { opacity: 0 });
        gsap.set(builtToTradeAnim, { opacity: 0 });
    }
    
    // Hide videos initially
    const resetAnimStates = () => {
        gsap.set(heroAnim, { opacity: 0 });
        gsap.set(heroToMintAnim, { opacity: 0 });
        gsap.set(mintToHeroAnim, { opacity: 0 });
        gsap.set(mintAnim, { opacity: 0 });
        gsap.set(preloadAnim, { opacity: 1 });
    }

    // Helper to reset initial states (used on first load and when re-entering hero)
    const resetPreloadStates = () => {
        gsap.set(navLogo, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(exploreButton, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(heroButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(heroTitleSplit, { autoAlpha: 1, y: 0, filter: 'blur(0px)' });
        gsap.set(menu, { autoAlpha: 0, xPercent: 50, filter: 'blur(20px)' });
        //gsap.set(menuLabel, { scrambleText: "mint, earn, trade"  });
        gsap.set(exploreButtonLabel, { scrambleText: "explore mirage" });
        gsap.set(heroBg, { autoAlpha: 0, x: "15rem" });
        gsap.set(heroBgStrokes, { marginBottom: "-9.5rem" });
        //gsap.set(AnimContainer, { xPercent: 0 });
    };

     // Helper to reset initial states (used on first load and when re-entering hero)
     const resetHeroStates = () => {
        gsap.set(heroContent, { visibility: 'hidden'});
        gsap.set(navLogo, { autoAlpha: 0, xPercent: -50, filter: 'blur(20px)' });
        gsap.set(heroButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(exploreButton, { autoAlpha: 0, xPercent: 50, filter: 'blur(20px)' });
    };

    const resetMintStates = () => {
        gsap.set(mintContent, { visibility: 'hidden'});
        gsap.set(mintHd, { autoAlpha: 0, xPercent: 100 });
        gsap.set(mintVd, { autoAlpha: 0, yPercent: 100 });

    };

    const resetEarnStates = () => {
        gsap.set(earnContent, { visibility: 'hidden'});
        gsap.set(earnHd, { autoAlpha: 0, xPercent: 100 });
        gsap.set(earnVd, { autoAlpha: 0, yPercent: 100 });
    };

    const resetTradeStates = () => {
        gsap.set(tradeContent, { visibility: 'hidden'});
        gsap.set(tradeHd, { autoAlpha: 0, xPercent: 100 });
        gsap.set(tradeVd, { autoAlpha: 0, yPercent: 100 });
    };

    const resetBuiltStates = () => {
        gsap.set(builtContent, { visibility: 'hidden'});
        gsap.set(built1Hd, { autoAlpha: 0, xPercent: 100 });
        gsap.set(built2Hd, { autoAlpha: 0, xPercent: 100 });
        gsap.set(built3Hd, { autoAlpha: 0, xPercent: 100 });
        gsap.set(builtVd, { autoAlpha: 0, yPercent: 100 });
        gsap.set(builtButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(builtBg, { autoAlpha: 0 });
        gsap.set(builtBgStrokes, { marginBottom: "-8.5rem", marginLeft: "-40rem" });
    };

    const resetCommunityStates = () => {
        gsap.set(communityContent, { visibility: 'hidden'});
        gsap.set(communityContent, { height: '100vh', bottom: '0%' });
        gsap.set(communityHd, { autoAlpha: 0, xPercent: 100 });
        gsap.set(communityVd, { autoAlpha: 0, yPercent: 100 });
        gsap.set(communityButtonItems, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(communityPartnerLogos, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(communityInvestorLogos, { autoAlpha: 0, y: 50, filter: 'blur(20px)' });
        gsap.set(communityBg, { autoAlpha: 0 });
        gsap.set(communityBgStrokeWrapper, { right: "-25%" });
        gsap.set(communityBgStrokes, { marginRight: "-44.5rem" });
    };

    const resetFooterStates = () => {
        gsap.set(footerLogo, { autoAlpha: 0, y: 20, filter: 'blur(20px)' });
        gsap.set(footerCopy, { autoAlpha: 0, y: 20, filter: 'blur(20px)' });
        gsap.set(footerLinks, { autoAlpha: 0, y: 20, filter: 'blur(20px)' });
        gsap.set(footerContent, { yPercent: 100, y: 1 }); 
    };

    // Set initial states for all elements
    resetPreloadStates();
    resetMintStates();
    resetEarnStates();
    resetTradeStates();
    resetBuiltStates();
    resetCommunityStates();
    resetFooterStates();
    resetVideoStates();
    resetAnimStates();

    // Create preload timeline
    const preloadTl = gsap.timeline({ paused: true });
    
        // Build preload timeline with specified delays
        preloadTl
            .to(heroBg, {
                duration: 1.2,
                autoAlpha: 1,
                x: 0,
                ease: "ease-2"
            }, 0)
            .to(heroBgStrokes, {
                duration: 1.2,
                marginBottom: "-7.5rem",
                ease: "ease-2"
            }, 0)
            .to(navLogo, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.4) // 500ms delay
            .to(exploreButton, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.5) // 600ms delay
            .from(heroTitleSplit.chars, {
                duration: 0.6,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                stagger: 0.01,
                ease: "ease"
            }, .65) // 800ms delay
            .to(heroButtonItems, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.1, // 100ms stagger between each button
                ease: "ease"
            }, .75); // 1150ms delay (100ms after heroButtons container)

        

    // Create hero in timeline
    const heroInTl = gsap.timeline({ paused: true });

        // Build hero in timeline with specified delays
        heroInTl
            .to(heroContent, {
                visibility: 'visible',
            }, 0)
            .to(navLogo, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.35) // 500ms delay
            .to(exploreButton, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.45) // 750ms delay
            .fromTo(heroTitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {    
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.65) // 900ms delay
            .to(heroButtonItems, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.1, // 100ms stagger between each button
                ease: "ease"
            }, 0.75); // 1300ms delay (100ms after heroButtons container)


    const heroVideoXPercentInTl = gsap.timeline({ paused: true });
    
        heroVideoXPercentInTl
            .to(AnimContainer, {
                duration: 1.67,
                xPercent: 0,
                delay: 0,
                ease: "ease-in-2"
            }, 0);

    // Create hero out timeline
    const heroOutTl = gsap.timeline({ paused: true });
    
        // Build hero out timeline (reverse order for exit animation)
        heroOutTl
            .to(heroTitleSplit.chars, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0) // 300ms delay
            .to(heroButtonItems, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0) // Start immediately
            .to(navLogo, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: -50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.1) // 400ms delay
            .to(exploreButton, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.15) // 150ms delay
            .to(heroContent, {
                visibility: 'hidden',
            }, 0.6); // 600ms delay



    // Create mint in timeline
    const mintInTl = gsap.timeline({ paused: true });

        mintInTl
            .to(mintContent, {
                visibility: 'visible',
            }, 0)
            .fromTo(mintCopyLeftSplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.2)
            .to(mintVd, {
                duration: 0.6,
                autoAlpha: 1,
                yPercent: 0,
                ease: "ease"
            }, 0.3)
            .to(mintHd, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                ease: "ease"
            }, 0.35)
            .fromTo(mintTitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.55)
            .fromTo(mintCopyRightSplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.6);
    
    // Create mint anim in
    const mintAnimTl = gsap.timeline({ paused: true });

        mintAnimTl
            .to(AnimContainer, {
                duration: 1.67,
                xPercent: -50,
                delay: .04,
                ease: "ease-3"
            }, 0.2)

    // Create mint nav in timeline
    const mintNavInTl = gsap.timeline({ paused: true });

        mintNavInTl
            .to(menu, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.25)

    
    // Create mint out timeline
    const mintOutTl = gsap.timeline({ paused: true });

        mintOutTl
            .to(mintTitleSplit.chars, {
                duration: 0.6,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0)
            .to(mintCopyLeftSplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.05)
            .to(mintCopyRightSplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.1)
            .to(mintHd, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 100,
                ease: "ease-in"
            }, 0.15)
            .to(mintVd, {
                duration: 0.4,
                autoAlpha: 0,
                yPercent: 100,
                ease: "ease"
            }, 0.2)
            .to(mintContent, {
                visibility: 'hidden',
            }, 0.6);
    

    const mintNavOutTl = gsap.timeline({ paused: true });

        mintNavOutTl
            .to(menu, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.1);

    // Create earn in timeline
    const earnInTl = gsap.timeline({ paused: true });

        earnInTl
            .to(earnContent, {
                visibility: 'visible',
            }, 0)
            .fromTo(earnCopyLeftSplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.2)
            .to(earnVd, {
                duration: 0.6,
                autoAlpha: 1,
                yPercent: 0,
                ease: "ease"
            }, 0.3)
            .to(earnHd, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                ease: "ease"
            }, 0.35)
            .fromTo(earnTitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.55)
            .fromTo(earnCopyRightSplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.6);



     // Create earn out timeline
    const earnOutTl = gsap.timeline({ paused: true });

        earnOutTl
            .to(earnTitleSplit.chars, {
                duration: 0.6,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0)
            .to(earnCopyLeftSplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.05)
            .to(earnCopyRightSplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.1)
            .to(earnHd, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 100,
                ease: "ease-in"
            }, 0.15)
            .to(earnVd, {
                duration: 0.4,
                autoAlpha: 0,
                yPercent: 100,
                ease: "ease"
            }, 0.2)
            .to(earnContent, {
                visibility: 'hidden',
            }, 0.6);



    // Create trade in timeline
    const tradeInTl = gsap.timeline({ paused: true });

        tradeInTl
            .to(tradeContent, {
                visibility: 'visible',
            }, 0)
            .fromTo(tradeCopyLeftSplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.2)
            .to(tradeVd, {
                duration: 0.6,
                autoAlpha: 1,
                yPercent: 0,
                ease: "ease"
            }, 0.3)
            .to(tradeHd, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                ease: "ease"
            }, 0.35)
            .fromTo(tradeTitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.55)
            .fromTo(tradeCopyRightSplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.6);



    // Create trade out timeline
    const tradeOutTl = gsap.timeline({ paused: true });

        tradeOutTl
            .to(tradeTitleSplit.chars, {
                duration: 0.6,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0)
            .to(tradeCopyLeftSplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.05)
            .to(tradeCopyRightSplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.1)
            .to(tradeHd, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 100,
                ease: "ease-in"
            }, 0.15)
            .to(tradeVd, {
                duration: 0.4,
                autoAlpha: 0,
                yPercent: 100,
                ease: "ease"
            }, 0.2)
            .to(tradeContent, {
                visibility: 'hidden',
            }, 0.6);

    const heroBgOutTl = gsap.timeline({ paused: true });

        heroBgOutTl
            .to(heroBg, {
                duration: 1.2,
                autoAlpha: 0,
                x: "15rem",
            }, 0)
            .to(heroBgStrokes, {
                duration: 1.2,
                marginBottom: "-9.5rem",
                ease: "ease-2"
            }, 0)
    
    const heroBgInTl = gsap.timeline({ paused: true });

    heroBgInTl
        .to(heroBg, {
            duration: 1.2,
            autoAlpha: 1,
            x: "0rem",
        }, 0)
        .to(heroBgStrokes, {
            duration: 1.2,
            marginBottom: "-7.5rem",
            ease: "ease-2"
        }, 0)

    
    // Create built in timeline
    const builtInTl = gsap.timeline({ paused: true });

        builtInTl
            .to(builtContent, {
                visibility: 'visible',
            }, 0)


            .to(menuLabel, {
                duration: 0.6,
                scrambleText: "API/BUILT",
                ease: "ease"
            }, 0.25)   
            //built heading + buttons
            .fromTo(builtTitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.2)
            .to(builtButtonItems, {
                duration: 0.4,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.1, // 100ms stagger between each button
                ease: "ease"
            }, 0.3)

            //built dividers
            .to(builtVd, {
                duration: 0.4,
                autoAlpha: 1,
                yPercent: 0,
                ease: "ease"
            }, 0.55)
            .to(built3Hd, {
                duration: 0.4,
                autoAlpha: 1,
                xPercent: 0,
                ease: "ease"
            }, 0.65)
            .to(built2Hd, {
                duration: 0.4,
                autoAlpha: 1,
                xPercent: 0,
                ease: "ease"
            }, 0.75)
            .to(built1Hd, {
                duration: 0.4,
                autoAlpha: 1,
                xPercent: 0,
                ease: "ease"
            }, 0.85)

            //built sub titles
            .fromTo(built3TitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.5)
            .fromTo(built2TitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.6)
            .fromTo(built1TitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.7)

            //built sub copy
            .fromTo(built3CopySplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.65)
            .fromTo(built2CopySplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.75)
            .fromTo(built1CopySplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.85);

    
    // Create built out timeline
    const builtOutTl = gsap.timeline({ paused: true });

        builtOutTl
            .to(builtTitleSplit.chars, {
                duration: 0.6,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0)
            .to(builtButtonItems, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.05)
            

            .to(builtVd, {
                duration: 0.4,
                autoAlpha: 0,
                yPercent: 100,
                ease: "ease-in"
            }, 0.15)
            .to(built1Hd, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 100,
                ease: "ease-in"
            }, 0.15)
            .to(built2Hd, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 100,
                ease: "ease-in"
            }, 0.20)
            .to(built3Hd, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 100,
                ease: "ease-in"
            }, 0.30)

            .to(built1TitleSplit.chars, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.05)
            .to(built2TitleSplit.chars, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.10)
            .to(built3TitleSplit.chars, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.15)

            .to(built1CopySplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.05)
            .to(built2CopySplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.10)
            .to(built3CopySplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.15)

            .to(builtContent, {
                visibility: 'hidden',
            }, 0.7);
     
    const builtBgInTl = gsap.timeline({ paused: true });

        builtBgInTl
            .to(builtBg, {
                duration: 1.2,
                autoAlpha: 1,
                ease: "ease-2"
            }, 0)

            .to(builtBgStrokes, {
                duration: 1.2,
                marginBottom: "-6.625rem",
                marginLeft: "-35.5rem",
                ease: "ease-2"
            }, 0)       


    const builtBgOutTl = gsap.timeline({ paused: true });

        builtBgOutTl
            .to(builtBg, {
                duration: 1.2,
                autoAlpha: 0,
                ease: "ease-2"
            }, 0)
            .to(builtBgStrokes, {
                duration: 1.2,
                marginBottom: "-8.5rem",
                marginLeft: "-40rem",
                ease: "ease-2"
            }, 0)

 

    // Create built nav in timeline
    const builtNavInTl = gsap.timeline({ paused: true });

        builtNavInTl
            .to(navLogo, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.45)

    // Create built nav out timeline
    const builtNavOutTl = gsap.timeline({ paused: true });
    
        builtNavOutTl
            .to(navLogo, {
                duration: 0.6,
                autoAlpha: 0,
                xPercent: -50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.1);

    
    const communityInTl = gsap.timeline({ paused: true });

        communityInTl
            .to(communityContent, {
                visibility: 'visible',
            }, 0)

            .to(menuLabel, {
                duration: 0.6,
                scrambleText: "community",
                ease: "ease"
            }, 0.25)   
            //built heading + buttons
            .fromTo(communityTitleSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.2)
            .to(communityButtonItems, {
                duration: 0.4,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.1, // 100ms stagger between each button
                ease: "ease"
            }, 0.3)
            
            .to(communityHd, {
                duration: 0.6,
                autoAlpha: 1,
                xPercent: 0,
                ease: "ease"
            }, 0.4)
            .to(communityVd, {
                duration: 0.6,
                autoAlpha: 1,
                yPercent: 0,
                ease: "ease"
            }, 0.5)

            .to(communityInvestorLogos, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.05,
                ease: "ease"
            }, 0.7)
            .fromTo(communityInvestorLabelSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 0.8)

            .to(communityPartnerLogos, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.05,
                ease: "ease"
            }, 0.9)
            .fromTo(communityPartnerLabelSplit.chars, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.01,
                ease: "ease"
            }, 1)


            .fromTo(communityCopySplit.words, {
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)'
            }, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.0075,
                ease: "ease"
            }, 0.8);

    const communityOutTl = gsap.timeline({ paused: true });

        communityOutTl
            .to(communityPartnerLogos, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                ease: "ease-in"
            }, 0.1)
            .to(communityPartnerLabelSplit.chars, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.1)

            .to(communityInvestorLogos, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                ease: "ease-in"
            }, 0.2)
            .to(communityInvestorLabelSplit.chars, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.2)

            .to(communityCopySplit.words, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.15)
            .to(communityTitleSplit.chars, {
                duration: 0.6,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.15)
            .to(communityButtonItems, {
                duration: 0.4,
                autoAlpha: 0,
                y: 50,
                filter: 'blur(20px)',
                ease: "ease-in"
            }, 0.20)

            .to(communityVd, {
                duration: 0.4,
                autoAlpha: 0,
                yPercent: 100,
                ease: "ease-in"
            }, 0.20)
            .to(communityHd, {
                duration: 0.4,
                autoAlpha: 0,
                xPercent: 100,
                ease: "ease-in"
            }, 0.25)
            .to(communityContent, {
                visibility: 'hidden',
            }, 0.75);

    const communityBgInTl = gsap.timeline({ paused: true });

        communityBgInTl
            .to(communityBg, {
                duration: 1.2,
                autoAlpha: 1,
                ease: "ease-2"
            }, 0)
            .to(communityBgStrokeWrapper, {
                duration: 1.2,
                right: "0%",
                ease: "ease-2"
            }, 0)
            .to(communityBgStrokes, {
                duration: 1.2,
                marginRight: "-40.425rem",
                ease: "ease-2"
            }, 0)

    const communityBgOutTl = gsap.timeline({ paused: true });

        communityBgOutTl
            .to(communityBg, {
                duration: 1.2,
                autoAlpha: 0,
                ease: "ease-2"
            }, 0)
            .to(communityBgStrokeWrapper, {
                duration: 1.2,
                right: "-25%",
                ease: "ease-2"
            }, 0)
            .to(communityBgStrokes, {
                duration: 1.2,
                marginRight: "-44.5rem",
                ease: "ease-2"
            }, 0)

    const footerInTl = gsap.timeline({ paused: true });

        footerInTl
            .to(footerContent, {
                duration: 0.6,
                yPercent: 0,
                y: 0,
                ease: "ease"
            }, 0)
            .to(communityContent, {
                duration: 0.6,
                height: `calc(100vh - ${footerContent.offsetHeight}px)`,
                bottom: `${footerContent.offsetHeight}px`,
                ease: "ease"
            }, 0)
            .to(footerLogo, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.1)
            .to(footerCopy, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                ease: "ease"
            }, 0.15)
            .to(footerLinks, {
                duration: 0.6,
                autoAlpha: 1,
                y: 0,
                filter: 'blur(0px)',
                stagger: 0.1,
                ease: "ease"
            }, 0.2);
    
    const footerOutTl = gsap.timeline({ paused: true });

        footerOutTl
            .to(footerLinks, {
                duration: 0.6,
                autoAlpha: 0,
                y: 20,
                filter: 'blur(20px)',
                ease: "ease"
            }, 0)
            .to(footerCopy, {
                duration: 0.6,
                autoAlpha: 0,
                y: 20,
                filter: 'blur(20px)',
                ease: "ease"
            }, 0)
            .to(footerLogo, {
                duration: 0.6,
                autoAlpha: 0,
                y: 20,
                filter: 'blur(20px)',
                ease: "ease"
            }, 0)
            .to(footerContent, {
                duration: 0.6,
                yPercent: 100,
                y: 1,
                ease: "ease"
            }, 0)
            .to(communityContent, {
                duration: 0.6,
                height: `100vh`,
                bottom: `0%`,
                ease: "ease"
            }, 0);



    // -----------------------------
    // SECTION ROUTER
    // -----------------------------
    const sections = ['hero', 'mint', 'earn', 'trade', 'built', 'community', 'footer'];
    let currentSection = 'hero';
    let isAnimating = false;
    let lastScrollTime = 0;
    const scrollDebounce = 1000;

    const goToSection = (sectionName) => {
        const now = Date.now();
        if (now - lastScrollTime < scrollDebounce) {
            return;
        }
        if (isAnimating || currentSection === sectionName) {
            return;
        }

        const previousSection = currentSection;
        lastScrollTime = now;
        isAnimating = true;
        currentSection = sectionName;


        // UI timelines
        if (sectionName === 'hero') {
        if (previousSection === 'mint') {
            mintOutTl.restart();
            mintNavOutTl.restart();
            resetHeroStates();
            heroVideoXPercentInTl.restart();
            gsap.delayedCall(1, () => heroInTl.restart());
            playOnce("mintToHero", "heroLoop");
        } else {
            resetPreloadStates();
            preloadTl.restart();
            playLoop("heroLoop");
        }
        } else if (sectionName === 'mint') {
        if (previousSection === 'hero') {
            heroOutTl.restart();
            resetMintStates();
            mintNavInTl.restart();
            mintAnimTl.restart();
            gsap.delayedCall(1.5, () => mintInTl.restart());
            playOnce("heroToMint", "mintLoop");
        } else if (previousSection === 'earn') {
            earnOutTl.restart();
            resetMintStates();
            playOnce("earnToMint", "mintLoop");
            gsap.delayedCall(1.5, () => mintInTl.restart());
        } else {
            playLoop("mintLoop");
        }

        } else if (sectionName === 'earn') {
        if (previousSection === 'mint') {
            mintOutTl.restart();
            resetEarnStates();
            gsap.delayedCall(1, () => earnInTl.restart());
            playOnce("mintToEarn", "earnLoop");
        } else if (previousSection === 'trade') {
            tradeOutTl.restart();
            resetEarnStates();
            gsap.delayedCall(1, () => earnInTl.restart());
            playOnce("tradeToEarn", "earnLoop");
        } else {
            playLoop("earnLoop");
        }

        } else if (sectionName === 'trade') {
        if (previousSection === 'earn') {
            earnOutTl.restart();
            resetTradeStates();
            gsap.delayedCall(1, () => tradeInTl.restart());
            playOnce("earnToTrade", "tradeLoop");
        } else if (previousSection === 'built') {
            builtOutTl.restart();
            gsap.delayedCall(0.25, () => builtBgOutTl.restart());
            //builtBgOutTl.restart();
            builtNavOutTl.restart();
            resetTradeStates();
            gsap.delayedCall(0.5, () => heroBgInTl.restart());
            gsap.delayedCall(2, () => tradeInTl.restart());
            gsap.delayedCall(1, () => playOnce("builtToTrade", "tradeLoop"));
        } else {
            playLoop("tradeLoop");
        }

        } else if (sectionName === 'built') {
        if (previousSection === 'trade') {
            tradeOutTl.restart();
            gsap.delayedCall(1, () => heroBgOutTl.restart());
            resetBuiltStates();
            gsap.delayedCall(1, () => builtNavInTl.restart());
            gsap.delayedCall(1.25, () => builtBgInTl.restart());
            gsap.delayedCall(1.5, () => builtInTl.restart());
            playOnce("tradeToBuilt");
        } else if (previousSection === 'community') {
            communityOutTl.restart();
            gsap.delayedCall(0.3, () => communityBgOutTl.restart());
            resetBuiltStates();
            gsap.delayedCall(1.6, () => builtInTl.restart());
            gsap.delayedCall(1.2, () => builtBgInTl.restart());
        }
        } else if (sectionName === 'community') {

        if (previousSection === 'built') {
            builtOutTl.restart();
            gsap.delayedCall(0.25, () => builtBgOutTl.restart());
            resetCommunityStates();
            gsap.delayedCall(0.75, () => communityBgInTl.restart());
            gsap.delayedCall(1.25, () => communityInTl.restart());
        } else if (previousSection === 'footer') {
            footerOutTl.restart();
        }
        } else if (sectionName === 'footer') {

        if (previousSection === 'community') {
            footerInTl.restart();
        }
        }

        gsap.to(window, {
        duration: 0.6,
        ease: "ease",
        scrollTo: `#${sectionName}`,
        onComplete: () => { 
            isAnimating = false; 
        }
        });
    };

    // Create Observer for scrolling
    const observer = Observer.create({
        target: window,
        type: "wheel,touch,scroll,pointer",
        onUp: () => {
        const idx = sections.indexOf(currentSection);
        if (idx > 0) goToSection(sections[idx - 1]);
        },
        onDown: () => {
        const idx = sections.indexOf(currentSection);
        if (idx < sections.length - 1) goToSection(sections[idx + 1]);
        },
        tolerance: 50,
        preventDefault: true
    });

    // -----------------------------
    // STARTUP (force hero)
    // -----------------------------
    currentSection = 'hero';
    isAnimating = false;

     // Visible hero only
     gsap.set([mintContent, earnContent, tradeContent, builtContent, communityContent], { visibility: 'hidden' });
     gsap.set(heroContent, { visibility: 'visible' });

    resetPreloadStates();

    // Start the preload animation and video
    preloadTl.play();
    gsap.delayedCall(1, () => playOnce("preload", "heroLoop")); // preloader → hero loop

    gsap.set(window, { scrollTo: 0 });
    
    // ==============================
    // Shared helper functions
    // ==============================

    // Calculate shift distance based on padding + direction
function getShift(container, textEl, direction = "left") {
    const cs = getComputedStyle(container);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const w = container.clientWidth;
    const textW = textEl.offsetWidth;
  
    return direction === "left"
      ? padL - (w - padR - textW)   // move left
      : (w - padR - textW) - padL;  // move right
  }
  
  // Helper to create hover timeline for a button element
  function createHoverTl(el) {
    const text = el.querySelector(".button-text") || el.querySelector("#explore-button-label") || el.querySelector("#menu-button-label");
    const leftDot  = el.querySelector(".dot.is-left");
    const rightDot = el.querySelector(".dot.is-right");
    const icon = el.querySelector(".menu-icon");

    const hoverTl = gsap.timeline({ paused: true });

    if (text) {
      const shiftX = getShift(el, text, "left");
      hoverTl.to(text, { 
        x: shiftX, 
        duration: 0.4, 
        overwrite: "auto", 
        ease: "ease" 
      }, 0);
      
      
    }
    
    if (leftDot)  hoverTl.to(leftDot,  { x: "-2rem", duration: 0.4, ease: "ease" }, 0);
    if (rightDot) hoverTl.to(rightDot, { x: "-2rem", duration: 0.4, ease: "ease" }, 0);
    if (icon) hoverTl.to(icon, { x: "2rem", duration: 0.4, ease: "ease" }, 0);

    return hoverTl;
  }

  // Icon buttons hover
    gsap.utils.toArray(".button.is-icon, .button.is-secondary.is-icon").forEach(el => {
        const hoverTl = createHoverTl(el);
        
        el.addEventListener("mouseenter", () => {
            hoverTl.play();
            const labelEl = el.querySelector(".button-text");
            console.log(labelEl && labelEl.textContent); // <-- THIS
            
            gsap.to(labelEl, {   
                duration: 0.4, 
                scrambleText: {
                  text: labelEl.textContent,
                  chars: textScramble,
                  speed: 0.2,
                  revealDelay: 0.1,
                  delimiter: " ",
                  tweenLength: false,
                },
                ease: "ease" 
              }, 0);
        });
        el.addEventListener("mouseleave", () => {
            hoverTl.reverse();
        });
    });

    // =========================
    // #explore-button (right)
    // =========================
    if (exploreButton) {
        const exploreHoverTl = createHoverTl(exploreButton);
        
        exploreButton.addEventListener("mouseenter", () => {
            exploreHoverTl.play();
        });
        exploreButton.addEventListener("mouseleave", () => {
            exploreHoverTl.reverse();
        });
    }

    // =========================
    // #menu-button (right)
    // =========================
    if (menuButton) {
        const menuHoverTl = createHoverTl(menuButton);
        
        menuButton.addEventListener("mouseenter", () => {
            menuHoverTl.play();
        });
        menuButton.addEventListener("mouseleave", () => {
            menuHoverTl.reverse();
        });
    }
  
    

    // Click → go to MINT
    if (exploreButton) {
        const toMint = (e) => { e?.preventDefault(); goToSection('mint'); };

        exploreButton.addEventListener('click', toMint);

        // keyboard access (Enter/Space)
        exploreButton.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toMint(); }
        });
    }


    // -----------------------------
    // CLEANUP
    // -----------------------------
    const cleanup = () => {
        heroTitleSplit?.revert();
        mintTitleSplit?.revert();
        earnTitleSplit?.revert();
        tradeTitleSplit?.revert();
        builtTitleSplit?.revert();
        built1TitleSplit?.revert();
        built2TitleSplit?.revert();
        built3TitleSplit?.revert();
        built1CopySplit?.revert();
        built2CopySplit?.revert();
        built3CopySplit?.revert();
        earnCopyLeftSplit?.revert();
        earnCopyRightSplit?.revert();
        tradeCopyLeftSplit?.revert();
        tradeCopyRightSplit?.revert();
        mintCopyLeftSplit?.revert();
        mintCopyRightSplit?.revert();
        communityTitleSplit?.revert();
        communityCopySplit?.revert();
        communityPartnerLabelSplit?.revert();
        communityInvestorLabelSplit?.revert();

        preloadTl.kill(); heroOutTl.kill();
        mintInTl.kill(); mintOutTl.kill(); mintAnimTl.kill(); mintNavInTl.kill(); mintNavOutTl.kill();
        earnInTl.kill(); earnOutTl.kill();
        tradeInTl.kill(); tradeOutTl.kill();
        builtInTl.kill(); builtOutTl.kill(); builtNavInTl.kill(); builtNavOutTl.kill();
        communityInTl.kill(); communityOutTl.kill();
        footerInTl.kill(); footerOutTl.kill();
        heroBgInTl.kill(); heroBgOutTl.kill();

        observer.kill();
    };

    return cleanup;
});
