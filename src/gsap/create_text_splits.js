const createSplit = (SplitText, selector, config) => {
  if (!document.querySelector(selector)) {
    return null;
  }

  return SplitText.create(selector, config);
};

export const createTextSplits = (SplitText) => {
  const splits = {
    heroTitle: createSplit(SplitText, '#hero-title', { type: 'chars' }),
    mintTitle: createSplit(SplitText, '#mint-title', { type: 'chars' }),
    earnTitle: createSplit(SplitText, '#earn-title', { type: 'chars' }),
    tradeTitle: createSplit(SplitText, '#trade-title', { type: 'chars' }),
    mintCopyLeft: createSplit(SplitText, '#mint-copy-left', { type: 'words' }),
    mintCopyRight: createSplit(SplitText, '#mint-copy-right', { type: 'words' }),
    earnCopyLeft: createSplit(SplitText, '#earn-copy-left', { type: 'words' }),
    earnCopyRight: createSplit(SplitText, '#earn-copy-right', { type: 'words' }),
    tradeCopyLeft: createSplit(SplitText, '#trade-copy-left', { type: 'words' }),
    tradeCopyRight: createSplit(SplitText, '#trade-copy-right', { type: 'words' }),
    communityTitle: createSplit(SplitText, '#community-title', { type: 'chars' }),
    communityCopy: createSplit(SplitText, '#community-copy', { type: 'words' }),
    partnerLabel: createSplit(SplitText, '#partner-label', { type: 'chars' }),
    investorLabel: createSplit(SplitText, '#investor-label', { type: 'chars' }),
    builtTitle: createSplit(SplitText, '#built-title', { type: 'chars' }),
    built1Title: createSplit(SplitText, '#built-1-title', { type: 'chars' }),
    built2Title: createSplit(SplitText, '#built-2-title', { type: 'chars' }),
    built3Title: createSplit(SplitText, '#built-3-title', { type: 'chars' }),
    built1Copy: createSplit(SplitText, '#built-1-copy', { type: 'words' }),
    built2Copy: createSplit(SplitText, '#built-2-copy', { type: 'words' }),
    built3Copy: createSplit(SplitText, '#built-3-copy', { type: 'words' }),
  };

  const revertAll = () => {
    Object.values(splits).forEach((split) => {
      split?.revert();
    });
  };

  return { splits, revertAll };
};

