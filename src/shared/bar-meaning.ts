/** What a key of the bar does, from its words: all before a number or a colon, which only say how it stands ("Chat: 2 new"). */
export const barMeaning = (label: string): string => /^[^\d:]+/.exec(label)?.[0].trim() || label;

/** The bar's key a hand is on in a headset, and what it does now. The kit names it there `bar:act:` and the row's id. */
export function barKeyAt(on: { of: string; id: string } | null, bar: readonly { id: string; label: string }[]): { id: string; means: string } | null {
  const key = on?.of === "menu" ? bar.find((k) => on.id === `bar:act:${k.id}`) : undefined;
  return key ? { id: key.id, means: barMeaning(key.label) } : null;
}
