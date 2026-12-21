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
  if (s.unavailable) return "its transcript is missing on that computer";
  if (s.state === "unknown") return "its computer can’t tell what it is doing";
  if (s.kind === "claude" && s.where === "app")
    return s.state === "stopped" ? "its computer couldn’t check where it stopped" : "it isn’t taking messages yet";
  if (s.where === "cli" || s.where === "terminal") return "it’s open in a terminal";
  return "its computer is finishing a turn";
}
/** The ones that last: a turn that is finishing isn't worth a line in the list. */
export const closedToReplies = (s: AgentSession) =>
  !!cantReply(s) && (s.unavailable || s.state === "unknown" || ["app","cli","terminal"].includes(s.where));

export type MessageStep = "sent" | NonNullable<AgentLine["step"]>;
/** Where the visitor's message to a desktop session is now, or "" for any other line and for a host that doesn't say. */
export function messageStep(line: AgentLine, s?: AgentSession | null): MessageStep | "" {
  if (line.step) return line.step;
  if (line.who !== "you" || line.sent !== "waiting" || s?.kind !== "claude" || s.where !== "app") return "";
  return line.via === "queued" ? "kept" : line.delivery === "failed" || line.delivery === "unknown" ? "" : "sent";
}
/** The step in a sentence, under the message. */
export const STEP_WORDS: Record<MessageStep, string> = {
  sent: "Sent. Waiting for the computer to have it.",
  kept: "On the computer. Not read yet.",
  unheard: "Kept on the computer. This session isn’t listening now, so it will read this when it next runs.",
  read: "Read. No answer yet.",
  answered: "Read and answered.",
};
/** The step in a few words, where there is only room for a label. */
const STEP_LABEL: Record<MessageStep, string> = {
  sent: "Sent", kept: "On the computer", unheard: "Kept · session not listening", read: "Read", answered: "Answered",
};

export function deliveryLabel(line: AgentLine, s?: AgentSession | null) {
  const step = messageStep(line, s);
  if (step) return STEP_LABEL[step];
  if (line.sent==="steered" || line.via==="steered") return "Steered";
  if (line.sent==="queued") return "Queued on your computer";
  if (line.sent==="accepted" && s?.kind==="claude" && s.where==="app") return "Delivered to its inbox";
  if (line.sent==="accepted") return "Queue accepted · awaiting confirmation";
  if (line.via==="queued") return line.who==="user" ? "Delivered from queue" : "Queued";
  if (line.steering && line.delivery==="failed") return "Steer failed";
  if (line.steering && line.delivery==="unknown") return "Steer unconfirmed";
  if (line.steering && line.sent==="waiting") return "Steer · awaiting confirmation";
  return "";
}

/** No desktop session on a computer is listening (nswp-agents D360): said by the computer's name, before they write. */
export const UNHEARD = "No Claude desktop session is listening there now. Messages are kept until one next runs";
