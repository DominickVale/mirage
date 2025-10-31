import { Observer } from 'gsap/Observer';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { CustomEase } from 'gsap/CustomEase';
import SplitText from 'gsap/SplitText';

export const registerGsapPlugins = (gsapInstance) => {
  gsapInstance.registerPlugin(
    Observer,
    ScrambleTextPlugin,
    ScrollTrigger,
    SplitText,
    TextPlugin,
    CustomEase,
    ScrollToPlugin,
  );

  return {
    Observer,
    ScrambleTextPlugin,
    ScrollTrigger,
    SplitText,
    TextPlugin,
    CustomEase,
    ScrollToPlugin,
  };
};

