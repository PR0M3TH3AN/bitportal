// Every word that somebody reads when another AI goes on with a chat (nswp-agents D415 to D417), in one plain list and
// without any page in it: the page, the menu over a world and the headset say the same.
import { plainWords } from "./agents-format.js";

export type Kind = "claude" | "codex";
export const nameOf = (kind: Kind): string => (kind === "codex" ? "Codex" : "Claude");
export const otherOf = (kind: Kind): Kind => (kind === "codex" ? "claude" : "codex");
const companyOf = (kind: Kind): string => (kind === "codex" ? "OpenAI" : "Anthropic");

/** What `leaves` said before the press. */
export interface Leaves {
  ok: boolean;
  folder: "same" | "copy" | "";
  /** It goes back to the chat it came from. */
  back: boolean;
  because: string;
  /** Files that aren't saved yet, or, on the way back, those that differ. */
  changed: number;
  installs: boolean;
  why: string;
  branch: string;
  /** Who goes on with it already, where that is why not. */
  session: string;
}
const whole = (v: unknown): number => (Number.isSafeInteger(v) && Number(v) > 0 ? Number(v) : 0);
export function readLeaves(c: Record<string, unknown>): Leaves {
  return {
    ok: c.ok === true && (c.folder === "same" || c.folder === "copy"),
    folder: c.folder === "same" || c.folder === "copy" ? c.folder : "",
    back: c.back === true,
    because: plainWords(c.because, 40),
    changed: whole(c.changed),
    installs: c.installs === true,
    why: plainWords(c.why, 300),
    branch: plainWords(c.branch, 120),
    session: plainWords(c.session, 40),
  };
}

/** What stands above the box once they chose the other AI, before Send and never after. `to` answers next. */
export function beforeWords(l: Leaves, to: Kind): string[] {
  const next = nameOf(to), now = nameOf(otherOf(to));
  if (l.back)
    return [
      `${next} goes on in its own chat, and is told what ${now} did.`,
      l.folder === "copy" ? `When you go back to ${next}, the new work comes along.` : `It is the same folder.`,
      `What was said with ${now} goes to ${companyOf(to)} too.`,
    ];
  const copy = `${next} goes on in a copy of the folder. Everything is in it, also what isn’t saved yet.`;
  return [
    `${next} answers next. It gets a short summary, your last messages and this whole chat to read, so its first answer takes longer.`,
    l.folder === "same" ? "It works in the same folder."
      : (l.because === "claude-app" ? `The Claude app still has this chat open, so ${copy}` : copy) + (l.installs ? " It may have to install things first." : ""),
    `What was said in this chat goes to ${companyOf(to)} too.`,
  ];
}

/** While it is under way. `from` had the chat until now. */
export const stepWords = {
  checking: (to: Kind) => `Checking how ${nameOf(to)} can go on here…`,
  noCheck: (to: Kind) => `Your computer didn’t answer, so ${nameOf(to)} can’t go on yet. Choose it again to try once more.`,
  sent: (to: Kind) => `${nameOf(to)} is taking over…`,
  preparing: (to: Kind) => `${nameOf(otherOf(to))} is writing down where things stand. That can take two minutes. You can close this page meanwhile.`,
  looking: (to: Kind) => `${nameOf(to)} may have started. Looking…`,
  files: (to: Kind) => `Files can’t go along with the first message. Send them once ${nameOf(to)} has started.`,
};

/** The line in the chat where it changed. */
export const tookOver = (to: Kind, copy: boolean | undefined, back: boolean): string =>
  back ? `${nameOf(to)} is back · it was told what ${nameOf(otherOf(to))} did` :
    `${nameOf(to)} took over${copy === undefined ? "" : copy ? " · in a copy of the folder" : " · same folder"}`;

/** In a headset a line is short: the same words, over as many as they need. */
export function shortLines(words: readonly string[], most = 110): string[] {
  const out: string[] = [];
  for (const w of words) {
    let line = "";
    for (const word of w.split(" ")) {
      if (line && line.length + word.length + 1 > most) out.push(line), line = word;
      else line = line ? line + " " + word : word;
    }
    if (line) out.push(line);
  }
  return out;
}

/** Buttons and the sheet. */
export const switchLabels = {
  title: "Who answers next?",
  same: "The same model as now",
  usual: "Its usual model",
  nothingYet: "Nothing starts before you press Send.",
  elsewhere: "On another computer or project…",
  close: "Close",
  stay: (now: Kind) => `Stay with ${nameOf(now)}`,
  back: (to: Kind) => `Go back to ${nameOf(to)}`,
  answers: (now: Kind) => `${nameOf(now)} answers · Change`,
  next: (to: Kind) => `${nameOf(to)} answers next · Undo`,
};

/**
 * Why it can't go on, or didn't. `began`: its first turn had started. The computer's own words stay where the reason
 * isn't one of these.
 */
export function whyWords(c: { why: string; branch?: string; back?: boolean }, to: Kind): string {
  const next = nameOf(to), now = nameOf(otherOf(to)), branch = c.branch ? ` ${now}’s work is on the branch ${c.branch}.` : "";
  const known: Record<string, string> = {
    moved: `${next} already goes on with this chat.`,
    off: "Changing the AI is turned off on this computer.",
    "no-git": `This folder isn’t kept with git, so no copy can be made of it, and ${next} can’t work in it while ${now}’s chat is open.`,
    "no-commit": "Nothing is saved in this folder’s git yet, so no copy can be made of it. Save a first commit there.",
    "no-folder": "The folder isn’t there any more.",
    "not-allowed": "This computer doesn’t let a chat start in this folder.",
    midway: "A merge is half done in this folder. Finish it first.",
    "inner-repository": "Another git project inside this folder has unsaved work. Save it there first.",
    "too-large": "The unsaved files are too large for a copy.",
    builds: `This chat builds in a world, and only ${now} can do that.`,
    unreadable: "This folder can’t be read right now.",
    changing: "Files are changing right now. Try again in a moment.",
    both: `Both have changed: ${next}’s folder, and the copy that ${now} worked in. Nothing was moved.${branch} You can go on with ${now} here.`,
    "in-the-way": `A new file of ${now}’s has the name of one that git leaves alone in ${next}’s folder, such as .env. Nothing was moved.${branch} You can go on with ${now} here.`,
    working: `${now} is still working. Try again when it is done.`,
    "old-working": `${next} is still working in its own chat. Try again when it is done.`,
    "old-open": `${next}’s chat is open on your computer. Close it there first.`,
    others: "Another chat is working in that folder. Try again when it is done.",
    unknown: `Your computer can’t tell right now whether ${next}’s chat is open. Try again in a moment.`,
    "it didn't begin": `${next} didn’t start. Nothing was changed.`,
    "not-arrived": "It didn’t reach your computer. Nothing was started.",
  };
  return known[c.why] ?? (c.why ? `${next} can’t go on here: ${c.why}` : `${next} can’t go on here.`);
}

/** The first turn ended badly. `free`: nothing was changed, and the old chat goes on as if nothing had been. */
export function endedWords(c: { why: string; says?: string; free: boolean; back?: boolean }, to: Kind): string {
  const next = nameOf(to), now = nameOf(otherOf(to));
  const cause = c.why === "no-allowance" ? "no allowance left" : c.why === "signed-out" ? "it isn’t signed in on this computer" : "";
  const first = c.back ? `${next} is back, but its first turn ended early. Send again to go on.` : c.free
    ? (cause ? `${next} couldn’t start: ${cause}.` : `${next} stopped before it did anything.`) + ` ${now}’s chat is as it was.`
    : (cause ? `${next} stopped: ${cause}.` : `${next}’s first turn ended early.`) + ` It had changed something already, so this chat stays with ${next}. You can go back to ${now}.`;
  return c.says ? `${first} ${next} says: “${c.says}”` : first;
}
