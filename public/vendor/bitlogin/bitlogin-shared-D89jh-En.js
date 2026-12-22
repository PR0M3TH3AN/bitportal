import { f as R, g as O, d as v } from "./bitlogin-shared-nnVoJ1vN.js";
import { z as A, aF as L } from "./bitlogin-shared-BFCcnf05.js";
import { K as m, C as E, s as B, a as C, P as F, b as K, L as D, c as P } from "./bitlogin-shared-Cv-9n-J_.js";
import { l as N } from "./bitlogin-shared-PoPVOL8o.js";
const T = ["/connect/", "/sites/", "/pair/", "/signer/", "/headset/", "/device/", "/speed/", "/demo.html"];
function M() {
  try {
    return A(location.origin) && T.some((c) => location.pathname.startsWith(c));
  } catch {
    return !1;
  }
}
const f = 6e4, y = 26e4, I = 32e4, G = /* @__PURE__ */ new Set(["ecashLoad", "driveLoad", "receiptsLoad", "paySettingsLoad", "blossomServers", "ecashMints"]), _ = /* @__PURE__ */ new Set(["ecashPeek", "drivePeek", "receiptsPeek", "lockStatus"]);
function b(c, e, s) {
  try {
    const n = c(new URL(K, e), { name: D, extendedLifetime: !0 });
    return n.addEventListener("error", s, { once: !0 }), n.port;
  } catch {
    return null;
  }
}
const U = () => typeof SharedWorker == "function" && typeof location < "u" && L(location.origin);
function w(c) {
  const e = new Worker(c, { type: "module" });
  let s = null;
  if (B()) {
    const { port1: l, port2: a } = new MessageChannel();
    s = C(l), e.postMessage({ t: F }, [a]);
  }
  const n = U() ? b((l, a) => new SharedWorker(l, a), c, () => e.postMessage({ t: P })) : null;
  return n && e.postMessage({ t: m }, [n]), {
    post: (l) => e.postMessage(l),
    listen: (l) => e.addEventListener("message", l),
    failed: (l, a) => {
      e.addEventListener("error", l), e.addEventListener("messageerror", a);
    },
    end: () => {
      e.terminate(), s?.();
    }
  };
}
function S(c, e) {
  const s = `bitlogin-frame-${crypto.randomUUID()}`, n = c.SharedWorker(e, { type: "module", name: s }), l = n.port, a = b((t, r) => c.SharedWorker(t, r), e, () => l.postMessage({ t: P }));
  return a && l.postMessage({ t: m }, [a]), {
    post: (t) => l.postMessage(t),
    listen: (t) => {
      l.addEventListener("message", t), l.start();
    },
    failed: (t, r) => {
      n.addEventListener("error", t), l.addEventListener("messageerror", r);
    },
    // A SharedWorker can't be ended from outside: it is asked to let its session go and close, and the port closed.
    end: () => {
      l.postMessage(E), l.close();
    }
  };
}
const k = { id: "bitlogin-worker-started", action: "bitlogin-worker-started" }, x = 8e3;
function H(c, e, s) {
  let n = c, l = !1, a = !1;
  const t = [];
  let r = null, i = null, u = null;
  const p = () => {
    for (const h of t.splice(0)) n.post(h);
  }, d = () => {
    if (!(a || l || n !== c)) {
      clearTimeout(o), c.end(), s(!1);
      try {
        n = e();
      } catch {
        a = !0, t.length = 0, i?.();
        return;
      }
      r && n.listen(r), i && u && n.failed(i, u), p();
    }
  }, o = setTimeout(d, x);
  c.failed(
    () => {
      if (!a && n === c) return l ? i?.() : d();
    },
    () => {
      if (!a && n === c) return l ? u?.() : d();
    }
  ), c.listen((h) => {
    if (!(a || n !== c)) {
      if (l) return r?.(h);
      h.data?.id === k.id && (clearTimeout(o), l = !0, s(!0), p());
    }
  });
  try {
    c.post(k);
  } catch {
    d();
  }
  return {
    post: (h) => {
      if (a) return i?.();
      !l && n === c ? t.push(h) : n.post(h);
    },
    listen: (h) => {
      r = h, n !== c && n.listen(h);
    },
    failed: (h, g) => {
      i = h, u = g, a ? h() : n !== c && n.failed(h, g);
    },
    end: () => {
      a || (a = !0, clearTimeout(o), t.length = 0, !l && n === c && s(!1), n.end());
    }
  };
}
class W {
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
    const s = ["cryptoWorker", ".js"].join(""), n = new URL(s, import.meta.url);
    if (e.handle) {
      this.onOwnStorage = Promise.resolve(!0), this.attach(S(e.handle, n));
      return;
    }
    if (e.ownStorage === !1 || !R()) {
      this.onOwnStorage = Promise.resolve(!1), this.attach(w(n));
      return;
    }
    const l = O().catch(() => null);
    let a;
    this.onOwnStorage = new Promise((t) => a = t), l.then((t) => {
      let r = null;
      if (t)
        try {
          r = H(S(t, n), () => w(n), a);
        } catch {
        }
      r || a(!1), this.attach(r ?? w(n));
    });
  }
  attach(e) {
    if (this.dead) return e.end();
    this.channel = e;
    for (const n of this.early.splice(0)) e.post(n);
    e.listen((n) => {
      const l = n.data;
      if (!l || typeof l != "object") return;
      const a = l;
      if (a.notify === "nip46-auth-url" && typeof a.url == "string") {
        this.onNotification?.(a);
        return;
      }
      if (a.notify === "signed-out") {
        this.onSignedOut?.("storage-cleared");
        return;
      }
      if (a.notify === "locked") {
        this.onLocked?.();
        return;
      }
      if (a.notify === "taken-back") {
        this.onTakenBack?.();
        return;
      }
      if (a.notify === "ecash-sealed") {
        const r = a.id;
        typeof r == "string" && this.sealed.get(r)?.();
        return;
      }
      if (typeof l.id != "string") return;
      const t = this.pending.get(l.id);
      if (t)
        if (this.pending.delete(l.id), clearTimeout(t.timer), l.ok)
          t.resolve(l.result);
        else {
          const r = new Error(l.error);
          r.name = l.errorName ?? "Error", typeof l.errorCode == "string" && (r.code = l.errorCode), t.reject(r);
        }
    });
    const s = (n) => () => this.failAll(n);
    e.failed(s("The BitLogin crypto worker stopped unexpectedly."), s("The BitLogin crypto worker sent an unreadable message."));
  }
  /** Settles every outstanding call with an error. Idempotent. */
  failAll(e) {
    const s = [...this.pending.values()];
    this.pending.clear();
    for (const n of s)
      clearTimeout(n.timer), n.reject(new Error(e));
  }
  /** Loads asked again while the same one is still on its way: the panel shown twice shares one answer, not two in line. */
  inFlight = /* @__PURE__ */ new Map();
  /** Calls to be told when their ecash is sealed in this browser, by call id. */
  sealed = /* @__PURE__ */ new Map();
  call(e, s, n = f) {
    if (!G.has(e))
      return _.has(e) ? this.send(e, s, n) : (this.inFlight.clear(), this.send(e, s, n));
    const l = `${e}:${JSON.stringify(s ?? null)}`, a = this.inFlight.get(l);
    if (a) return a;
    const t = this.send(e, s, n);
    this.inFlight.set(l, t);
    const r = () => this.inFlight.delete(l);
    return t.then(r, r), t;
  }
  send(e, s, n, l) {
    if (this.dead)
      return Promise.reject(new Error(this.deadReason));
    const a = `${Date.now().toString(36)}-${(this.counter++).toString(36)}`;
    l && this.sealed.set(a, l);
    const t = new Promise((i, u) => {
      const p = setTimeout(() => {
        this.pending.delete(a), u(new Error(`BitLogin's ${e} call timed out.`));
      }, n);
      this.pending.set(a, { resolve: i, reject: u, timer: p });
      const d = { id: a, action: e, payload: s };
      this.channel ? this.channel.post(d) : this.early.push(d);
    });
    if (!l) return t;
    const r = () => this.sealed.delete(a);
    return t.then(r, r), t;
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
  previewBacklogImport(e) {
    return this.call("previewBacklogImport", e);
  }
  postBacklogImport(e) {
    return this.call("postBacklogImport", e);
  }
  signBacklog(e) {
    return this.call("signBacklog", e);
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
  repairReplicas(e) {
    return this.call("repairReplicas", e ? { to: e } : {});
  }
  relaysChange(e) {
    return this.call("relaysChange", e);
  }
  relaysAdd(e) {
    return this.call("relaysAdd", { url: e });
  }
  publicRelays() {
    return this.call("publicRelays", {});
  }
  publicRelaysSave(e) {
    return this.call("publicRelaysSave", { id: e });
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
  liftReady(e, s) {
    return this.call("liftReady", { site: e, ...s ? { family: s } : {} });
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
  moveSeal(e, s) {
    return this.call("moveSeal", { to: e, for: s });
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
  noAskForget(e, s) {
    return this.call("noAskForget", { site: e, ...s ? { pubkey: s } : {} });
  }
  guestStatus(e) {
    return this.call("guestStatus", { family: e });
  }
  pairBegin(e, s) {
    return this.call("pairBegin", { site: e, device: s });
  }
  pairPoll() {
    return this.call("pairPoll", {});
  }
  pairCancel() {
    return this.call("pairCancel", {});
  }
  headsetBegin(e, s, n, l, a, t, r) {
    return this.call("headsetBegin", { site: e, device: s, ...n ? { to: n } : {}, ...l ? { create: !0 } : {}, ...a != null ? { wants: a } : {}, ...t ? { account: t } : {}, ...r !== void 0 ? { scanned: r } : {} });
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
  pairPick(e, s) {
    return this.call("pairPick", { offer: e, number: s });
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
  vrDelete(e, s, n) {
    return this.call("vrDelete", { ids: e, reason: s, ...n ? { dry: !0 } : {} });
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
  pairAnswer(e, s, n, l) {
    return this.call("pairAnswer", { offer: e, number: s, ...n ? { family: n } : {}, ...l ? { vr: !0 } : {} });
  }
  pairOutcome() {
    return this.call("pairOutcome", {});
  }
  signerCount(e) {
    return this.call("signerCount", e);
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
  ecashBegun(e) {
    return this.call("ecashBegun", e);
  }
  ecashFunding(e) {
    return this.call("ecashFunding", e);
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
  publicProfileRead() {
    return this.call("publicProfileRead", {});
  }
  publicProfileSave(e) {
    return this.call("publicProfileSave", e);
  }
  profileContent() {
    return this.call("profileContent", {});
  }
  signerWatch(e, s) {
    return this.call("signerWatch", s ? { on: e, widget: !0 } : { on: e });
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
  carrySeal(e, s) {
    return this.call("carrySeal", { site: e, to: s });
  }
  carryOpen(e, s) {
    return this.call("carryOpen", { site: e, sealed: s });
  }
  lookCurrent() {
    return this.call("lookCurrent", {});
  }
  itemCurrent(e) {
    return this.call("itemCurrent", { d: e });
  }
  itemSave(e) {
    return this.call("itemSave", { event: e });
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
  paySettingsLoad(e = !1) {
    return this.call("paySettingsLoad", e ? { unsentOnly: !0 } : {});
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
  ecashDraw(e, s) {
    return this.call("ecashDraw", { keysetId: e, lane: s });
  }
  ecashReserve(e, s, n) {
    return this.call("ecashReserve", { keysetId: e, amounts: s, keyset: n });
  }
  ecashForward(e, s) {
    return this.call("ecashForward", { keysetId: e, next: s });
  }
  ecashBlinded(e, s, n) {
    return this.call("ecashBlinded", { keysetId: e, from: s, count: n });
  }
  ecashUnblind(e, s, n) {
    return this.call("ecashUnblind", { keysetId: e, keyset: s, found: n });
  }
  ecashTrialOutput(e, s) {
    return this.call("ecashTrialOutput", { keysetId: e, keyset: s });
  }
  ecashRepin(e, s) {
    return this.call("ecashRepin", { keysetId: e, keyset: s });
  }
  ecashSetMints(e) {
    return this.call("ecashSetMints", { mints: e });
  }
  /** `sealed` is called when the new proofs are sealed in this browser, before relays are asked. */
  ecashRoll(e, s) {
    return this.inFlight.clear(), this.send("ecashRoll", e, f, s);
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
    return this.call("nip46Connect", e, y);
  }
  nip46NostrconnectStart(e) {
    return this.call("nip46NostrconnectStart", e);
  }
  nip46NostrconnectAwait() {
    return this.call("nip46NostrconnectAwait", {}, I);
  }
  nip46SignEvent(e) {
    return this.call("nip46SignEvent", e, y);
  }
  nip46Nip44Encrypt(e) {
    return this.call("nip46Nip44Encrypt", e, y);
  }
  nip46Nip44Decrypt(e) {
    return this.call("nip46Nip44Decrypt", e, y);
  }
  nip46Nip04Encrypt(e) {
    return this.call("nip46Nip04Encrypt", e, y);
  }
  nip46Nip04Decrypt(e) {
    return this.call("nip46Nip04Decrypt", e, y);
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
async function Q(c, e, s) {
  const n = c.events.map(({ id: t }) => ({ id: t, status: "not-tried" })), l = new TextEncoder();
  let a = 0;
  for (; a < c.events.length; ) {
    let t = Math.min(a + 20, c.events.length);
    for (; t > a && l.encode(JSON.stringify({ events: c.events.slice(a, t) })).length > 1024 * 1024; ) t--;
    if (t === a || !await e().catch(() => !1)) break;
    const r = c.events.slice(a, t);
    let i = null;
    try {
      i = N(r, await s({ ...c, events: r }));
    } catch {
    }
    if (!i) {
      for (let u = a; u < t; u++) n[u].status = "unknown";
      break;
    }
    if (n.splice(a, i.length, ...i), i.some(({ status: u }) => u !== "stored" && u !== "duplicate")) break;
    a = t;
  }
  return { results: n };
}
const $ = "BitLogin: no session is unlocked. Call restore() first, or have the user sign in once via <bitlogin-auth>.";
async function Y(c = {}) {
  const e = new W(c.storageHandle ? { handle: c.storageHandle } : c.ownStorage === !1 ? { ownStorage: !1 } : {}), { signal: s } = c;
  s?.aborted ? e.terminate() : s?.addEventListener("abort", () => e.terminate(), { once: !0 }), await e.configure({
    vaultRelayUrls: c.vaultRelays ?? [],
    discoveryRelayUrls: c.discoveryRelays ?? [],
    ...c.deviceKeys === !0 ? { deviceKeys: !0 } : {},
    ...c.vrWay === !0 ? { vrWay: !0 } : {},
    ...M() ? { ownPage: !0 } : {}
  });
  let n = null, l;
  const a = async () => {
    if (n) return n;
    const t = await e.getSessionStatus();
    if (!t.unlocked || !t.everydayPublicKey) throw new Error($);
    return n = t.everydayPublicKey, n;
  };
  return {
    async restore() {
      const t = await e.restoreSession();
      return n = t.restored && t.everydayPublicKey ? t.everydayPublicKey : null, l = n ? void 0 : t.why, n ? { pubkey: n } : null;
    },
    whyNotRestored() {
      return l;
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
    async switchAccount(t, r) {
      const i = await v(() => e.accountsSwitch(t), { waiting: r, save: () => e.paySettingsLoad() });
      return i.locked ? { locked: !0 } : (n = i.restored && i.everydayPublicKey ? i.everydayPublicKey : null, n ? { pubkey: n } : null);
    },
    async addAccount(t) {
      await v(() => e.accountsAdd(), { waiting: t, save: () => e.paySettingsLoad() }), n = null;
    },
    async isUnlocked() {
      if (n) return !0;
      const t = await e.getSessionStatus();
      return t.unlocked && t.everydayPublicKey && (n = t.everydayPublicKey), !!t.unlocked;
    },
    getPublicKey() {
      return a();
    },
    async previewBacklogImport(t) {
      return await a(), e.previewBacklogImport(t);
    },
    async importBacklog(t, r) {
      return await a(), Q(t, r, (i) => e.postBacklogImport(i));
    },
    async signBacklog(t) {
      return await a(), e.signBacklog(t);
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
    async exportHandoff(t, r, i, u, p, d) {
      return await a(), e.handoffExport({ recipientPublicKey: t, ...r ? { app: r } : {}, ...i ? { site: i } : {}, ...u ? { remember: !0 } : {}, ...p ? { family: p } : {}, ...d?.length ? { more: [...d] } : {} });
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
    async publicProfileRead() {
      return await a(), e.publicProfileRead();
    },
    async publicProfileSave(t) {
      return await a(), e.publicProfileSave(t);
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
    async itemCurrent(t) {
      return await a(), e.itemCurrent(t);
    },
    async itemSave(t) {
      return await a(), e.itemSave(t);
    },
    guests: {
      async find(t, r) {
        return await a(), e.guestListFind({ subject: t, scope: r });
      },
      async sign(t, r, i, u) {
        return await a(), (await e.guestListSign({ subject: t, scope: r, people: i, ...u !== void 0 ? { replaces: u } : {} })).event;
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
      },
      async notePaid(t, r) {
        return await a(), e.paySettingsSave({ paidPart: { order: t, part: r } });
      },
      async noteTried(t, r) {
        return await a(), e.paySettingsSave({ triedPart: { order: t, part: r } });
      }
    },
    drive: {
      async load() {
        return await a(), e.driveLoad();
      },
      async save(t) {
        return await a(), e.driveSave(t);
      },
      async auth(t, r, i) {
        return await a(), (await e.blossomAuth({ verb: t, server: r, sha256: i })).token;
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
      async begun(t) {
        return (await e.ecashBegun(t)).begun;
      },
      async funding(t) {
        return (await e.ecashFunding(t)).funding;
      },
      seed: {
        async lane(t) {
          return await a(), (await e.ecashLaneGet(t)).state;
        },
        async draw(t, r) {
          return await a(), (await e.ecashDraw(t, r)).state;
        },
        async reserve(t, r, i) {
          return await a(), e.ecashReserve(t, r, i);
        },
        async forward(t, r) {
          return await a(), (await e.ecashForward(t, r)).state;
        },
        async blinded(t, r, i) {
          return await a(), (await e.ecashBlinded(t, r, i)).blinded;
        },
        async unblind(t, r, i) {
          return await a(), (await e.ecashUnblind(t, r, i)).proofs;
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
    async worldBagAdd(t, r, i) {
      return e.worldBagAdd({ item: t, ...r ? { bag: r } : {}, ...i?.length ? { hints: [...i] } : {} });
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
    async sessionsSeal(t, r, i) {
      return e.sessionsSeal({ to: t, text: r, ...i ? { replyTo: i } : {} });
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
    async worldScore(t, r, i, u = {}) {
      return e.worldScore({ world: t, board: r, score: i, ...u.title ? { title: u.title } : {}, ...u.format === "time" ? { format: "time" } : {} });
    },
    async worldAchieve(t, r, i) {
      return e.worldAchieve({ world: t, achievement: r, title: i });
    },
    async acceptHandoff(t) {
      const r = await e.handoffAccept(t);
      return n = r.identity ?? r.everydayPublicKey, { pubkey: n, ...r.deviceGrant ? { deviceGrant: r.deviceGrant, devicePubkey: r.everydayPublicKey } : {}, ...r.vr ? { vr: !0 } : {}, ...r.app ? { app: r.app } : {}, ...r.site ? { site: r.site } : {}, ...r.profile ? { profile: r.profile } : {}, ...r.remember ? { remember: !0 } : {}, ...r.family ? { family: r.family } : {}, ...r.more?.length ? { more: r.more } : {} };
    },
    async appEncrypt(t, r, i = "nip44") {
      return (await e.appEncrypt({ peerPublicKey: t, text: r, scheme: i })).text;
    },
    async appDecrypt(t, r, i = "nip44") {
      return (await e.appDecrypt({ peerPublicKey: t, text: r, scheme: i })).text;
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
    async restoreSignerGrant(t, r, i, u, p, d) {
      const o = await e.signerRestore({ site: t, ...r ? { family: r } : {}, ...i ? { guest: !0 } : {}, ...u ? { asApplication: !0 } : {}, ...p ? { visitor: !0 } : {}, ...u && d ? { permissions: d } : {} });
      return !o.restored || !o.everydayPublicKey || typeof o.until != "number" ? null : (n = o.identity ?? o.everydayPublicKey, {
        pubkey: n,
        ...o.deviceGrant ? { deviceGrant: o.deviceGrant, devicePubkey: o.everydayPublicKey } : {},
        ...o.vr ? { vr: !0 } : {},
        until: o.until,
        ...o.name ? { name: o.name } : {},
        ...o.profile ? { profile: o.profile } : {},
        ...o.check ? { check: o.check } : {},
        ...o.family ? { family: o.family } : {},
        ...o.memberOf ? { memberOf: o.memberOf } : {},
        ...o.more?.length ? { more: o.more } : {},
        ...o.permissions ? { permissions: o.permissions } : {},
        ...o.guest ? { guest: !0 } : {},
        ...o.visitor ? { visitor: !0 } : {},
        ...o.noAsk ? { noAsk: !0 } : {}
      });
    },
    async countSigned(t, r) {
      return (await e.signerCount({ site: t, what: r })).answer;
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
      const i = await e.moveSeal(t, r);
      return i.locked ? "locked" : i.sealed;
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
    async headsetBegin(t, r, i, u, p, d, o) {
      return e.headsetBegin(t, r, i, u, p, d, o);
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
    async vrDelete(t, r, i) {
      return e.vrDelete(t, r, i === !0);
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
    async pairAnswer(t, r, i, u) {
      return await a(), e.pairAnswer(t, r, i, u);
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
  W,
  Y as c,
  M as i
};
