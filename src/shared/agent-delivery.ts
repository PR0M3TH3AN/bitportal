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

export function deliveryLabel(line: AgentLine) {
  if (line.sent==="steered" || line.via==="steered") return "Steered";
  if (line.sent==="queued") return "Queued on your computer";
  if (line.sent==="delivered") return line.replied ? "" : "Delivered to its inbox";
  if (line.sent==="accepted") return "Queue accepted · awaiting confirmation";
  if (line.via==="queued") return line.who==="user" ? "Delivered from queue" : "Queued";
  if (line.steering && line.delivery==="failed") return "Steer failed";
  if (line.steering && line.delivery==="unknown") return "Steer unconfirmed";
  if (line.steering && line.sent==="waiting") return "Steer · awaiting confirmation";
  return "";
}
