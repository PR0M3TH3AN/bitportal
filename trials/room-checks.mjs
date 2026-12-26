// BitPortal's room, checked from BitLogin's two-frame case (packages/widget/src/e2e/passkey.e2e.test.ts, "BitPortal's
// real room with both signers", opt-in: BITPORTAL_ROOM_DIST=<dist> BITPORTAL_ROOM_CHECKS=<this file>), in place of its
// stand-in `roomPage`. First written 2026-11-30 beside a build of BitPortal 5a470e9; kept here since 2026-12-08.
// Import these helpers; each takes the headset context's Playwright page that has the real room open. They read only
// the room's own trial hooks (`window.__bitportalTest`: `state` and `controls`) and, for the frames, ask each of
// BitLogin's frames in the room what it says of itself, as the case's own `frames2` does.
//
// SERVING THE ROOM
//   Build BitPortal with its sign-in address at the case's SIGNIN. The address is compiled in (`signer` in
//   src/shared/instance.ts, "https://login.bitportal.network/"); there is no query or setting for it, on purpose. In a clone
//   of your own (never a checkout someone else is working in), set that one line to "https://signin.localhost/" and
//   `npm run build`; the content rules in dist/vercel.json follow from it. Never deploy that build.
//   Route https://portal.bitblocks.network/** to dist/: a path ending "/" is its index.html. Content types as for any
//   static site (.js text/javascript, .css, .json, .svg, .woff2, .glb, .webp, .ogg, .wav, .mp3, .wasm). vercel.json
//   holds the headers the real site sends; routed pages need none of them to run.
//   Open the room at ROOM_URL: a made-up Meta Quest 3 (iwer, bundled in the room), so "Sign In using Phone", which is
//   shown only in a headset, can be pressed. The room puts itself inside BitPortal's /shell/ page in a browser like
//   Playwright's: `room(page)` finds the room's own frame either way.
//   Kept in step with the room by trials/room-checks-smoke.mjs, which runs the read-only helpers here against a build
//   of this checkout (`npm run build && npm run trial -- trials/room-checks-smoke.mjs`).
//
// WHAT THE ROOM ASKS BITLOGIN FOR
//   Its own client: createBitLoginClient({ at: SIGNIN, permissions: <BitPortal's set>, family: "https://*.bitblocks.network", guest: true }).
//   The kit's frame: createWorldSigner({ at: { signer: SIGNIN + "/signer/", window: SIGNIN + "/connect/" } }).
//   "Sign In using Phone" calls the OWN client's signInFromPhone() (not the kit's): pairedBy() below is for (6).

export const PORTAL = "https://portal.bitblocks.network";
export const ROOM_URL = `${PORTAL}/walk/?xr=emulate`;

/** The room's own frame: the page itself, or the frame inside /shell/ that is the room. */
export function room(page) {
  return page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
}

const until = async (page, ask, ms = 15000) => {
  const end = Date.now() + ms;
  for (;;) {
    const got = await Promise.resolve().then(ask).catch(() => null);
    if (got || Date.now() > end) return got;
    await page.waitForTimeout(150);
  }
};

/**
 * What each page's room has said, kept here (in node), not in the room's window: the room's frame can be loaded again
 * (after Enter VR and a phone's sign-in, for one), and a fresh window has nothing set. Every frame of the page that is
 * the room, now or later, passes its words up through one binding of the page.
 */
const saidOf = new WeakMap();
/** In every frame of the page, from its start: once the room's hooks are there, pass on what it says. */
const listenInEachRoom = () => {
  if (!location.pathname.startsWith("/walk/")) return;
  const hook = () => {
    const controls = window.__bitportalTest?.controls;
    if (!controls || window.__roomSaidHooked) return !!window.__roomSaidHooked;
    window.__roomSaidHooked = true;
    controls.onSay((t) => void window.__roomSays?.(t));
    return true;
  };
  if (hook()) return;
  const every = setInterval(() => hook() && clearInterval(every), 50);
};

/** Wait for the room to be drawn and its menu made; keep what it says (its toasts), whichever frame is the room. */
export async function roomReady(page, ms = 60000) {
  if (!saidOf.has(page)) {
    const said = [];
    saidOf.set(page, said);
    await page.exposeBinding("__roomSays", (_from, t) => void said.push(String(t)));
    await page.addInitScript(listenInEachRoom);
  }
  const ok = await until(page, () => room(page).evaluate(() => window.__bitportalTest?.state?.ready === true && !!window.__bitportalTest.controls), ms);
  if (!ok) throw new Error("the room never said it was ready");
  // The room there now was loaded before the script above was given to the page: hooked here (once in a window).
  await room(page).evaluate(listenInEachRoom);
}

/**
 * Everything the room has said since the first `roomReady` (the room's own words: "Your phone signed you in. …" and so
 * on), in whichever of its frames: a room loaded again goes on adding to it.
 */
export async function roomSaid(page) {
  const said = saidOf.get(page);
  if (!said) throw new Error("roomSaid before roomReady");
  return said.slice();
}

/**
 * The room's menu as the visitor sees it. `wallet`, `files`, `asks`: the VR way's tabs (shown only where the kit's
 * frame says `vr` with that part). `vrOn`: You's "Use BitLogin inside VR: on". `signIn`: the label of You's sign-in
 * row ("Sign in, at signin.localhost") for nobody, or "Signed in as <name>", by You's card, where it has Sign out. `you`: every row under You.
 * `card`: You's card (a guest's name, or who is signed in). `about`: You's words at the top (a guest's note).
 */
export async function roomMenu(page) {
  return room(page).evaluate(() => {
    const view = window.__bitportalTest.controls.view();
    const tab = (id) => view.sections.find((s) => s.id === id) ?? null;
    const shown = (s) => !!s && (s.items.length > 0 || !!s.card);
    const you = tab("you");
    const labels = you?.items.map((i) => i.label) ?? [];
    return {
      tabs: view.sections.filter(shown).map((s) => s.id),
      wallet: shown(tab("bl-wallet")),
      walletCard: tab("bl-wallet")?.card ? { title: tab("bl-wallet").card.title, sub: tab("bl-wallet").card.sub } : null,
      files: shown(tab("bl-files")),
      asks: shown(tab("bl-asks")),
      vrOn: labels.includes("Use BitLogin inside VR: on"),
      allow: labels.some((l) => /^Allow BitPortal at .+: one more press$/.test(l)),
      signIn: labels.includes("Sign out here and be a guest") ? `Signed in as ${you?.card?.title ?? "somebody"}` : (labels.find((l) => /^Sign in, at /.test(l)) ?? null),
      phoneRows: labels.filter((l) => / using Phone$/.test(l)),
      secure: labels.includes("Secure this account"),
      you: labels,
      card: you?.card ? { title: you.card.title, tag: you.card.tag, sub: you.card.sub } : null,
      about: you?.note ?? you?.about ?? null,
    };
  });
}

/**
 * Each of BitLogin's frames in the room, asked one question directly (`{ t: "state" }`, `{ t: "walletState" }`), with
 * `which`: "own client" (BitLogin's application client, title "BitLogin signer") or "kit" (the kit's world signer,
 * title "Signer"); both are opened at <sign-in address>/signer/. Each answer as BitLogin gave it, or `{ t: "no answer" }` after 8 s.
 */
export async function roomFrames(page, signIn, message) {
  return room(page).evaluate(async ({ signIn, message }) => {
    const out = [];
    for (const frame of document.querySelectorAll("iframe")) {
      let at = "";
      try { at = new URL(frame.src, location.href).href; } catch { continue; }
      if (!at.startsWith(signIn)) continue;
      // Both are opened at <sign-in address>/signer/; their titles tell them apart: "BitLogin signer" is BitLogin's
      // application client's (BitPortal's own, with its set), "Signer" is the kit's world signer (the family site).
      const which = frame.title === "BitLogin signer" ? "own client" : frame.title === "Signer" ? "kit" : frame.title || "?";
      out.push({ at, which, answer: await new Promise((done) => {
        const id = "q" + Math.random().toString(36).slice(2, 8);
        const on = (e) => { if (e.source === frame.contentWindow && e.data && e.data.id === id) { removeEventListener("message", on); done(e.data); } };
        addEventListener("message", on);
        frame.contentWindow.postMessage({ nswp: "nswp-signer", v: 1, id, ...message }, signIn);
        setTimeout(() => { removeEventListener("message", on); done({ t: "no answer" }); }, 8000);
      }) });
    }
    return out;
  }, { signIn, message });
}

/** Into the made-up headset, by the room's own Enter VR (the kit's "vr" row). True once it is presenting. */
export async function enterVr(page) {
  await room(page).evaluate(() => window.__bitportalTest.controls.run("vr"));
  return !!(await until(page, () => room(page).evaluate(() => window.__bitportalTest.state.xr === "presenting"), 30000));
}

/**
 * Press one of the room's own phone rows, in the headset: "identity-phone" ("Sign In using Phone", for nobody or a
 * guest) or "identity-phone-create" ("Create an account using Phone", for a guest). The room leaves VR and opens
 * BitLogin's /headset/ (the case waits for that page, as it does now). Throws where the row isn't shown (not in the
 * headset, or for an account), said with the rows there are: the case waited 30 s for a page that no press had asked for.
 */
export async function pressPhoneRow(page, id = "identity-phone") {
  const pressed = await room(page).evaluate((id) => window.__bitportalTest.controls.run(id), id);
  if (pressed) return pressed;
  const menu = await roomMenu(page);
  throw new Error(`the room has no row "${id}" to press: phone rows ${JSON.stringify(menu.phoneRows)}; You ${JSON.stringify(menu.you)}; last said ${JSON.stringify((await roomSaid(page)).slice(-3))}`);
}

/**
 * (6), after the pairing on /headset/ and its window closing: which of the room's frames was paired, and what the room
 * says. `paired`: each frame (`which`: "own client" or "kit") with `unlocked`, `vr`, `permissions`, `guest`, `pubkey` from its own state.
 * `said`: the room's words since `roomReady`, e.g. "Your phone signed you in. One press is left: Allow
 * BitPortal, first in You" (the room's own client has no set yet: `needsMore`), or
 * "Nobody was signed in from a phone: …" (the page closed with neither frame signed in).
 */
export async function pairedBy(page, signIn) {
  const frames = await roomFrames(page, signIn, { t: "state" });
  return {
    paired: frames.map((f) => ({ which: f.which, at: f.at, unlocked: !!f.answer.unlocked, vr: f.answer.vr ?? null, permissions: !!f.answer.permissions, guest: f.answer.guest === true, pubkey: f.answer.pubkey ?? null })),
    said: await roomSaid(page),
    menu: await roomMenu(page),
  };
}

/**
 * Sign out from the room, by You's own row ("Sign out here and be a guest"); for nobody signed in, its sign-in row
 * ("Sign in, at …"). They were one row, "identity", until 2026-12-21, and the case still presses both by this name: also
 * for the Allow after a phone, so where that is still wanted its own row is the one pressed. Never Sign out in its place.
 */
export async function signOutHere(page) {
  return room(page).evaluate(() => window.__bitportalTest.controls.run("identity-allow") || window.__bitportalTest.controls.run("identity-out") || window.__bitportalTest.controls.run("identity"));
}

/** VR way off from the room: You's "Use BitLogin inside VR: on". */
export async function vrOffHere(page) {
  return room(page).evaluate(() => window.__bitportalTest.controls.run("vr-way"));
}

/**
 * The checks the orchestrator asked for, in the case's order, as expectations to paste beside the case's own (`expect`
 * from vitest). `step` is one of "paired", "allowed", "reloaded", "vr-off", "signed-out".
 *
 *   paired      the Wallet and Files tabs are there; BitPortal's own client has no set yet (needsMore), so "Allow
 *               BitPortal at …: one more press" is on You. The room may know them already, by the kit's signer.
 *   allowed     the room's sign-in row says "Signed in as …"; the tabs are still there; the Wallet card has an amount.
 *   reloaded    the same as allowed (call roomReady again first).
 *   vr-off      no Wallet, Files or "Use BitLogin inside VR: on"; still "Signed in as …".
 *   signed-out  no VR way's tab; the sign-in row says "Sign in, at …"; You shows a guest (card tag "Guest", "Secure
 *               this account") where the room's own client took the family's guest, else nobody. Either is honest:
 *               the room never shows the account that signed out.
 */
export async function expectRoom(page, step, expect) {
  const m = await roomMenu(page);
  const said = await roomSaid(page);
  if (step === "paired") {
    expect(m.wallet, "Wallet tab after pairing").toBe(true);
    expect(m.files, "Files tab after pairing").toBe(true);
    expect(m.vrOn, "You's Use BitLogin inside VR: on").toBe(true);
    expect(m.allow, "the room's client has no set yet: its one more press is on You").toBe(true);
  } else if (step === "allowed" || step === "reloaded") {
    expect(m.signIn, "the room's client has its set").toMatch(/^Signed in as /);
    expect(m.allow, "nothing left to allow").toBe(false);
    expect(m.wallet, "Wallet tab still there").toBe(true);
    expect(m.files, "Files tab still there").toBe(true);
    expect(m.walletCard?.title, "the Wallet card says an amount").toMatch(/sats?$/);
  } else if (step === "vr-off") {
    expect(m.wallet || m.files || m.vrOn, "the VR way's tabs gone").toBe(false);
    expect(m.signIn, "the room's client keeps its set").toMatch(/^Signed in as /);
  } else if (step === "signed-out") {
    expect(m.wallet || m.files || m.asks || m.vrOn, "no VR way after signing out").toBe(false);
    expect(m.signIn, "nobody signed in").toMatch(/^Sign in, at /);
    expect(m.card?.tag === "Guest" ? m.secure : true, "a guest is offered Secure this account").toBe(true);
  }
  return { menu: m, said };
}
