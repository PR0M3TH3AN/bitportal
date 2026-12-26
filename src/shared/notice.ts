/**
 * The notice that this is an early prototype.
 *
 * The owner, 2026-11-21: "a pop-up modal saying that this is early in
 * dvelopment and is a prototype only. Not ready for a ton of users. And many
 * features that are planned have not been fully developed or proven at
 * scale." (NSWP `docs/backlog/landing-04-prototype-notice.md`.)
 *
 * A visitor is told once, as they arrive, and goes on with one press. This
 * browser remembers that they were told, for a good while, and nothing else:
 * it is not a setting, it is kept with nobody's profile, and nothing is sent
 * anywhere. It is shown where someone arrives (the landing page, the room)
 * and never in the middle of a visit: not on the Airlock, not to someone
 * coming home from a world, and never over a headset session, which a page
 * can't be seen from anyway.
 */
import { SHARE, type UsageWords } from "./usage-words.js";

const KEY = "bitportal:told-prototype";
/** How long someone who has been told is not told again: ninety days. */
export const TOLD_FOR = 90 * 24 * 60 * 60 * 1000;

export const NOTICE = {
  title: "This is an early prototype",
  words: [
    "BitPortal is early in development, and a prototype only. It isn't ready for a lot of people at once.",
    "Many of the features planned for it aren't fully built yet, or proven at scale.",
  ],
  go: "Go on",
} as const;

type Store = Pick<Storage, "getItem" | "setItem">;
const store = (): Store | null => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

/** Whether this browser was told within the last good while. A browser that keeps nothing was never told. */
export function toldLately(now = Date.now(), kept: Store | null = store()): boolean {
  try {
    const at = Number(kept?.getItem(KEY));
    // A time that hasn't come yet was never written by this page: not believed.
    return Number.isFinite(at) && at > 0 && at <= now && now - at < TOLD_FOR;
  } catch {
    return false;
  }
}

export function rememberTold(now = Date.now(), kept: Store | null = store()): void {
  try {
    kept?.setItem(KEY, String(now));
  } catch {
    /* a browser that keeps nothing is told again next time */
  }
}

export interface NoticeOptions {
  /** They are in the middle of a visit (coming home from a world, say): nothing is shown, whatever this browser remembers. */
  midVisit?: boolean;
  /** Larger things to press: read on a headset's flat panel with a controller's ray. */
  large?: boolean;
  /** What BitPulse counts, where they still have to be told (shared/usage.ts, `usageWords`): said in the same sheet. */
  usage?: UsageWords | null;
  /** The switch, bound by the page: with it BitPulse's shorter words are enough, the whole text one press away. */
  box?: HTMLInputElement;
}

/** Where the choice is, after the words on counting. */
export const MANAGE = "Manage sharing in lobby Settings or the View menu.";
export const MANAGE_IN_MENU = "You can switch this off here, or later in the menu, under View.";

/** Asked for by the address, which is how it is looked at. */
const askedFor = (): boolean => new URLSearchParams(location.search).get("notice") === "1";

/** Whether `prototypeNotice` would tell them now, so that a page can fetch the words on counting first. */
export const noticeDue = (): boolean => askedFor() || !(toldLately() || navigator.webdriver);

/** The press that opens the whole text under the shorter words. */
export const WHOLE = "Everything it may count";

/** The whole text, closed until it is pressed, and opened where it stands. */
function wholeText(...text: string[]): HTMLDetailsElement {
  const whole = document.createElement("details");
  whole.className = "more";
  const press = Object.assign(document.createElement("summary"), { textContent: WHOLE });
  whole.append(press, ...text.map(para));
  // On a small screen it opens behind the sheet's foot: its first words come up to be read.
  whole.addEventListener("toggle", () => {
    if (whole.open) whole.scrollIntoView({ block: "start" });
  });
  return whole;
}

const para = (text: string): HTMLParagraphElement => Object.assign(document.createElement("p"), { textContent: text });

/**
 * A sheet over the page with one thing to press. `done` runs once, however it is put away. `short`: said in place of the
 * last words on counting (`counting`, after `words`), which then stand whole under a press of their own.
 */
function openSheet(title: string, words: readonly string[], counting: readonly string[], large: boolean, done: () => void, choice?: HTMLElement, short?: string): void {
  const sheet = document.createElement("dialog");
  sheet.className = `sheet notice${large ? " large" : ""}${short ? " brief" : ""}`;
  sheet.setAttribute("aria-labelledby", "notice-title");
  const head = document.createElement("h2");
  head.id = "notice-title";
  head.textContent = title;
  const go = document.createElement("button");
  go.type = "button";
  go.className = "button primary";
  go.textContent = NOTICE.go;
  // At the press itself, not when the browser gets round to saying the sheet has closed.
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    done();
    sheet.remove();
  };
  go.addEventListener("click", () => {
    sheet.close();
    finish();
  });
  const own = words.map(para), all = counting.map(para), brief = short ? { said: para(short), whole: wholeText(...counting) } : null;
  sheet.append(head, ...own, ...(brief ? [brief.said, brief.whole] : all));
  // Always in sight at the sheet's lower edge, the words scrolling above it where a small phone can't show them all. The
  // choice stands there too: scrolled out of sight, nobody pressing Go on would know there was one.
  const foot = document.createElement("div");
  foot.className = "notice-foot";
  if (choice) foot.append(choice);
  foot.append(go);
  sheet.append(foot);
  // However it is put away (the button, Escape, a headset's back), they have been told.
  sheet.addEventListener("close", finish);
  document.body.append(sheet);
  sheet.showModal();
  // From its title down: focus alone would scroll a long sheet to its end, its first words out of sight.
  go.focus({ preventScroll: true });
  sheet.scrollTop = 0;
  // Short words are enough only where the press for the rest is in sight with them, above the foot. Where the sheet's own
  // words leave no room for that (a phone on its side), those on counting come first, right under the title: nobody
  // presses Go on with them out of sight. Where even that isn't enough (a small screen with large text) nobody would know
  // there is more: there the whole text stands in their place, and scrolls.
  const fits = (whole: HTMLElement) => whole.getBoundingClientRect().bottom <= foot.getBoundingClientRect().top;
  if (brief && !fits(brief.whole)) {
    brief.whole.after(...own);
    if (!fits(brief.whole)) {
      brief.said.replaceWith(...all);
      brief.whole.remove();
      sheet.classList.remove("brief");
    }
  }
}

function choiceOf(box: HTMLInputElement): HTMLLabelElement {
  const choice = document.createElement("label");
  choice.className = "notice-choice";
  choice.append(box, SHARE);
  return choice;
}

/**
 * What BitPulse may count, to someone told about the prototype before these words were written: a sheet of its own, once.
 * Only as they arrive in the lobby (the front page has a line for it: landing/later.ts), once their threads are there on the BitAgents page, or as they open
 * the menu over a world, and never over another sheet. `box`: the switch itself, bound by the page (`bindUsage`), where it has no Settings to
 * point to; `manage` then says where the same switch stays. `short`: BitPulse's shorter words first, the whole text one press
 * away in the same sheet. By its rule those are enough to have been told, where the words, that press and the switch are in
 * sight together (`openSheet` sees to it); opening the whole text answers nothing.
 */
export function usageNotice(usage: UsageWords | null, opts: { large?: boolean; manage?: string; box?: HTMLInputElement; short?: boolean } = {}): boolean {
  if (!usage || navigator.webdriver || document.querySelector("dialog[open]")) return false;
  const choice = opts.box && choiceOf(opts.box);
  openSheet("What may be counted here", [], [usage.text, opts.manage ?? MANAGE], !!opts.large, () => usage.shown(), choice, opts.short ? usage.short : undefined);
  return true;
}

/**
 * Tell the visitor, if they haven't been told lately: a sheet over the page
 * with one thing to press. Returns whether it was shown.
 *
 * A browser driven by a script is not told, so that a test of anything else
 * isn't a test of this; `?notice=1` shows it to one all the same, and to
 * anyone, which is how it is looked at.
 */
export function prototypeNotice(opts: NoticeOptions = {}): boolean {
  if (opts.midVisit || !noticeDue()) return false;
  if (document.querySelector("dialog.notice")) return false;
  // Use the existing arrival sheet on the public front page and lobby. Never interrupt a crossing.
  const counted = location.origin === "https://portal.bitblocks.network" && ["/", "/doors/"].includes(location.pathname) &&
      !location.search && !location.hash && window === window.top;
  // They are told what is counted only by a sheet that says it. The room in our own page has the words from that page.
  const inRoom = window !== window.top && !!opts.usage;
  const usage = counted || inRoom ? (opts.usage ?? null) : null;
  // What is counted is as easy to read as the rest.
  const counting = counted || inRoom ? [usage?.text ?? "BitPulse can count public visits without names or page addresses.", inRoom ? MANAGE_IN_MENU : MANAGE] : [];
  const box = usage ? opts.box : undefined;
  openSheet(NOTICE.title, NOTICE.words, counting, !!opts.large, () => {
    rememberTold();
    usage?.shown();
  }, box && choiceOf(box), box && usage?.short);
  return true;
}
