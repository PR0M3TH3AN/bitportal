import { activeSteer } from "./agent-delivery.js";
import { allowance } from "./agent-usage.js";
import type { AgentSession, ThreadDetail } from "./agents-format.js";

interface Context {
  session: AgentSession;
  detail: ThreadDetail;
  writable: boolean;
  model?: string;
  steering?: string;
  attachment?: boolean;
  canRefreshUsage?: boolean;
}

/** Describe one paired thread's current controls. These are display hints, never
 * authority to dispatch a command. Pass the live detail, never a history row. */
export function providerCapabilities(c: Context, now: number) {
  const { session: s, detail: d } = c;
  const writable = c.writable && s.can.includes("send") && !s.unavailable;
  const models = writable && !c.steering ? [...new Set(d.models)] : [];
  const model = {
    choices: models,
    reason: !writable ? "Model selection needs a writable thread." :
      c.steering ? "Choose Queue to change models." :
      models.length ? "Choose with /model followed by a name." :
      "No model choices for this thread. Choose a model in New thread.",
  };

  // A working session alone cannot prove which turn would receive the input.
  const turn = writable && !c.attachment && !c.model ? activeSteer(s, d.steerTurn) : "";
  const steer = {
    turn,
    reason: turn ? "Steer available" :
      s.kind === "claude" ? "Claude does not offer Steer here." :
      !writable ? "Steer needs a writable thread." :
      c.attachment ? "Attachments use Queue." :
      c.model ? "Model changes use Queue." :
      s.state !== "working" ? "Steer needs a running turn." :
      "The runner has not confirmed a steerable turn.",
  };

  const refresh = s.kind === "codex" && !!c.canRefreshUsage;
  const usage = {
    ...allowance(d.usage, now),
    refresh,
    reason: refresh ? "Check again with /usage refresh." :
      "Usage updates when the provider reports its limits.",
  };

  // Never derive an approval from a transcript, an 'asks' label, or a tool step.
  // Do not expose the request ID, title, or answers in a local status command.
  const request = s.kind === "codex" && d.interaction && d.interaction.expires > now
    ? d.interaction.kind : undefined;
  const approval = {
    request,
    reason: request === "permission" ? "One command awaits review here." :
      request === "question" ? "A question awaits your answer here." :
      s.state === "asks" ? "Check your computer for the pending request." :
      "No pending request here.",
  };

  // The host sends a human-readable request step, with no child ID or lifecycle.
  const children = { available: false, reason: "Subagent status unavailable." };
  return { model, steer, usage, approval, children };
}
