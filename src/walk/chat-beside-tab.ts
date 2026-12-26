// "Chat" and "Post" on the menu's bar in a headset, pressed while the BitAgents tab is up. That tab fills the menu with
// a page of its own, and the kit stands no chat beside such a page: the press did nothing anybody could see. The menu
// goes to its Room tab, and the chat stands beside that.

export interface ChatBesideTab {
  /** The tab that is up fills the menu with a page of its own. */
  filled(): boolean;
  /** The side of the chat that is seen beside the menu now, or "". */
  seen(): string;
  signal(name: string): void;
}

const SIDES: Readonly<Record<string, string>> = { "toggle:chat": "room", "toggle:feed": "feed" };

/** Told every signal of the menu's, after the kit's own menu has heard it. */
export function chatBesideTab(o: ChatBesideTab): (name: string) => void {
  return (name) => {
    const side = SIDES[name];
    if (!side || !o.filled()) return;
    o.signal("show:room");
    if (o.filled()) return;
    // The kit draws the chat as it is asked for, and not as the tab changes: what is seen is only known after asking.
    // Asked again it is up, or it was up unseen behind that tab and is now put away: then once more.
    o.signal(name);
    if (o.seen() !== side) o.signal(name);
  };
}
