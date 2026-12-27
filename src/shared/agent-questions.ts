import type { UiAction } from "nswp-sdk/ui";
import { readInteraction, validAnswers, type AgentInteraction } from "./agents-format.js";
import type { Agents, HostAnswer } from "./agents.js";

export interface OpenQuestion {
  request: AgentInteraction;
  submit(id:string, answers:(string|number)[] | null): Promise<HostAnswer>;
}

const failed = (why: string): HostAnswer => ({ok:false, answered:false, why, content:{}});
const changed = () => failed("Request changed or expired. Check the thread again.");

// The console wraps lines at spaces only. Preserve repeated spaces and break long paths
// explicitly. Never put the request itself in a button label (the kit shortens them).
function readable(text: string) {
  return text.replace(/ {2,}/g, spaces => "\u00a0".repeat(spaces.length))
    .replace(/[^ \n]{12}(?=[^ \n])/gu, "$&\n");
}

type Target = {host:string; session:string; remote?:string};
interface Options {
  agents: Agents;
  pubkey(): string|null;
  allowed(target:Target): boolean;
  presenting(): boolean;
  now(): number;
  ask?(title:string, initial:string): Promise<string|null>;
  refresh(): void;
  say(message:string): void;
}

/** The open selection owns the draft. Invalidate even when a replacement reuses the request ID. */
export function worldQuestions(o: Options) {
  const a = o.agents;
  let serial = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let active: {target:Target; owner:string; xr:boolean; key:string; view:OpenQuestion; rows:()=>UiAction[]} | undefined;

  function pending(target: Target, owner:string) {
    const {host,session} = target;
    const s = a.session(host,session);
    const v = a.computers().find(v => v.host.pubkey === host && v.host.owner === owner);
    if (!v || v.trouble || !s || (s.kind === "claude" && s.where !== "runner") || s.remote !== target.remote ||
        !a.answer || !o.allowed(target) || o.pubkey() !== owner) return;
    const request = readInteraction(a.detail?.(host, session)?.interaction);
    return request && request.expires > o.now()/1000 ? request : undefined;
  }

  return (target:Target|null, owner:string|null) => {
    const request = target && owner && pending(target, owner);
    const xr = o.presenting();
    const provider = target && a.session(target.host,target.session)?.kind === "claude" ? "Claude" : "Codex";
    const key = JSON.stringify([provider,request]);
    if (active && active.target === target && active.owner === owner && active.xr === xr && active.key === key) return active;
    active = undefined;
    clearTimeout(timer);
    if (!target || !owner || !request) return;

    const {host, session} = target;
    const prefix = "agents-review-" + (++serial) + "-";
    const permission = request.kind === "permission";
    const choices: (string|number|undefined)[] = request.questions.map(() => undefined);
    let sending = false;
    let done = false;
    let notice = "";
    const fresh = (): boolean => active?.view === view && o.presenting() === xr &&
      JSON.stringify([a.session(host,session)?.kind === "claude" ? "Claude" : "Codex",pending(target, owner)]) === key;
    const ready = () => fresh() && !sending && !done;
    const view: OpenQuestion = {
      request,
      async submit(id, answers) {
        if (!ready() || id !== request.id) return changed();
        if (!validAnswers(request, answers)) {
          if (xr) o.say("Check all answers before sending.");
          return failed("Check all answers before sending.");
        }
        sending = true;
        if (xr) o.refresh();
        let result: HostAnswer;
        try {
          result = await a.answer!(host,session,id,answers);
        } catch {
          result = failed("No confirmation. Check the computer before trying again.");
        }
        // The client consumes a sent ID before awaiting confirmation, so the
        // review can disappear while we wait. Still report delivery in this thread.
        sending = false;
        done = true;
        notice = result.answered && result.ok ? "Response received by computer." :
          "Response not confirmed. Check the computer.";
        if (o.pubkey() === owner && o.allowed(target) && o.presenting() === xr) {
          o.say(notice);
          o.refresh();
        }
        return result;
      },
    };
    const rows = () => {
      const actions:UiAction[] = [];
      const line = (label:string) => actions.push({id:prefix + "line-" + actions.length, kind:"line", label:readable(label), act() {}});
      const button = (id:string, label:string, press:()=>void|Promise<void>, checked?:boolean) => {
        actions.push({id:prefix + id, label, tone:"primary", ...(checked !== undefined ? {on:()=>checked} : {}),
          act:() => { if (ready()) return press(); }});
      };
      line(provider + (permission ? " requests permission" : " needs your answer"));
      if (sending || done) {
        line(sending ? "Sending response…" : notice);
        return actions;
      }
      const computer = a.computers().find(v => v.host.pubkey === host);
      line([computer?.host.name, a.session(host,session)?.title].filter(Boolean).join(" · ") || provider + " thread");
      line(request.title);
      request.questions.forEach((q,i) => {
        line((permission ? "" : (i+1) + ". ") + q.text);
        q.options.forEach((text,j) => {
          if (!permission) line("Option " + (j+1) + "\n" + text);
          button(i + "-" + j, permission ? text : "Choose " + (j+1), () => {
            choices[i] = j;
            o.refresh();
          }, choices[i] === j);
        });
        if (q.free) {
          const value = choices[i];
          if (typeof value === "string") line("Your answer\n" + value);
          if (o.ask) line("Up to 300 characters on the headset keyboard.");
          if (o.ask) button("write-" + i, typeof value === "string" ? "Edit answer" : "Write answer", async () => {
            const text = await o.ask!("Answer " + (i+1), typeof value === "string" ? value : "");
            if (text === null || !ready() || choices[i] !== value) return;
            if (!text.trim() || text.length > 300) return o.say("Enter 1 to 300 characters.");
            choices[i] = text;
            o.refresh();
          }, typeof value === "string");
          else line("Write an answer from your phone or computer.");
        }
      });
      if (choices.every(x => x !== undefined)) {
        const answers = choices.slice();
        // A delayed press must not confirm an unseen selection made since this frame.
        button("confirm-" + (permission ? answers[0] : "answers"), permission ?
          (answers[0] === 0 ? "Confirm allow" : "Confirm deny") : "Send answers", async () => {
          if (answers.every((x,i) => x === choices[i])) await view.submit(request.id,answers);
        });
      }
      if (!permission) button("skip","Skip questions", async () => { await view.submit(request.id,null); });
      return actions;
    };
    timer = setTimeout(o.refresh, Math.min(2147483647, Math.max(1,request.expires*1000-o.now())));
    active = {target, owner, xr, key, view, rows};
    return active;
  };
}
