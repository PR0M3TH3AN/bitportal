/** What a key of the bar does, from its words: all before a number or a colon, which only say how it stands ("Chat: 2 new"). */
export const barMeaning = (label: string): string => /^[^\d:]+/.exec(label)?.[0].trim() || label;
