/**
 * The words of choosing which session a comment goes to: each step, each refusal, the empty list. In one list and with
 * no page in it, so that the card a world draws in a headset can say the same. The kit has none of these yet.
 */
export const CHOOSE = {
  title: "Send to an agent",
  close: "Close",
  /** Over a world, what closing means: with sessions to choose from, and with none. */
  stays: "If you don’t choose, it waits in BitAgents.",
  waits: "It waits in BitAgents.",
  /** After either: a guest's, or one this device couldn't keep. */
  fleeting: "Kept only while this page is open.",
  /** A session that went away while the list stood there. */
  away: "Can’t be sent to just now",
  none: "No session takes a message just now. Is your computer on?",
  guest: "Sign in to send it.",
  /** On the button for it. */
  signIn: "Sign in",
  /** Signed in, and going about as a guest by their own choice. */
  asGuest: "You’re going as a guest. Go by your name to send it.",
  allow: "Open BitAgents once and press Allow. Then it can go from here.",
  noComputer: "No computer added yet. Add one in BitAgents.",
  asking: "Asking your computers…",
  gone: "It’s no longer waiting.",
  already: "This one was sent already.",
} as const;

/** What stands there for a moment once it has gone. `said`: how the sending ended (comments-desk.ts). */
export const wentTo = (said: string, session: string): string =>
  said === "Sent" || said.startsWith("Sent. ") ? `Sent to ${session}${said.slice(4)}` : said === "Waiting its turn" ? `Waiting its turn in ${session}` : said || CHOOSE.gone;

/** Why there is no session to choose, the nearest reason first. */
export function noneWords(o: { signedIn: boolean; asGuest?: boolean; allowed: boolean; computers: readonly { answered: boolean; silent: boolean }[] }): string {
  if (o.asGuest) return CHOOSE.asGuest;
  if (!o.signedIn) return CHOOSE.guest;
  if (!o.allowed) return CHOOSE.allow;
  if (!o.computers.length) return CHOOSE.noComputer;
  return o.computers.some((c) => !c.answered && !c.silent) ? CHOOSE.asking : CHOOSE.none;
}
