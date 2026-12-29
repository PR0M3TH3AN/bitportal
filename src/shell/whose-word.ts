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
 * A page's word as this page and the menu take it. `again` (the same page, somewhere else: the room's, between the room
 * and Cyberspace) stands only where it `isSo`: a page of ours whose document is the very one that spoke last. Of any
 * other it is taken out, and the word is a new page's.
 */
export function believed(e: MessageEvent, isSo: boolean): MessageEvent {
  const said = e.data as { nswp?: unknown; again?: unknown } | null;
  if (!said || typeof said !== "object" || said.nswp !== "here" || said.again === undefined) return e;
  if (said.again === true && isSo) return e;
  const { again: _, ...rest } = said;
  return new MessageEvent("message", { data: rest, origin: e.origin, source: e.source });
}
