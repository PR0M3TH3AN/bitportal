import { y as S, aE as k } from "./bitlogin-shared-B-t_eccn.js";
import { s as m, g as P } from "./bitlogin-shared-B4PX-w19.js";
import { K as g, C as O, a as R, L as b, b as v } from "./bitlogin-shared-BnaL8t5B.js";
const A = ["/connect/", "/sites/", "/pair/", "/signer/", "/headset/", "/device/", "/speed/", "/demo.html"];
function L() {
  try {
    return S(location.origin) && A.some((c) => location.pathname.startsWith(c));
  } catch {
    return !1;
  }
}
const y = 6e4, h = 26e4, E = 32e4, K = /* @__PURE__ */ new Set(["ecashLoad", "driveLoad", "receiptsLoad", "paySettingsLoad", "blossomServers", "ecashMints"]), D = /* @__PURE__ */ new Set(["ecashPeek", "drivePeek", "receiptsPeek", "lockStatus"]);
function f(c, e, n) {
  try {
    const i = c(new URL(R, e), { name: b, extendedLifetime: !0 });
    return i.addEventListener("error", n, { once: !0 }), i.port;
  } catch {
    return null;
  }
}
const C = () => typeof SharedWorker == "function" && typeof location < "u" && k(location.origin);
function p(c) {
  const e = new Worker(c, { type: "module" }), n = C() ? f((i, a) => new SharedWorker(i, a), c, () => e.postMessage({ t: v })) : null;
  return n && e.postMessage({ t: g }, [n]), {
    post: (i) => e.postMessage(i),
    listen: (i) => e.addEventListener("message", i),
    failed: (i, a) => {
      e.addEventListener("error", i), e.addEventListener("messageerror", a);
    },
    end: () => e.terminate()
  };
}
function w(c, e) {
  const n = `bitlogin-frame-${crypto.randomUUID()}`, i = c.SharedWorker(e, { type: "module", name: n }), a = i.port, t = f((r, s) => c.SharedWorker(r, s), e, () => a.postMessage({ t: v }));
  return t && a.postMessage({ t: g }, [t]), {
    post: (r) => a.postMessage(r),
    listen: (r) => {
      a.addEventListener("message", r), a.start();
    },
    failed: (r, s) => {
      i.addEventListener("error", r), a.addEventListener("messageerror", s);
    },
    // A SharedWorker can't be ended from outside: it is asked to let its session go and close, and the port closed.
    end: () => {
      a.postMessage(O), a.close();
    }
  };
}
const F = { id: "bitlogin-worker-started", action: "bitlogin-worker-started" };
function N(c, e, n) {
  let i = c, a = !1, t = [], r = null, s = null, o = null;
  const d = () => {
    if (!(a || i !== c)) {
      c.end(), i = e(), n(!1), r && i.listen(r), s && o && i.failed(s, o);
      for (const u of t.splice(0)) i.post(u);
    }
  };
  return c.failed(
    () => a ? s?.() : d(),
    () => o?.()
  ), c.listen((u) => {
    i === c && (a || (a = !0, t = [], n(!0)), r?.(u));
  }), c.post(F), {
    post: (u) => {
      !a && i === c && t.push(u), i.post(u);
    },
    listen: (u) => {
      r = u, i !== c && i.listen(u);
    },
    failed: (u, l) => {
      s = u, o = l, i !== c && i.failed(u, l);
    },
    end: () => i.end()
  };
}
class B {
  /**
   * The worker, once it is known whether this frame has BitLogin's own storage: at once where that can't apply (not
   * framed, or not a browser that gives a handle); otherwise after the browser has said. Messages wait for it, in order.
   */
  channel = null;
  early = [];
  /** Whether this client's worker runs on BitLogin's own storage, in a frame (docs/storage-access.md). */
  onOwnStorage;
  pending = /* @__PURE__ */ new Map();
  counter = 0;
  dead = !1;
  /** Why the worker is gone, surfaced on every post-teardown rejection so a
   *  developer sees the CAUSE (usually an unmounted element), not just a bare
   *  failure. Overridable via terminate(reason). */
  deadReason = "This BitLogin session was torn down; reload the page to sign in again.";
  /** Set by the element to receive unsolicited worker frames (auth_url). */
  onNotification = null;
  /** The session this worker held was let go because this browser's BitLogin data was cleared (2026-12-03). */
  onSignedOut = null;
  /** The grant was taken back elsewhere, heard while the page was visible: the worker ended it. */
  onTakenBack = null;
  /** Locked in another frame, through the lock-keeper: locked here too. */
  onLocked = null;
  /** `ownStorage: false`: on this frame's own store whatever it was given (the world's side of a carry-over, SA6). */
  constructor(e = {}) {
    const n = ["cryptoWorker", ".js"].join(""), i = new URL(n, import.meta.url);
    if (e.handle) {
      this.onOwnStorage = Promise.resolve(!0), this.attach(w(e.handle, i));
      return;
    }
    if (e.ownStorage === !1 || !m()) {
      this.onOwnStorage = Promise.resolve(!1), this.attach(p(i));
      return;
    }
    const a = P().catch(() => null);
    let t;
    this.onOwnStorage = new Promise((r) => t = r), a.then((r) => {
      let s = null;
      if (r)
        try {
          s = N(w(r, i), () => p(i), t);
        } catch {
        }
      s || t(!1), this.attach(s ?? p(i));
    });
  }
  attach(e) {
    if (this.dead) return e.end();
    this.channel = e;
    for (const i of this.early.splice(0)) e.post(i);
    e.listen((i) => {
      const a = i.data;
      if (!a || typeof a != "object") return;
      const t = a;
      if (t.notify === "nip46-auth-url" && typeof t.url == "string") {
        this.onNotification?.(t);
        return;
      }
      if (t.notify === "signed-out") {
        this.onSignedOut?.("storage-cleared");
        return;
      }
      if (t.notify === "locked") {
        this.onLocked?.();
        return;
      }
      if (t.notify === "taken-back") {
        this.onTakenBack?.();
        return;
      }
      if (t.notify === "ecash-sealed") {
        const s = t.id;
        typeof s == "string" && this.sealed.get(s)?.();
        return;
      }
      if (typeof a.id != "string") return;
      const r = this.pending.get(a.id);
      if (r)
        if (this.pending.delete(a.id), clearTimeout(r.timer), a.ok)
          r.resolve(a.result);
        else {
          const s = new Error(a.error);
          s.name = a.errorName ?? "Error", typeof a.errorCode == "string" && (s.code = a.errorCode), r.reject(s);
        }
    });
    const n = (i) => () => this.failAll(i);
    e.failed(n("The BitLogin crypto worker stopped unexpectedly."), n("The BitLogin crypto worker sent an unreadable message."));
  }
  /** Settles every outstanding call with an error. Idempotent. */
  failAll(e) {
    const n = [...this.pending.values()];
    this.pending.clear();
    for (const i of n)
      clearTimeout(i.timer), i.reject(new Error(e));
  }
  /** Loads asked again while the same one is still on its way: the panel shown twice shares one answer, not two in line. */
  inFlight = /* @__PURE__ */ new Map();
  /** Calls to be told when their ecash is sealed in this browser, by call id. */
  sealed = /* @__PURE__ */ new Map();
  call(e, n, i = y) {
    if (!K.has(e))
      return D.has(e) ? this.send(e, n, i) : (this.inFlight.clear(), this.send(e, n, i));
    const a = `${e}:${JSON.stringify(n ?? null)}`, t = this.inFlight.get(a);
    if (t) return t;
    const r = this.send(e, n, i);
    this.inFlight.set(a, r);
    const s = () => this.inFlight.delete(a);
    return r.then(s, s), r;
  }
  send(e, n, i, a) {
    if (this.dead)
      return Promise.reject(new Error(this.deadReason));
    const t = `${Date.now().toString(36)}-${(this.counter++).toString(36)}`;
    a && this.sealed.set(t, a);
    const r = new Promise((o, d) => {
      const u = setTimeout(() => {
        this.pending.delete(t), d(new Error(`BitLogin's ${e} call timed out.`));
      }, i);
      this.pending.set(t, { resolve: o, reject: d, timer: u });
      const l = { id: t, action: e, payload: n };
      this.channel ? this.channel.post(l) : this.early.push(l);
    });
    if (!a) return r;
    const s = () => this.sealed.delete(t);
    return r.then(s, s), r;
  }
  configure(e) {
    return this.call("configure", e);
  }
  register(e) {
    return this.call("register", e);
  }
  previewImportKey(e) {
    return this.call("previewImportKey", e);
  }
  login(e) {
    return this.call("login", e);
  }
  recover(e) {
    return this.call("recover", e);
  }
  completeRecovery(e) {
    return this.call("completeRecovery", e);
  }
  changePassword(e) {
    return this.call("changePassword", e);
  }
  publishProfileAndRelayLists(e) {
    return this.call("publishProfileAndRelayLists", e);
  }
  getPublicKey() {
    return this.call("getPublicKey", {});
  }
  signEvent(e) {
    return this.call("signEvent", e);
  }
  nip44Encrypt(e) {
    return this.call("nip44Encrypt", e);
  }
  nip44Decrypt(e) {
    return this.call("nip44Decrypt", e);
  }
  nip04Encrypt(e) {
    return this.call("nip04Encrypt", e);
  }
  nip04Decrypt(e) {
    return this.call("nip04Decrypt", e);
  }
  exportIdentity() {
    return this.call("exportIdentity", {});
  }
  buildRecoveryExport() {
    return this.call("buildRecoveryExport", {});
  }
  repairReplicas() {
    return this.call("repairReplicas", {});
  }
  previewPhraseRebuild(e) {
    return this.call("previewPhraseRebuild", e);
  }
  rebuildFromPhrase(e) {
    return this.call("rebuildFromPhrase", e);
  }
  checkReplicaHealth() {
    return this.call("checkReplicaHealth", {});
  }
  getSessionStatus() {
    return this.call("getSessionStatus", {});
  }
  restoreSession() {
    return this.call("restoreSession", {});
  }
  handoffBegin() {
    return this.call("handoffBegin", {});
  }
  handoffExport(e) {
    return this.call("handoffExport", e);
  }
  handoffAccept(e) {
    return this.call("handoffAccept", e);
  }
  loadProfile(e = {}) {
    return this.call("loadProfile", e);
  }
  accountsList() {
    return this.call("accountsList", {});
  }
  accountsSwitch(e) {
    return this.call("accountsSwitch", { pubkey: e });
  }
  accountsAdd() {
    return this.call("accountsAdd", {});
  }
  accountsRemove(e) {
    return this.call("accountsRemove", { pubkey: e });
  }
  takeBack(e) {
    return this.call("takeBack", e);
  }
  signerCheck(e) {
    return this.call("signerCheck", e);
  }
  lockStatus() {
    return this.call("lockStatus", {});
  }
  lockEnable(e) {
    return this.call("lockEnable", e);
  }
  lockSetDevice(e) {
    return this.call("lockSetDevice", e);
  }
  lockRemoveDevice() {
    return this.call("lockRemoveDevice", {});
  }
  lockDisable() {
    return this.call("lockDisable", {});
  }
  lockNow() {
    return this.call("lockNow", {});
  }
  lockOpen(e) {
    return this.call("lockOpen", e);
  }
  roomPass(e) {
    return this.call("roomPass", e);
  }
  worldSave(e) {
    return this.call("worldSave", e);
  }
  worldFind(e) {
    return this.call("worldFind", e);
  }
  worldOpen(e) {
    return this.call("worldOpen", e);
  }
  worldFollow(e) {
    return this.call("worldFollow", e);
  }
  worldBagAdd(e) {
    return this.call("worldBagAdd", e);
  }
  worldSeal(e) {
    return this.call("worldSeal", e);
  }
  worldUnwrap(e) {
    return this.call("worldUnwrap", e);
  }
  messagesAuth(e) {
    return this.call("messagesAuth", e);
  }
  sessionsAuth(e) {
    return this.call("sessionsAuth", e);
  }
  sessionsSeal(e) {
    return this.call("sessionsSeal", e);
  }
  sessionsOpen(e) {
    return this.call("sessionsOpen", e);
  }
  sessionsRelayLoad() {
    return this.call("sessionsRelayLoad", {});
  }
  sessionsRelaySave(e) {
    return this.call("sessionsRelaySave", e);
  }
  worldReach(e) {
    return this.call("worldReach", e);
  }
  worldScore(e) {
    return this.call("worldScore", e);
  }
  worldAchieve(e) {
    return this.call("worldAchieve", e);
  }
  signerKeep(e) {
    return this.call("signerKeep", e);
  }
  signerRestore(e) {
    return this.call("signerRestore", e);
  }
  liftReady(e, n) {
    return this.call("liftReady", { site: e, ...n ? { family: n } : {} });
  }
  liftSeal(e) {
    return this.call("liftSeal", e);
  }
  liftOpen(e) {
    return this.call("liftOpen", e);
  }
  liftDone(e) {
    return this.call("liftDone", e);
  }
  liftSessionReady() {
    return this.call("liftSessionReady", {});
  }
  liftSessionSeal(e) {
    return this.call("liftSessionSeal", { to: e });
  }
  liftSessionOpen(e) {
    return this.call("liftSessionOpen", { sealed: e });
  }
  moveReady() {
    return this.call("moveReady", {});
  }
  moveSeal(e, n) {
    return this.call("moveSeal", { to: e, for: n });
  }
  moveOpen(e) {
    return this.call("moveOpen", { sealed: e });
  }
  knownVisitor() {
    return this.call("knownVisitor", {});
  }
  noAskSet() {
    return this.call("noAskSet", {});
  }
  noAskList() {
    return this.call("noAskList", {});
  }
  noAskForget(e, n) {
    return this.call("noAskForget", { site: e, ...n ? { pubkey: n } : {} });
  }
  guestStatus(e) {
    return this.call("guestStatus", { family: e });
  }
  pairBegin(e, n) {
    return this.call("pairBegin", { site: e, device: n });
  }
  pairPoll() {
    return this.call("pairPoll", {});
  }
  pairCancel() {
    return this.call("pairCancel", {});
  }
  headsetBegin(e, n, i, a, t, r, s) {
    return this.call("headsetBegin", { site: e, device: n, ...i ? { to: i } : {}, ...a ? { create: !0 } : {}, ...t != null ? { wants: t } : {}, ...r ? { account: r } : {}, ...s !== void 0 ? { scanned: s } : {} });
  }
  accountAccept(e) {
    return this.call("accountAccept", { sealed: e });
  }
  headsetSend(e) {
    return this.call("headsetSend", { sealed: e });
  }
  guestSeal(e) {
    return this.call("guestSeal", { to: e });
  }
  pairPick(e, n) {
    return this.call("pairPick", { offer: e, number: n });
  }
  headsetPoll() {
    return this.call("headsetPoll", {});
  }
  headsetTell(e) {
    return this.call("headsetTell", { signedIn: e });
  }
  vrNotice(e) {
    return this.call("vrNotice", { paid: e });
  }
  vrNoticeShown(e) {
    return this.call("vrNotice", { shown: e });
  }
  vrProposeCheck(e) {
    return this.call("vrProposeCheck", { event: e });
  }
  vrDelete(e, n, i) {
    return this.call("vrDelete", { ids: e, reason: n, ...i ? { dry: !0 } : {} });
  }
  signedInList() {
    return this.call("signedInList", {});
  }
  vrPayments() {
    return this.call("vrPayments", {});
  }
  vrOff() {
    return this.call("vrOff", {});
  }
  vrAllowMore(e) {
    return this.call("vrAllowMore", { more: e });
  }
  vrAllowApp(e) {
    return this.call("vrAllowApp", { permissions: e });
  }
  devicesOut(e) {
    return this.call("devicesOut", { deviceKey: e });
  }
  headsetCancel() {
    return this.call("headsetCancel", {});
  }
  pairQrShow() {
    return this.call("pairQrShow", {});
  }
  pairQrPoll() {
    return this.call("pairQrPoll", {});
  }
  pairFind(e) {
    return this.call("pairFind", { code: e });
  }
  pairFound(e) {
    return this.call("pairFound", { offer: e });
  }
  pairEnd(e) {
    return this.call("pairEnd", { offer: e });
  }
  pairAnswer(e, n, i, a) {
    return this.call("pairAnswer", { offer: e, number: n, ...i ? { family: i } : {}, ...a ? { vr: !0 } : {} });
  }
  pairOutcome() {
    return this.call("pairOutcome", {});
  }
  signerTouch(e) {
    return this.call("signerTouch", e);
  }
  signerForget(e) {
    return this.call("signerForget", e);
  }
  signerHold(e) {
    return this.call("signerHold", e);
  }
  signerHeld(e) {
    return this.call("signerHeld", { site: e });
  }
  appEncrypt(e) {
    return this.call("appEncrypt", e);
  }
  appDecrypt(e) {
    return this.call("appDecrypt", e);
  }
  appDecryptEvent(e) {
    return this.call("appDecryptEvent", e);
  }
  vaultStatus() {
    return this.call("vaultStatus", {});
  }
  vaultList() {
    return this.call("vaultList", {});
  }
  vaultSaveNwc(e) {
    return this.call("vaultSaveNwc", e);
  }
  driveLoad() {
    return this.call("driveLoad", {});
  }
  driveSave(e) {
    return this.call("driveSave", e);
  }
  bitrelayCall(e) {
    return this.call("bitrelayCall", e);
  }
  bitrelayMemory(e) {
    return this.call("bitrelayMemory", e);
  }
  blossomAuth(e) {
    return this.call("blossomAuth", e);
  }
  blossomServers(e = !1) {
    return this.call("blossomServers", e ? { ranked: !0 } : {});
  }
  ecashPeek() {
    return this.call("ecashPeek", {});
  }
  ecashCanKeep() {
    return this.call("ecashCanKeep", {});
  }
  drivePeek() {
    return this.call("drivePeek", {});
  }
  receiptsPeek() {
    return this.call("receiptsPeek", {});
  }
  blossomSetServers(e) {
    return this.call("blossomSetServers", { servers: e });
  }
  profileContent() {
    return this.call("profileContent", {});
  }
  signerWatch(e, n) {
    return this.call("signerWatch", n ? { on: e, widget: !0 } : { on: e });
  }
  /** The widget inside an application: whether its own session was taken back (docs/take-back.md TB11). */
  widgetCheck(e) {
    return this.call("widgetCheck", e ? { fresh: !0 } : {});
  }
  windowGuestReady() {
    return this.call("windowGuestReady", {});
  }
  windowGuestOpen(e) {
    return this.call("windowGuestOpen", { sealed: e });
  }
  carryReady(e) {
    return this.call("carryReady", { site: e });
  }
  carrySeal(e, n) {
    return this.call("carrySeal", { site: e, to: n });
  }
  carryOpen(e, n) {
    return this.call("carryOpen", { site: e, sealed: n });
  }
  lookCurrent() {
    return this.call("lookCurrent", {});
  }
  lookSave(e) {
    return this.call("lookSave", { event: e });
  }
  payProfile(e) {
    return this.call("payProfile", { pubkey: e });
  }
  payListing(e) {
    return this.call("payListing", e);
  }
  unlockAuth(e) {
    return this.call("unlockAuth", e);
  }
  paySettingsLoad() {
    return this.call("paySettingsLoad", {});
  }
  paySettingsSave(e) {
    return this.call("paySettingsSave", e);
  }
  guestListFind(e) {
    return this.call("guestListFind", e);
  }
  guestListSign(e) {
    return this.call("guestListSign", e);
  }
  receiptsLoad() {
    return this.call("receiptsLoad", {});
  }
  receiptsKeep(e) {
    return this.call("receiptsKeep", { receipts: e });
  }
  ecashMints() {
    return this.call("ecashMints", {});
  }
  ecashLoad() {
    return this.call("ecashLoad", {});
  }
  ecashKeepTrial(e) {
    return this.call("ecashKeepTrial", { trial: e });
  }
  ecashLaneGet(e) {
    return this.call("ecashLaneGet", { keysetId: e });
  }
  ecashDraw(e, n) {
    return this.call("ecashDraw", { keysetId: e, lane: n });
  }
  ecashReserve(e, n, i) {
    return this.call("ecashReserve", { keysetId: e, amounts: n, keyset: i });
  }
  ecashForward(e, n) {
    return this.call("ecashForward", { keysetId: e, next: n });
  }
  ecashBlinded(e, n, i) {
    return this.call("ecashBlinded", { keysetId: e, from: n, count: i });
  }
  ecashUnblind(e, n, i) {
    return this.call("ecashUnblind", { keysetId: e, keyset: n, found: i });
  }
  ecashTrialOutput(e, n) {
    return this.call("ecashTrialOutput", { keysetId: e, keyset: n });
  }
  ecashRepin(e, n) {
    return this.call("ecashRepin", { keysetId: e, keyset: n });
  }
  ecashSetMints(e) {
    return this.call("ecashSetMints", { mints: e });
  }
  /** `sealed` is called when the new proofs are sealed in this browser, before relays are asked. */
  ecashRoll(e, n) {
    return this.inFlight.clear(), this.send("ecashRoll", e, y, n);
  }
  vaultFindForOrigin(e = {}) {
    return this.call("vaultFindForOrigin", e);
  }
  vaultRevealNwc(e) {
    return this.call("vaultRevealNwc", e);
  }
  vaultSetBinding(e) {
    return this.call("vaultSetBinding", e);
  }
  vaultDelete(e) {
    return this.call("vaultDelete", e);
  }
  vaultOfferCheck(e) {
    return this.call("vaultOfferCheck", e);
  }
  // ---- NIP-46 remote-signer session (§LM5) ----
  nip46Connect(e) {
    return this.call("nip46Connect", e, h);
  }
  nip46NostrconnectStart(e) {
    return this.call("nip46NostrconnectStart", e);
  }
  nip46NostrconnectAwait() {
    return this.call("nip46NostrconnectAwait", {}, E);
  }
  nip46SignEvent(e) {
    return this.call("nip46SignEvent", e, h);
  }
  nip46Nip44Encrypt(e) {
    return this.call("nip46Nip44Encrypt", e, h);
  }
  nip46Nip44Decrypt(e) {
    return this.call("nip46Nip44Decrypt", e, h);
  }
  nip46Nip04Encrypt(e) {
    return this.call("nip46Nip04Encrypt", e, h);
  }
  nip46Nip04Decrypt(e) {
    return this.call("nip46Nip04Decrypt", e, h);
  }
  nip46Disconnect() {
    return this.call("nip46Disconnect", {});
  }
  logout() {
    return this.call("logout", {});
  }
  terminate(e) {
    this.dead = !0, e && (this.deadReason = e), this.channel?.end(), this.early.length = 0, this.failAll(this.deadReason);
  }
}
const T = "BitLogin: no session is unlocked. Call restore() first, or have the user sign in once via <bitlogin-auth>.";
async function _(c = {}) {
  const e = new B(c.storageHandle ? { handle: c.storageHandle } : c.ownStorage === !1 ? { ownStorage: !1 } : {});
  await e.configure({
    vaultRelayUrls: c.vaultRelays ?? [],
    discoveryRelayUrls: c.discoveryRelays ?? [],
    ...c.deviceKeys === !0 ? { deviceKeys: !0 } : {},
    ...c.vrWay === !0 ? { vrWay: !0 } : {},
    ...L() ? { ownPage: !0 } : {}
  });
  let n = null, i;
  const a = async () => {
    if (n) return n;
    const t = await e.getSessionStatus();
    if (!t.unlocked || !t.everydayPublicKey) throw new Error(T);
    return n = t.everydayPublicKey, n;
  };
  return {
    async restore() {
      const t = await e.restoreSession();
      return n = t.restored && t.everydayPublicKey ? t.everydayPublicKey : null, i = n ? void 0 : t.why, n ? { pubkey: n } : null;
    },
    whyNotRestored() {
      return i;
    },
    onSignedOut(t) {
      e.onSignedOut = (r) => {
        n = null, t(r);
      };
    },
    onTakenBack(t) {
      e.onTakenBack = () => {
        n = null, t();
      };
    },
    async watchTakenBack(t) {
      await e.signerWatch(t);
    },
    async accounts() {
      return (await e.accountsList()).accounts;
    },
    async switchAccount(t) {
      const r = await e.accountsSwitch(t);
      return r.locked ? { locked: !0 } : (n = r.restored && r.everydayPublicKey ? r.everydayPublicKey : null, n ? { pubkey: n } : null);
    },
    async addAccount() {
      await e.accountsAdd(), n = null;
    },
    async isUnlocked() {
      if (n) return !0;
      const t = await e.getSessionStatus();
      return t.unlocked && t.everydayPublicKey && (n = t.everydayPublicKey), !!t.unlocked;
    },
    getPublicKey() {
      return a();
    },
    async signEvent(t) {
      return await a(), e.signEvent(t);
    },
    async nip44Encrypt(t, r) {
      return await a(), (await e.nip44Encrypt({ peerPublicKey: t, plaintext: r })).ciphertext;
    },
    async nip44Decrypt(t, r) {
      return await a(), (await e.nip44Decrypt({ peerPublicKey: t, payload: r })).plaintext;
    },
    async beginHandoff() {
      return (await e.handoffBegin()).recipientPublicKey;
    },
    async exportHandoff(t, r, s, o, d, u) {
      return await a(), e.handoffExport({ recipientPublicKey: t, ...r ? { app: r } : {}, ...s ? { site: s } : {}, ...o ? { remember: !0 } : {}, ...d ? { family: d } : {}, ...u?.length ? { more: [...u] } : {} });
    },
    async lockStatus() {
      return e.lockStatus();
    },
    async lockOpen(t) {
      const r = await e.lockOpen(t);
      return n = r.ok && r.everydayPublicKey ? r.everydayPublicKey : null, { ok: r.ok, left: r.left, removed: r.removed };
    },
    async loadProfile(t = {}) {
      return await a(), (await e.loadProfile(t)).profile ?? null;
    },
    async profileContent() {
      return await a(), e.profileContent();
    },
    async carryReady(t) {
      return (await e.carryReady(t)).to;
    },
    async carrySeal(t, r) {
      return (await e.carrySeal(t, r)).sealed;
    },
    async carryOpen(t, r) {
      return (await e.carryOpen(t, r)).pubkey;
    },
    async windowGuestReady() {
      return (await e.windowGuestReady()).to;
    },
    async windowGuestOpen(t) {
      return (await e.windowGuestOpen(t)).pubkey;
    },
    async lookCurrent() {
      return await a(), e.lookCurrent();
    },
    async lookSave(t) {
      return await a(), e.lookSave(t);
    },
    guests: {
      async find(t, r) {
        return await a(), e.guestListFind({ subject: t, scope: r });
      },
      async sign(t, r, s, o) {
        return await a(), (await e.guestListSign({ subject: t, scope: r, people: s, ...o !== void 0 ? { replaces: o } : {} })).event;
      }
    },
    pay: {
      async profile(t) {
        return await a(), e.payProfile(t);
      },
      async listing(t, r) {
        return await a(), e.payListing({ coordinate: t, relays: r });
      },
      async auth(t) {
        return await a(), (await e.unlockAuth(t)).token;
      },
      async receipts() {
        return await a(), e.receiptsLoad();
      },
      async receiptsPeek() {
        return await a(), e.receiptsPeek();
      },
      async keep(t) {
        return await a(), e.receiptsKeep(t);
      },
      async settings() {
        return await a(), e.paySettingsLoad();
      },
      async setLimit(t) {
        return await a(), e.paySettingsSave({ limitSats: t });
      },
      async keepOrder(t) {
        return await a(), e.paySettingsSave({ addOrder: t });
      },
      async dropOrder(t) {
        return await a(), e.paySettingsSave({ removeOrder: t });
      }
    },
    drive: {
      async load() {
        return await a(), e.driveLoad();
      },
      async save(t) {
        return await a(), e.driveSave(t);
      },
      async auth(t, r, s) {
        return await a(), (await e.blossomAuth({ verb: t, server: r, sha256: s })).token;
      },
      async servers(t) {
        return await a(), e.blossomServers(t === !0);
      },
      async peek() {
        return await a(), e.drivePeek();
      },
      async setServers(t) {
        return await a(), (await e.blossomSetServers(t)).mine;
      }
    },
    ecash: {
      async load() {
        return await a(), e.ecashLoad();
      },
      async setMints(t) {
        return await a(), e.ecashSetMints(t);
      },
      async canKeep() {
        return (await e.ecashCanKeep()).keep;
      },
      async roll(t, r) {
        return e.ecashRoll(t, r);
      },
      async recommended() {
        return await a(), (await e.ecashMints()).mints;
      },
      async peek() {
        return await a(), e.ecashPeek();
      },
      seed: {
        async lane(t) {
          return await a(), (await e.ecashLaneGet(t)).state;
        },
        async draw(t, r) {
          return await a(), (await e.ecashDraw(t, r)).state;
        },
        async reserve(t, r, s) {
          return await a(), e.ecashReserve(t, r, s);
        },
        async forward(t, r) {
          return await a(), (await e.ecashForward(t, r)).state;
        },
        async blinded(t, r, s) {
          return await a(), (await e.ecashBlinded(t, r, s)).blinded;
        },
        async unblind(t, r, s) {
          return await a(), (await e.ecashUnblind(t, r, s)).proofs;
        },
        async trialOutput(t, r) {
          return await a(), (await e.ecashTrialOutput(t, r)).output;
        },
        async repin(t, r) {
          await a(), await e.ecashRepin(t, r);
        }
      },
      async keepTrial(t) {
        return await a(), e.ecashKeepTrial(t);
      }
    },
    async takeBack(t) {
      return await a(), e.takeBack(t);
    },
    async checkTakenBack(t, r) {
      return (await e.signerCheck({ site: t, ...r ? { fresh: !0 } : {} })).state;
    },
    async roomPass(t) {
      return e.roomPass({ session: t });
    },
    async worldSave(t, r) {
      return e.worldSave({ slot: t, data: r });
    },
    async worldFind(t) {
      return (await e.worldFind({ slot: t })).d;
    },
    async worldOpen(t) {
      return e.worldOpen({ event: t });
    },
    async worldFollow(t, r) {
      return e.worldFollow({ list: t, ...r });
    },
    async worldBagAdd(t, r, s) {
      return e.worldBagAdd({ item: t, ...r ? { bag: r } : {}, ...s?.length ? { hints: [...s] } : {} });
    },
    async worldSeal(t, r) {
      return e.worldSeal({ to: t, text: r });
    },
    async worldUnwrap(t) {
      return (await e.worldUnwrap({ event: t })).message;
    },
    async worldReach(t) {
      return e.worldReach({ relays: t });
    },
    async messagesAuth(t, r) {
      return e.messagesAuth({ relay: t, challenge: r });
    },
    async sessionsAuth(t, r) {
      return e.sessionsAuth({ relay: t, challenge: r });
    },
    async sessionsSeal(t, r, s) {
      return e.sessionsSeal({ to: t, text: r, ...s ? { replyTo: s } : {} });
    },
    async sessionsOpen(t) {
      return e.sessionsOpen({ event: t });
    },
    async sessionsRelayLoad() {
      return await a(), e.sessionsRelayLoad();
    },
    async sessionsRelaySave(t) {
      return await a(), e.sessionsRelaySave(t);
    },
    async worldScore(t, r, s, o = {}) {
      return e.worldScore({ world: t, board: r, score: s, ...o.title ? { title: o.title } : {}, ...o.format === "time" ? { format: "time" } : {} });
    },
    async worldAchieve(t, r, s) {
      return e.worldAchieve({ world: t, achievement: r, title: s });
    },
    async acceptHandoff(t) {
      const r = await e.handoffAccept(t);
      return n = r.identity ?? r.everydayPublicKey, { pubkey: n, ...r.deviceGrant ? { deviceGrant: r.deviceGrant, devicePubkey: r.everydayPublicKey } : {}, ...r.vr ? { vr: !0 } : {}, ...r.app ? { app: r.app } : {}, ...r.site ? { site: r.site } : {}, ...r.profile ? { profile: r.profile } : {}, ...r.remember ? { remember: !0 } : {}, ...r.family ? { family: r.family } : {}, ...r.more?.length ? { more: r.more } : {} };
    },
    async appEncrypt(t, r, s = "nip44") {
      return (await e.appEncrypt({ peerPublicKey: t, text: r, scheme: s })).text;
    },
    async appDecrypt(t, r, s = "nip44") {
      return (await e.appDecrypt({ peerPublicKey: t, text: r, scheme: s })).text;
    },
    async appDecryptEvent(t) {
      return (await e.appDecryptEvent({ event: t })).text;
    },
    async isSignerOnly() {
      return !!(await e.getSessionStatus()).signerOnly;
    },
    async keepSignerGrant(t) {
      return (await e.signerKeep(t)).kept;
    },
    async restoreSignerGrant(t, r, s, o, d, u) {
      const l = await e.signerRestore({ site: t, ...r ? { family: r } : {}, ...s ? { guest: !0 } : {}, ...o ? { asApplication: !0 } : {}, ...d ? { visitor: !0 } : {}, ...o && u ? { permissions: u } : {} });
      return !l.restored || !l.everydayPublicKey || typeof l.until != "number" ? null : (n = l.identity ?? l.everydayPublicKey, {
        pubkey: n,
        ...l.deviceGrant ? { deviceGrant: l.deviceGrant, devicePubkey: l.everydayPublicKey } : {},
        ...l.vr ? { vr: !0 } : {},
        until: l.until,
        ...l.name ? { name: l.name } : {},
        ...l.profile ? { profile: l.profile } : {},
        signed: l.signed ?? [],
        ...l.signedPass ? { signedPass: l.signedPass } : {},
        ...l.check ? { check: l.check } : {},
        ...l.family ? { family: l.family } : {},
        ...l.memberOf ? { memberOf: l.memberOf } : {},
        ...l.more?.length ? { more: l.more } : {},
        ...l.permissions ? { permissions: l.permissions, signedSensitive: l.signedSensitive ?? [] } : {},
        ...l.guest ? { guest: !0 } : {},
        ...l.visitor ? { visitor: !0 } : {},
        ...l.noAsk ? { noAsk: !0 } : {}
      });
    },
    async touchSignerGrant(t, r, s, o) {
      await e.signerTouch({ site: t, signed: r, ...s ? { signedSensitive: s } : {}, ...o ? { signedPass: o } : {} });
    },
    async holdReceipts(t, r) {
      await e.signerHold({ site: t, receipts: r });
    },
    async heldReceipts(t) {
      return (await e.signerHeld(t)).receipts;
    },
    async forgetSignerGrant(t, r) {
      await e.signerForget({ site: t, ...r ? { family: r } : {} });
    },
    onOwnStorage() {
      return e.onOwnStorage;
    },
    liftReady(t, r) {
      return e.liftReady(t, r);
    },
    async liftSeal(t) {
      return (await e.liftSeal(t)).sealed;
    },
    liftOpen(t) {
      return e.liftOpen(t);
    },
    async liftDone(t) {
      await e.liftDone(t);
    },
    liftSessionReady() {
      return e.liftSessionReady();
    },
    async liftSessionSeal(t) {
      return (await e.liftSessionSeal(t)).sealed;
    },
    async liftSessionOpen(t) {
      return (await e.liftSessionOpen(t)).session;
    },
    async moveReady() {
      return (await e.moveReady()).to;
    },
    async moveSeal(t, r) {
      const s = await e.moveSeal(t, r);
      return s.locked ? "locked" : s.sealed;
    },
    moveOpen(t) {
      return e.moveOpen(t);
    },
    async noAskSet() {
      return (await e.noAskSet()).kept;
    },
    async noAskList() {
      return (await e.noAskList()).list;
    },
    async noAskForget(t, r) {
      await e.noAskForget(t, r);
    },
    async knownVisitor() {
      const t = await e.knownVisitor();
      return t.pubkey ? { pubkey: t.pubkey, ...t.name ? { name: t.name } : {}, ...t.picture ? { picture: t.picture } : {} } : null;
    },
    async guestStatus(t) {
      return (await e.guestStatus(t)).pubkey ?? null;
    },
    async pairBegin(t, r) {
      return e.pairBegin(t, r);
    },
    async pairPoll() {
      const t = await e.pairPoll();
      return t.status !== "paired" || !t.everydayPublicKey ? { status: t.status, ...t.number !== void 0 ? { number: t.number } : {} } : (n = t.everydayPublicKey, { status: "paired", got: { pubkey: n, ...t.site ? { site: t.site } : {}, ...t.profile ? { profile: t.profile } : {}, ...t.remember ? { remember: !0 } : {}, ...t.family ? { family: t.family } : {} } });
    },
    async pairCancel() {
      await e.pairCancel();
    },
    async headsetBegin(t, r, s, o, d, u, l) {
      return e.headsetBegin(t, r, s, o, d, u, l);
    },
    async acceptAccount(t) {
      return e.accountAccept(t);
    },
    async headsetSend(t) {
      await e.headsetSend(t);
    },
    async sealGuest(t) {
      return (await e.guestSeal(t)).sealed;
    },
    async pairPick(t, r) {
      await e.pairPick(t, r);
    },
    async headsetPoll() {
      return e.headsetPoll();
    },
    async headsetTell(t) {
      await e.headsetTell(t === !0);
    },
    async headsetCancel() {
      await e.headsetCancel();
    },
    // Found, numbered and ended with nobody signed in too: a guest is secured from a phone that has no account yet.
    // The answer itself needs the account (the worker's own rule).
    async pairQrShow() {
      return e.pairQrShow();
    },
    async pairQrPoll() {
      return e.pairQrPoll();
    },
    async pairFind(t) {
      return (await e.pairFind(t)).offers;
    },
    async pairFound(t) {
      return (await e.pairFound(t)).number;
    },
    async pairEnd(t) {
      await e.pairEnd(t);
    },
    async vrNotice(t) {
      return e.vrNotice(t);
    },
    async vrNoticeShown(t) {
      return e.vrNoticeShown(t);
    },
    async vrProposeCheck(t) {
      await e.vrProposeCheck(t);
    },
    async vrDelete(t, r, s) {
      return e.vrDelete(t, r, s === !0);
    },
    async signedInList() {
      return await a(), (await e.signedInList()).apps;
    },
    async vrPayments() {
      return await a(), (await e.vrPayments()).payments;
    },
    async vrOff() {
      await e.vrOff();
    },
    async vrAllowMore(t) {
      return (await e.vrAllowMore(t)).more;
    },
    async vrAllowApp(t) {
      return (await e.vrAllowApp(t)).kept;
    },
    async signOutDevice(t) {
      return await a(), e.devicesOut(t);
    },
    async pairAnswer(t, r, s, o) {
      return await a(), e.pairAnswer(t, r, s, o);
    },
    async pairOutcome() {
      return (await e.pairOutcome()).signedIn;
    },
    async logout() {
      await e.logout(), n = null;
    },
    destroy() {
      e.terminate("BitLogin headless signer was destroyed."), n = null;
    }
  };
}
export {
  B as W,
  _ as c,
  L as i
};
