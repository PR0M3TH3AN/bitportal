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
  /** The file that stands in the way, by its name inside the folder; "" where the computer didn't say. */
  file: string;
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
    file: plainWords(c.file, 200),
    session: plainWords(c.session, 40),
  };
}

/** What stands above the box once they chose the other AI, before Send and never after. `to` answers next. The second
 *  one, on where their words go, is always in sight. */
export function beforeWords(l: Leaves, to: Kind): string[] {
  const next = nameOf(to), now = nameOf(otherOf(to));
  return [
    l.back ? `${next} goes on, and is told what ${now} did.${l.folder === "copy" ? " Its work comes along." : ""}`
      : `${next} goes on from here, ${l.folder === "same" ? "in the same folder." : "in a copy of your folder, unsaved work included."}`,
    `This chat, and the files ${next} opens, go to ${companyOf(to)}.`,
  ];
}
/** The rest, behind "More". */
export function moreWords(l: Leaves, to: Kind): string[] {
  if (!l.ok) return whyMore(l, to);
  if (l.back) return [];
  const next = nameOf(to);
  return [
    `Its first answer takes longer: it reads this chat first.`,
    ...(l.folder === "same" ? [] : [
      ...(l.because === "claude-app" ? ["The Claude app still has this chat open, so it’s a copy."] : []),
      COPY + (l.installs ? ` ${next} may have to install things first.` : ""),
    ]),
  ];
}
const COPY = "Files like .env and installed programs aren’t in the copy.";

/** While it is under way. */
export const stepWords = {
  checking: (to: Kind) => `Checking how ${nameOf(to)} can go on here…`,
  noCheck: (to: Kind) => `Your computer didn’t answer, so ${nameOf(to)} can’t go on yet. Choose it again to try once more.`,
  sent: (to: Kind) => `${nameOf(to)} is taking over. This can take two minutes.`,
  /** Only once their message is kept on this device and their computer has answered this press: until then it may
   *  not have left yet, and a phone put away would hold it back. */
  close: "You can close this page.",
  looking: (to: Kind) => `Checking whether ${nameOf(to)} has started…`,
  silent: "Your computer isn’t answering. Nothing starts twice.",
  files: (to: Kind, picture: boolean) => `Send the ${picture ? "picture" : "files"} after ${nameOf(to)} has started.`,
};
/** Where the one that answers now stopped for lack of allowance. `until`: a time of day, "" where it isn't known. */
export const outWords = (now: Kind, until: string): string => `${nameOf(now)} has no allowance left${until ? ` until ${until}` : ""}.`;

/** After a press on Send that was held (agents-hold.ts). */
export const heldWords = (now: Kind, until: string): string => `${nameOf(now)} can’t answer until ${until}. ${stillInBox}`;
/** A turn that was refused for want of allowance. `kept`: the message was found in the chat's own record. */
export const refusedWords = (now: Kind, kept: boolean): string =>
  outWords(now, "") + (kept ? " Your message is in the chat, but nobody has answered it yet." : "");

/** The line in the chat where it changed. Its time stands beside it, as with every line. */
export const tookOver = (to: Kind, copy: boolean | undefined, back: boolean): string =>
  back ? `${nameOf(to)} is back · it was told what ${nameOf(otherOf(to))} did` :
    `${nameOf(to)} took over${copy ? " · in a copy" : ""}`;
/** What that line opens to, where it was a copy. */
export const copyMore = (to: Kind): string =>
  `${nameOf(to)} works in a copy of your folder. When ${nameOf(otherOf(to))} goes on, ${nameOf(to)}’s work comes into your folder. If that can’t be done, you’re told. ${COPY}`;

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

/** What "Ask Codex to rename it" puts in the box. They read it and press Send themselves. */
export const renameText = (file: string): string =>
  `Please rename the file ${file}. My original folder already has a file of that name, which git leaves alone. Change what refers to it too.`;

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
  /** Where the other one can't take over: they lose nothing by going on as it is. */
  goOn: (now: Kind) => `Go on with ${nameOf(now)}`,
  let: (to: Kind) => `Let ${nameOf(to)} go on`,
  anyway: "Send anyway",
  rename: (now: Kind) => `Ask ${nameOf(now)} to rename it`,
  more: "More",
  less: "Less",
  answers: (now: Kind) => `${nameOf(now)} answers · Change`,
  next: (to: Kind) => `${nameOf(to)} answers next · Undo`,
};

/** Why it can't go on, or didn't. The computer's own words stay where the reason isn't one of these. */
export function whyWords(c: { why: string; file?: string }, to: Kind): string {
  const next = nameOf(to), now = nameOf(otherOf(to));
  const known: Record<string, string> = {
    moved: `${next} already goes on with this chat.`,
    off: "Changing the AI is turned off on this computer.",
    "no-git": `${next} can’t go on here while ${now}’s chat is open on your computer. Close it there first.`,
    "no-commit": "Nothing is saved in this folder’s git yet, so no copy can be made of it. Save a first commit there.",
    "no-folder": "The folder isn’t there any more.",
    "not-allowed": "This computer doesn’t let a chat start in this folder.",
    midway: `${now} stopped in the middle of joining two versions. That has to be finished on your computer first.`,
    "inner-repository": "Another git project inside this folder has unsaved work. Save it there first.",
    "too-large": "The unsaved files are too large for a copy.",
    builds: `This chat builds in a world, and only ${now} can do that.`,
    unreadable: "This folder can’t be read right now.",
    changing: "Files are changing right now. Try again in a moment.",
    both: `Files were changed in both places, so ${next} can’t simply take over. Nothing is lost.`,
    "in-the-way": `${now} made a file that ${next}’s folder already has${c.file ? `: ${c.file}` : ""}. Neither was touched.`,
    working: `${now} is still working. Try again when it is done.`,
    "old-working": `${next} is still working in its own chat. Try again when it is done.`,
    "old-open": `${next}’s chat is open on your computer. Close it there first. Not at your computer? Go on with ${now} here.`,
    others: "Another chat is working in that folder. Try again when it is done.",
    unknown: `Your computer can’t tell right now whether ${next}’s chat is open. Try again in a moment.`,
    "it didn't begin": `${next} didn’t start. Nothing was changed.`,
    "not-arrived": "It didn’t reach your computer. Nothing was started.",
  };
  return known[c.why] ?? (c.why ? `${next} can’t go on here: ${c.why}` : `${next} can’t go on here.`);
}

/** What stands behind "More" for such a reason. */
export function whyMore(c: { why: string; branch?: string }, to: Kind): string[] {
  const now = nameOf(otherOf(to));
  if (c.why === "no-git") return ["This folder isn’t kept with git, so no copy can be made of it."];
  return (c.why === "both" || c.why === "in-the-way") && c.branch ? [`${now}’s work is in its copy of the folder, on the branch ${c.branch}.`] : [];
}
/** Whether it's up to them to go on as it is: nothing they could wait for. */
export const staysSo = (why: string): boolean => why === "both" || why === "in-the-way" || why === "old-open";

/** The first turn ended badly. `free`: nothing was changed, and the old chat goes on as if nothing had been.
 *  `until`: "at 18:30" or "from Sunday, 18:30", where an allowance comes back by itself. `credits`: where only those are used up. */
export function endedWords(c: { why: string; says?: string; free: boolean; back?: boolean; until?: string; credits?: boolean }, to: Kind): string {
  const next = nameOf(to), out = c.why === "no-allowance", known = out && (!!c.until || !!c.credits);
  // Sending again helps only where nothing else is missing.
  const first = c.back ? out ? `${next} is back, but ${c.credits && !c.until ? "is out of credits" : "has no allowance left"}.${c.until ? ` It can go on ${c.until}.` : ""}`
      : c.why === "signed-out" ? `${next} is back, but signed out on your computer. Sign it in there to go on.`
      : `${next} is back, but its first turn ended early. Send again to go on.`
    : (out ? c.until ? `${next} can go on ${c.until}.` : c.credits ? `${next} is out of credits.` : outWords(to, "")
      : c.why === "signed-out" ? `${next} is signed out on your computer. Sign it in there to go on.`
      : c.free ? `${next} stopped before it did anything.` : `${next}’s first turn ended early.`)
      + (c.free ? ` Your chat with ${nameOf(otherOf(to))} is as it was.` : " What it did so far is kept.");
  // Codex says "Add credits" also where its allowance comes back by itself: beside the hour that would mislead.
  return c.says && !known ? `${first} ${next} says: “${c.says}”` : first;
}
/** The same where the one that answers now has run out too: its own line, with its time, stands below. "" where the
 *  other one's hour or its credits say more. */
export const eitherWords = (c: { why: string; says?: string; until?: string; credits?: boolean }, to: Kind): string =>
  c.why !== "no-allowance" || c.until || c.credits ? "" : `${nameOf(to)} has no allowance left either.${c.says ? ` ${nameOf(to)} says: “${c.says}”` : ""}`;
/** Beside it, where their words really are in the box again. */
export const stillInBox = "Your message is still in the box.";
/** Where it had no room beside what they have written since. */
export const waitsForBox = "Your earlier message is kept. Together they’re too long, so it comes back when the box is empty.";
/** What opens there and shuts again, with its arrow beside the word. */
export const moreLabel = (open: boolean): string => (open ? "▾ More" : "▸ More");
/** What is still theirs to send in a box whose words have gone: nothing, or what they wrote below them since. */
export const besidesSent = (box: string, sent: string): string => !sent ? box : box === sent ? "" : box.startsWith(sent + "\n") ? box.slice(sent.length).trimStart() : box;
/** Words that come back stand above what was written since. Where that still begins with them, they are there already. */
export const backAbove = (words: string, now: string): string =>
  !now.trim() ? words : now === words || now.startsWith(words) ? now : words + "\n\n" + now;
