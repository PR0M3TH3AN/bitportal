import type { AgentSession } from "./agents-format.js";
import type { AgentLine } from "./agents.js";

export function activeSteer(s: AgentSession | null | undefined, turn?:string) {
  return s?.kind==="codex" && s.state==="working" && (s.where==="desktop" || s.where==="runner") &&
    s.can.includes("send") && !s.remote ? turn ?? "" : "";
}

// A live transcript alone cannot authorize a turn/steer request.
export function steerUnavailable(s: AgentSession) {
  if (s.state !== "working") return "It isn’t on a step just now.";
  return s.where === "desktop" ? "Codex on the computer has this step. Write there, or here for after it." :
    "It can’t be reached in this step. What you send goes in after it.";
}

/**
 * Why nothing can be written to it from here, in a few words, or "" when it can. Said before they write, and never as
 * something to do at a computer they may not be at.
 */
export function cantReply(s: AgentSession): string {
  if (s.can.includes("send")) return "";
  if (s.goesOn) return `${s.goesOn.kind === "codex" ? "Codex" : "Claude"} goes on with this chat`;
  if (s.unavailable) return "its transcript is missing on that computer";
  if (s.state === "unknown") return "its computer can’t tell what it is doing";
  if (s.kind === "claude" && s.where === "app")
    return s.state === "stopped" ? "its computer couldn’t check where it stopped" : "it isn’t taking messages yet";
  if (s.where === "cli" || s.where === "terminal") return "it’s open in a terminal";
  // Nothing runs there, and still its computer offers no way on: it has no record of what Codex may do in it, say.
  if (s.kind === "codex" && (s.state === "idle" || s.state === "stopped")) return "its computer can’t go on with this chat by itself";
  return "its computer is finishing a turn";
}
/** The ones that last: a turn that is finishing isn't worth a line in the list. */
export const closedToReplies = (s: AgentSession) =>
  !!cantReply(s) && (s.unavailable || s.state === "unknown" || ["app","cli","terminal"].includes(s.where));

/**
 * Whose words a message in the record is, where it wasn't sent from here. The Claude app marks each one a person typed,
 * and its computer shows another session's, a task's and the app's own as what started a turn. Anywhere else a script or
 * another agent may have begun it with the same record, so nobody is named.
 */
export const typedBy = (s: Pick<AgentSession, "kind" | "where"> | null | undefined): "You" | "Sent in" =>
  s?.kind === "claude" && s.where === "app" ? "You" : "Sent in";
/** The same for one line, by the session it stands in: where two AIs share a chat, each has a record of its own. */
export const typedIn = (line: AgentLine, s: Parameters<typeof typedBy>[0]): "You" | "Sent in" => line.typed ? "You" : typedBy(s);

/** What has to happen before a message goes on, where the person has to do something. "" where it goes on by itself. */
export const waitsFor = (line: AgentLine, computer: string) =>
  line.waitsFor === "chatgpt" ? `Codex gets this when you open this chat in ChatGPT on ${computer || "that computer"}.` : "";
/** What Codex asked for and nobody saw: refused, and why. */
export const REFUSED = {
  more: "Codex asked for more access than can be given from here, so it was refused.",
  unshown: "Codex asked for something that can’t be shown whole here, so it was refused.",
  unasked: "Codex asked for something and nobody could be asked here, so it was refused.",
  unknown: "Codex asked for something this app doesn’t know, so it was refused.",
} as const;
/** A chat ChatGPT holds, silent in the middle of a step. A long command looks the same, so it says "may". */
export const quietWords = (since: number, computer: string) =>
  `Nothing new from Codex since ${new Date(since * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}. It may be waiting for an answer in ChatGPT on ${computer || "that computer"}.`;
/** What is said after "Take back", by what its computer answered; `where` its words are now. */
export const takenBack = (r: { answered: boolean; ok: boolean; content: Record<string, unknown> }, where: string) =>
  r.ok ? "Taken back. " + where :
  r.answered && r.content.delivery !== "unknown" ? "Too late to take it back: it has gone on." : "Your computer didn’t say whether it was taken back. Look again in a moment.";

/** Where the visitor's own message is, in words: the same three everywhere, and one for doubt. */
export const STEP = { sending: "Sending…", sent: "Sent", there: "On your computer", read: "Read", unsure: "Not sure it arrived", not: "Not sent" } as const;
export type Step = keyof typeof STEP;
/** What to do about a doubt. */
export const LOOK = "Look before you send it again.";

/**
 * Where a message of theirs is, and exactly what is known, for whoever asks. Null for a line that isn't on its way: an
 * agent's, a note, one from the record alone, and one with an answer under it. "Read" only once the conversation has it.
 */
export function deliveryStep(line: AgentLine): { step: Step; exact: string } | null {
  const now = line.steering || line.via === "steered" || line.sent === "steered";
  if (line.sent === "here")
    return { step: "read", exact: now ? "It went into the step the agent was on." : "It stands in the conversation on your computer." };
  if (line.sent === "steered") return { step: "there", exact: "The agent took it into the step it is on. The conversation doesn’t show it yet." };
  if (line.sent === "queued") return { step: "there", exact: line.waitsFor ? "It waits there. The line below says for what." : "It waits its turn there." };
  if (line.sent === "accepted") return { step: "there", exact: "Your computer took it. The conversation doesn’t show it yet." };
  if (line.sent === "delivered") return line.replied ? null : { step: "there", exact: "It lies in the session’s inbox. Your computer doesn’t say when it was read." };
  if (line.sent !== "waiting") return null;
  // What the computer said comes before what this device made of the sending.
  if (line.out === "not") return { step: "not", exact: "The line below says why." };
  // Its turn began and broke off: sending it again could run it twice.
  if (line.delivery === "failed" || line.delivery === "stopped") return { step: "there", exact: "The line below says how it ended." };
  if (line.delivery === "unknown" || (line.out === "unsure" && !line.delivery)) return { step: "unsure", exact: "The line below says what is known." };
  if (line.via && (!line.delivery || line.delivery === line.via)) return { step: "there", exact: now ? "The agent took it into the step it is on. The conversation doesn’t show it yet." : "It waits its turn there." };
  if (line.via || line.delivery) return { step: "there", exact: "Your computer has it. The conversation doesn’t show it yet." };
  return line.out === "sent" ? { step: "sent", exact: "It has left here. Your computer hasn’t said yet that it has it." } : { step: "sending", exact: "It is on its way out of this device." };
}

/** Over the field, about the message just sent there, `lines[i]`: where it is by now. */
export function overField(lines: readonly AgentLine[], i: number): string {
  const line = lines[i]!, at = deliveryStep(line);
  const note = lines.slice(i + 1).reverse().find((l) => l.who === "note" && l.of && l.of === line.of);
  // What it waits for stands at the message. The computer's own line says more: why it didn't go in, say. Once it was
  // read, that is old.
  if (line.waitsFor) return "";
  if (note && at?.step !== "read") return note.text;
  return at ? STEP[at.step] + (at.step === "read" || at.step === "sending" ? "" : ". " + at.exact) : "";
}

/** Over a message of theirs: "You · Sent". One that waits on the computer and wasn't sent from here has no name: it may be another agent's. */
export function deliveryLabel(line: AgentLine): string {
  const at = deliveryStep(line);
  return !at ? "" : (line.who === "you" || line.mine || line.sent === "here" ? "You · " : "") + STEP[at.step];
}

/** It waits for an answer that can only be given at the computer: a question or plan of a Claude somebody runs there. What
 *  its own helper runs ("runner") is answered here, as Codex's is. */
export const askedThere = (s: Pick<AgentSession, "kind" | "state" | "where">) => s.kind === "claude" && s.state === "asks" && s.where !== "runner";
export const ANSWER_THERE = "Answer it at the computer.";
