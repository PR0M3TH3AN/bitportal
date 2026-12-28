import type { AgentSession } from "./agents-format.js";
import type { AgentLine } from "./agents.js";

export function activeSteer(s: AgentSession | null | undefined, turn?:string) {
  return s?.kind==="codex" && s.state==="working" && (s.where==="desktop" || s.where==="runner") &&
    s.can.includes("send") && !s.remote ? turn ?? "" : "";
}

// A live transcript alone cannot authorize a turn/steer request.
export function steerUnavailable(s: AgentSession) {
  if (s.state !== "working") return "Steer needs a running turn.";
  return s.where === "desktop" ? "Desktop owns this turn. Steer there or queue here." :
    "No confirmed active turn. Refresh or use Queue.";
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

export function deliveryLabel(line: AgentLine) {
  if (line.sent==="steered" || line.via==="steered") return "Steered";
  if (line.sent==="queued") return line.waitsFor ? "Waiting" : "Queued on your computer";
  if (line.sent==="delivered") return line.replied ? "" : "Delivered to its inbox";
  if (line.sent==="accepted") return "Queue accepted · awaiting confirmation";
  if (line.via==="queued") return line.who==="user" ? "Delivered from queue" : "Queued";
  if (line.steering && line.delivery==="failed") return "Steer failed";
  if (line.steering && line.delivery==="unknown") return "Steer unconfirmed";
  if (line.steering && line.sent==="waiting") return "Steer · awaiting confirmation";
  return "";
}
