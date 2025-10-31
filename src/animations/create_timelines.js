import { createHeroTimelines } from './timelines/hero_timelines.js';
import { createMintTimelines } from './timelines/mint_timelines.js';
import { createEarnTimelines } from './timelines/earn_timelines.js';
import { createTradeTimelines } from './timelines/trade_timelines.js';
import { createBuiltTimelines } from './timelines/built_timelines.js';
import { createCommunityTimelines } from './timelines/community_timelines.js';
import { createFooterTimelines } from './timelines/footer_timelines.js';

export const createTimelines = ({ gsap, elements, splits }) => {
  const hero = createHeroTimelines({ gsap, elements, splits });
  const mint = createMintTimelines({ gsap, elements, splits });
  const earn = createEarnTimelines({ gsap, elements, splits });
  const trade = createTradeTimelines({ gsap, elements, splits });
  const built = createBuiltTimelines({ gsap, elements, splits });
  const community = createCommunityTimelines({ gsap, elements, splits });
  const footer = createFooterTimelines({ gsap, elements });

  return {
    ...hero,
    ...mint,
    ...earn,
    ...trade,
    ...built,
    ...community,
    ...footer,
  };
};

