/**
 * Whose word a place's `here` is. The kit's end of the menu (`portBelow`) counts the frame's loads: a `here` belongs to the
 * page that has just loaded without one, or else to the load about to come. Where a page loaded without a word (its files
 * didn't come, the frame was cleared) and the next one speaks before its own load, the kit takes that word for the page
 * before, and drops the place, its menu with it, as its own load comes.
 *
 * This page can often tell the two apart: the document in the frame isn't the one that loaded. Then the word is to be said
 * to the menu twice, and the second is the coming load's. Never where it can't be told (one stranger's page after another:
 * neither shows its document): said twice for a page that had only been slow, its name and menu would stand over the next.
 */
export function whoseWord(page: () => unknown) {
  // As the kit keeps them: a page has loaded without a word; a word has come for the load to come.
  let awaiting = false;
  let early = false;
  let loaded: unknown = null;
  let spoke: unknown = null;
  return {
    /** The frame's page has loaded. */
    load(): void {
      awaiting = !early;
      early = false;
      loaded = page();
    },
    /**
     * The page in the frame says it is still the same one, somewhere else (`again`): whether that is so. Only where its
     * document shows it, the very one that spoke last. No load is to come for that word, so nothing here changes.
     */
    stays(): boolean {
      return spoke !== null && page() === spoke;
    },
    /** That word, believed: no load is to come for it. Where the kit had let go of the place at its load, it is that load's. */
    again(): void {
      awaiting = false;
    },
    /** The page in the frame said `here`: whether the menu must hear it twice. */
    here(): boolean {
      spoke = page();
      const twice = awaiting && page() !== loaded;
      early = !awaiting || twice;
      awaiting = false;
      return twice;
    },
    /** The word that stands is of a page whose own load is still to come. */
    get early(): boolean {
      return early;
    },
  };
}

/**
 * A page's word as this page and the menu take it. `again` always means "the page that is up says where it is" (NSWP-02):
 * the room's, between the room and Cyberspace, and any page's answer to a client that asked after a load at which it let
 * go. It stands only where it `isSo` (`isUp`). Of any other it is taken out, and the word is a new page's.
 */
export function believed(e: MessageEvent, isSo: boolean): MessageEvent {
  const said = e.data as { nswp?: unknown; again?: unknown } | null;
  if (!said || typeof said !== "object" || said.nswp !== "here" || said.again === undefined) return e;
  if (said.again === true && isSo) return e;
  const { again: _, ...rest } = said;
  return new MessageEvent("message", { data: rest, origin: e.origin, source: e.source });
}

/**
 * Whether a page that says `again` is the one that is up. Of a page of ours its document shows it. Another site's can't be
 * seen: there it is the site that spoke last, with no page on its way (`awaited`) and none loaded without its word
 * (`unproven`). If another page of that same site says it, it only does itself harm: its own load is then without a word.
 */
export const isUp = (o: { ours: boolean; stays: boolean; sameSite: boolean; awaited: boolean; unproven: boolean }): boolean =>
  o.ours ? o.stays : o.sameSite && !o.awaited && !o.unproven;
