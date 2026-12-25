/**
 * Report a world (`/report/?world=<address>`): opened by BitBrowser's "Report this world", and by anyone with the
 * address. The visitor picks a reason, and their own press signs a NIP-56 report (kind 1984) at their sign-in
 * address, sent to BitRelay and a few public relays (src/shared/report.ts). Nothing is signed or sent but at that press.
 *
 * Signing reports is asked of the sign-in address only at a visitor's first report (session.ts, `askFor("report")`),
 * so nobody else is asked to allow BitPortal again for it.
 */
import { publishBacked, queryBacked } from "nswp-sdk/ui";
import { asks, askFor, knownSignedIn, quietSigner, readSignedIn, signIn, signInHeldBack, signInHost, stillOpenWords } from "../shared/session.js";
import { loadSettings } from "../shared/settings.js";
import { buildReport, findTarget, isReason, REASONS, reportRelays, worldAddress, type ReportTarget } from "../shared/report.js";

interface ReportHooks {
  state: { ready: boolean; target: ReportTarget | null; sent: { id: string; took: number } | null };
}
const hooks: ReportHooks = { state: { ready: false, target: null, sent: null } };
(window as unknown as { __bitportalTest?: ReportHooks }).__bitportalTest = hooks;

const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const say = (words: string): void => void ($("said").textContent = words);

async function start(): Promise<void> {
  const origin = worldAddress(new URLSearchParams(location.search).get("world"));
  const host = origin ? new URL(origin).host : null;
  if (!origin || !host) {
    $("about").textContent = "There's no world to report here: this page needs a world's https address, as ?world=https://….";
    return;
  }
  $("title").textContent = `Report ${host}`;
  const relays = reportRelays(loadSettings().relays);
  const target = await findTarget(origin, relays, (r, f, ms) => queryBacked(r, f as never, ms));
  hooks.state.target = target;
  if (!target) {
    $("about").textContent = `${host} doesn't say who publishes it (it has no NSWP manifest naming a publisher for this address), so there is nobody to report. You can still leave it, and block it from your door list in BitPortal's settings.`;
    hooks.state.ready = true;
    return;
  }
  $("title").textContent = `Report ${target.title ?? host}`;
  $("about").textContent = `${target.title ? `${target.title}, at ${host}` : host}. Your report names the world's publisher and its announcement. Operators who trust you may hide it for everyone.`;

  const reasons = $("reasons");
  for (const r of REASONS) {
    const id = `reason-${r.type}`;
    const row = document.createElement("p");
    const input = Object.assign(document.createElement("input"), { type: "radio", name: "reason", id, value: r.type });
    const label = Object.assign(document.createElement("label"), { htmlFor: id, textContent: r.label });
    row.append(input, " ", label);
    reasons.append(row);
  }
  const form = $<HTMLFormElement>("form");
  form.hidden = false;
  const send = $<HTMLButtonElement>("send");
  const signInButton = $<HTMLButtonElement>("sign-in");

  const showSignedIn = (): void => {
    const me = knownSignedIn();
    signInButton.hidden = !!me;
    signInButton.textContent = `Sign in, at ${signInHost()}`;
    send.textContent = me ? "Send report" : "Sign in to send";
  };
  showSignedIn();
  void readSignedIn().then(showSignedIn);
  addEventListener("storage", (e: StorageEvent) => void (e.key === "bitportal:signed-in" && showSignedIn()));
  signInButton.addEventListener("click", () => void signIn().then(showSignedIn));

  /** The browser opened no window: the same button opens it, and the report then goes. */
  const heldBack = (): void => {
    say("Your browser held BitLogin's window back. Nothing was sent yet.");
    send.textContent = "Open BitLogin and send";
  };
  let busy = false;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (busy) return;
    const reason = (form.elements.namedItem("reason") as RadioNodeList | null)?.value;
    if (!isReason(reason)) return say("Pick what's wrong with it first.");
    busy = true;
    send.disabled = true;
    showSignedIn();
    void (async () => {
      try {
        let me = knownSignedIn()?.pubkey ?? (await readSignedIn())?.pubkey ?? null;
        if (!me) {
          say(`Sign in at ${signInHost()} to send a report, in its own window.`);
          if (!(await signIn())) return signInHeldBack() ? heldBack() : say("");
          showSignedIn();
          me = (await readSignedIn())?.pubkey ?? null;
          if (!me) return say("You weren't signed in, so nothing was sent. Press again to try.");
        }
        // Reports are asked for once, here, at the first.
        if (!asks().includes("report")) {
          const open = stillOpenWords();
          if (open) return say(open);
          say(`Asking ${signInHost()}. If it needs your yes, its window opens.`);
          const answer = await askFor("report");
          if (answer === "blocked") return heldBack();
          // Theirs to say no to: the report stands there as they wrote it.
          if (answer !== "allowed") return say(stillOpenWords());
        }
        const held = await quietSigner(me, "report");
        if (!held) return say(`${signInHost()} didn't answer, so nothing was sent. Press again to try.`);
        let event;
        try {
          event = await held.signer.signEvent(buildReport(target, reason, $<HTMLTextAreaElement>("words").value));
        } catch {
          return say("Your report wasn't signed, so nothing was sent.");
        }
        const sent = await publishBacked(relays, event).catch(() => null);
        const took = sent ? Object.values(sent.relays).filter((r) => r === "ok").length : 0;
        hooks.state.sent = { id: event.id, took };
        if (!took) return say("No relay took your report just now. Press again to try.");
        form.hidden = true;
        say(`Reported. ${took} of ${relays.length} relays took it. Thank you.`);
      } finally {
        busy = false;
        send.disabled = false;
      }
    })();
  });
  hooks.state.ready = true;
}

void start();
