import { f as A, g as R, d as v } from "./bitlogin-shared-Be1PCoJj.js";
import { M as L, aL as E, bd as C } from "./bitlogin-shared-B1eUgpPU.js";
import { F as B, K as P, C as F, s as N, a as D, P as K, b as T, L as M, c as b } from "./bitlogin-shared-C_6aMa-9.js";
const I = ["/connect/", "/sites/", "/pair/", "/signer/", "/headset/", "/device/", "/speed/", "/demo.html"];
function G() {
  try {
    return L(location.origin) && I.some((c) => location.pathname.startsWith(c));
  } catch {
    return !1;
  }
}
const f = 6e4, y = 26e4, U = 32e4, S = 6e5, W = /* @__PURE__ */ new Set(["ecashLoad", "driveLoad", "receiptsLoad", "paySettingsLoad", "blossomServers", "ecashMints"]), _ = /* @__PURE__ */ new Set(["ecashPeek", "drivePeek", "receiptsPeek", "lockStatus"]);
function O(c, e, s) {
  try {
    const a = c(new URL(T, e), { name: M, extendedLifetime: !0 });
    return a.addEventListener("error", s, { once: !0 }), a.port;
  } catch {
    return null;
  }
}
const x = () => typeof SharedWorker == "function" && typeof location < "u" && E(location.origin);
function w(c) {
  const e = new Worker(c, { type: "module" });
  let s = null;
  if (N()) {
    const { port1: l, port2: n } = new MessageChannel();
    s = D(l), e.postMessage({ t: K }, [n]);
  }
  const a = x() ? O((l, n) => new SharedWorker(l, n), c, () => e.postMessage({ t: b })) : null;
  return a && e.postMessage({ t: P }, [a]), {
    post: (l) => e.postMessage(l),
    listen: (l) => e.addEventListener("message", l),
    failed: (l, n) => {
      e.addEventListener("error", l), e.addEventListener("messageerror", n);
    },
    end: () => {
      e.terminate(), s?.();
    }
  };
}
function m(c, e) {
  const s = `bitlogin-frame-${crypto.randomUUID()}`, a = c.SharedWorker(e, { type: "module", name: s }), l = a.port, n = O((t, r) => c.SharedWorker(t, r), e, () => l.postMessage({ t: b }));
  return n && l.postMessage({ t: P }, [n]), {
    post: (t) => l.postMessage(t),
    listen: (t) => {
      l.addEventListener("message", t), l.start();
    },
    failed: (t, r) => {
      a.addEventListener("error", t), l.addEventListener("messageerror", r);
    },
    // A SharedWorker can't be ended from outside: it is asked to let its session go and close, and the port closed.
    end: () => {
      l.postMessage(F), l.close();
    }
  };
}
const k = { id: "bitlogin-worker-started", action: "bitlogin-worker-started" }, H = 8e3;
function Y(c, e, s) {
  let a = c, l = !1, n = !1;
  const t = [];
  let r = null, i = null, u = null;
  const h = () => {
    for (const o of t.splice(0)) a.post(o);
  }, d = () => {
    if (!(n || l || a !== c)) {
      clearTimeout(p), c.end(), s(!1);
      try {
        a = e();
      } catch {
        n = !0, t.length = 0, i?.();
        return;
      }
      r && a.listen(r), i && u && a.failed(i, u), h();
    }
  }, p = setTimeout(d, H);
  c.failed(
    () => {
      if (!n && a === c) return l ? i?.() : d();
    },
    () => {
      if (!n && a === c) return l ? u?.() : d();
    }
  ), c.listen((o) => {
    if (!(n || a !== c)) {
      if (l) return r?.(o);
      o.data?.id === k.id && (clearTimeout(p), l = !0, s(!0), h());
    }
  });
  try {
    c.post(k);
  } catch {
    d();
  }
  return {
    post: (o) => {
      if (n) return i?.();
      !l && a === c ? t.push(o) : a.post(o);
    },
    listen: (o) => {
      r = o, a !== c && a.listen(o);
    },
    failed: (o, g) => {
      i = o, u = g, n ? o() : a !== c && a.failed(o, g);
    },
    end: () => {
      n || (n = !0, clearTimeout(p), t.length = 0, !l && a === c && s(!1), a.end());
    }
  };
}
class Q {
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
  onAgentsChanged = null;
  /** The signer frame's door to file servers, for a site's own folder. Nobody else sets one, and then nothing is sent. */
  onFileAsk = null;
  /** Saves of a site's own worlds under way, and who is told how far each has got. */
  ownSteps = /* @__PURE__ */ new Map();
  /** Locked in another frame, through the lock-keeper: locked here too. */
  onLocked = null;
  /** `ownStorage: false`: on this frame's own store whatever it was given (the world's side of a carry-over, SA6). */
  constructor(e = {}) {
    const s = ["cryptoWorker", ".js"].join(""), a = new URL(s, import.meta.url);
    if (e.handle) {
      this.onOwnStorage = Promise.resolve(!0), this.attach(m(e.handle, a));
      return;
    }
    if (e.ownStorage === !1 || !A()) {
      this.onOwnStorage = Promise.resolve(!1), this.attach(w(a));
      return;
    }
    const l = R().catch(() => null);
    let n;
    this.onOwnStorage = new Promise((t) => n = t), l.then((t) => {
      let r = null;
      if (t)
        try {
          r = Y(m(t, a), () => w(a), n);
        } catch {
        }
      r || n(!1), this.attach(r ?? w(a));
    });
  }
  attach(e) {
    if (this.dead) return e.end();
    this.channel = e;
    for (const a of this.early.splice(0)) e.post(a);
    e.listen((a) => {
      const l = a.data;
      if (!l || typeof l != "object") return;
      const n = l;
      if (n.notify === "nip46-auth-url" && typeof n.url == "string") {
        this.onNotification?.(n);
        return;
      }
      if (n.notify === "signed-out") {
        this.onSignedOut?.("storage-cleared");
        return;
      }
      if (n.notify === "locked") {
        this.onLocked?.();
        return;
      }
      if (n.notify === "taken-back") {
        this.onTakenBack?.();
        return;
      }
      if (n.notify === "agents-changed") {
        this.onAgentsChanged?.();
        return;
      }
      if (n.notify === "file-ask") {
        const { id: r, ask: i } = n, u = (h) => e.post({ t: B, id: r, answer: h });
        (this.onFileAsk?.(i) ?? Promise.resolve(null)).then(u, () => u(null));
        return;
      }
      if (n.notify === "own-step") {
        const { put: r, step: i } = n;
        typeof r == "string" && (i === "sending" || i === "checking" || i === "listing") && this.ownSteps.get(r)?.(i);
        return;
      }
      if (n.notify === "ecash-sealed") {
        const r = n.id;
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
    const s = (a) => () => this.failAll(a);
    e.failed(s("The BitLogin crypto worker stopped unexpectedly."), s("The BitLogin crypto worker sent an unreadable message."));
  }
  /** Settles every outstanding call with an error. Idempotent. */
  failAll(e) {
    const s = [...this.pending.values()];
    this.pending.clear();
    for (const a of s)
      clearTimeout(a.timer), a.reject(new Error(e));
  }
  /** Loads asked again while the same one is still on its way: the panel shown twice shares one answer, not two in line. */
  inFlight = /* @__PURE__ */ new Map();
  /** Calls to be told when their ecash is sealed in this browser, by call id. */
  sealed = /* @__PURE__ */ new Map();
  call(e, s, a = f) {
    if (!W.has(e))
      return _.has(e) ? this.send(e, s, a) : (this.inFlight.clear(), this.send(e, s, a));
    const l = `${e}:${JSON.stringify(s ?? null)}`, n = this.inFlight.get(l);
    if (n) return n;
    const t = this.send(e, s, a);
    this.inFlight.set(l, t);
    const r = () => this.inFlight.delete(l);
    return t.then(r, r), t;
  }
  send(e, s, a, l) {
    if (this.dead)
      return Promise.reject(new Error(this.deadReason));
    const n = `${Date.now().toString(36)}-${(this.counter++).toString(36)}`;
    l && this.sealed.set(n, l);
    const t = new Promise((i, u) => {
      const h = setTimeout(() => {
        this.pending.delete(n), u(new Error(`BitLogin's ${e} call timed out.`));
      }, a);
      this.pending.set(n, { resolve: i, reject: u, timer: h });
      const d = { id: n, action: e, payload: s };
      this.channel ? this.channel.post(d) : this.early.push(d);
    });
    if (!l) return t;
    const r = () => this.sealed.delete(n);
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
  wordsWaiting() {
    return this.call("wordsWaiting", {});
  }
  wordsSaved() {
    return this.call("wordsSaved", {});
  }
  restoreSession() {
    return this.call("restoreSession", {});
  }
  handoffBegin() {
    return this.call("handoffBegin", {});
  }
  allowedStands(e) {
    return this.call("allowedStands", e);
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
  relayPublish(e) {
    return this.call("relayPublish", e);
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
  agentsSessions() {
    return this.call("agentsSessions", {});
  }
  agentsComment(e) {
    return this.call("agentsComment", e);
  }
  agentsComments(e) {
    return this.call("agentsComments", { ids: e });
  }
  agentsAllowed(e) {
    return this.call("agentsAllowed", e ? { fresh: e } : {});
  }
  siteYesList(e) {
    return this.call("siteYesList", e ? { kept: !0 } : {});
  }
  ownAllowed(e) {
    return this.call("ownAllowed", e ? { fresh: e } : {});
  }
  async ownPut(e, s) {
    const a = crypto.randomUUID();
    this.ownSteps.set(a, s);
    try {
      return await this.call("ownPut", { ...e, put: a }, S);
    } finally {
      this.ownSteps.delete(a);
    }
  }
  ownWorlds() {
    return this.call("ownWorlds", {});
  }
  ownVersions(e) {
    return this.call("ownVersions", { key: e });
  }
  ownGet(e) {
    return this.call("ownGet", { file: e }, S);
  }
  ownName(e, s) {
    return this.call("ownName", { file: e, name: s });
  }
  ownRemove(e) {
    return this.call("ownRemove", { file: e });
  }
  siteYesSet(e, s, a, l = !1) {
    return this.call("siteYesSet", { site: e, on: s, ...a ? { what: a } : {}, ...l ? { bitrelay: l } : {} });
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
  headsetBegin(e, s, a, l, n, t, r, i) {
    return this.call("headsetBegin", { site: e, device: s, ...a ? { to: a } : {}, ...l ? { create: !0 } : {}, ...n != null ? { wants: n } : {}, ...t ? { account: t } : {}, ...r !== void 0 ? { scanned: r } : {}, ...i ? { own: !0 } : {} });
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
  vrDelete(e, s, a) {
    return this.call("vrDelete", { ids: e, reason: s, ...a ? { dry: !0 } : {} });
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
  pairEnd(e, s = !1) {
    return this.call("pairEnd", { offer: e, ...s ? { failed: !0 } : {} });
  }
  pairAnswer(e, s, a, l) {
    return this.call("pairAnswer", { offer: e, number: s, ...a ? { family: a } : {}, ...l ? { vr: !0 } : {} });
  }
  pairOutcome() {
    return this.call("pairOutcome", {});
  }
  signerCount(e) {
    return this.call("signerCount", e);
  }
  signedOutOf(e) {
    return this.call("signedOutOf", e);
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
  sealedInside(e) {
    return this.call("sealedInside", e);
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
  blossomServers(e = !1, s = !1) {
    return this.call("blossomServers", { ...e ? { ranked: e } : {}, ...s ? { surely: s } : {} });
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
  ecashNoteLists(e) {
    return this.call("ecashNoteLists", { seen: e });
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
  ecashReserve(e, s, a) {
    return this.call("ecashReserve", { keysetId: e, amounts: s, keyset: a });
  }
  ecashForward(e, s) {
    return this.call("ecashForward", { keysetId: e, next: s });
  }
  ecashBlinded(e, s, a) {
    return this.call("ecashBlinded", { keysetId: e, from: s, count: a });
  }
  ecashUnblind(e, s, a) {
    return this.call("ecashUnblind", { keysetId: e, keyset: s, found: a });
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
    return this.call("nip46NostrconnectAwait", {}, U);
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
  proveSelf(e) {
    return this.call("proveSelf", e);
  }
  signOutAsk(e) {
    return this.call("signOutAsk", { sites: e });
  }
  signOutTold() {
    return this.call("signOutTold", {});
  }
  logout(e = []) {
    return this.call("logout", e.length ? { tell: e } : {});
  }
  terminate(e) {
    this.dead = !0, e && (this.deadReason = e), this.channel?.end(), this.early.length = 0, this.failAll(this.deadReason);
  }
}
async function V(c, e, s) {
  const a = c.events.map(({ id: t }) => ({ id: t, status: "not-tried" })), l = new TextEncoder();
  let n = 0;
  for (; n < c.events.length; ) {
    let t = Math.min(n + 20, c.events.length);
    for (; t > n && l.encode(JSON.stringify({ events: c.events.slice(n, t) })).length > 1024 * 1024; ) t--;
    if (t === n || !await e().catch(() => !1)) break;
    const r = c.events.slice(n, t);
    let i = null;
    try {
      i = C(r, await s({ ...c, events: r }));
    } catch {
    }
    if (!i) {
      for (let u = n; u < t; u++) a[u].status = "unknown";
      break;
    }
    if (a.splice(n, i.length, ...i), i.some(({ status: u }) => u !== "stored" && u !== "duplicate")) break;
    n = t;
  }
  return { results: a };
}
const $ = "BitLogin: no session is unlocked. Call restore() first, or have the user sign in once via <bitlogin-auth>.";
async function X(c = {}) {
  const e = new Q(c.storageHandle ? { handle: c.storageHandle } : c.ownStorage === !1 ? { ownStorage: !1 } : {}), { signal: s } = c;
  s?.aborted ? e.terminate() : s?.addEventListener("abort", () => e.terminate(), { once: !0 }), await e.configure({
    vaultRelayUrls: c.vaultRelays ?? [],
    discoveryRelayUrls: c.discoveryRelays ?? [],
    ...c.deviceKeys === !0 ? { deviceKeys: !0 } : {},
    ...c.vrWay === !0 ? { vrWay: !0 } : {},
    ...G() ? { ownPage: !0 } : {}
  });
  let a = null, l;
  const n = async () => {
    if (a) return a;
    const t = await e.getSessionStatus();
    if (!t.unlocked || !t.everydayPublicKey) throw new Error($);
    return a = t.everydayPublicKey, a;
  };
  return {
    async restore() {
      const t = await e.restoreSession();
      return a = t.restored && t.everydayPublicKey && !t.wordsUnsaved ? t.everydayPublicKey : null, l = a ? void 0 : t.wordsUnsaved ? "WordsUnsaved" : t.why, a ? { pubkey: a } : null;
    },
    whyNotRestored() {
      return l;
    },
    onSignedOut(t) {
      e.onSignedOut = (r) => {
        a = null, t(r);
      };
    },
    carryFiles(t) {
      e.onFileAsk = t;
    },
    onAgentsChanged(t) {
      e.onAgentsChanged = t;
    },
    async agentsSessions() {
      return e.agentsSessions();
    },
    async agentsComment(t) {
      return e.agentsComment(t);
    },
    async agentsComments(t) {
      return e.agentsComments(t);
    },
    async agentsAllowed(t) {
      return (await e.agentsAllowed(t)).allowed;
    },
    async ownAllowed(t) {
      return (await e.ownAllowed(t)).allowed;
    },
    ownPut: (t, r) => e.ownPut(t, r),
    ownWorlds: () => e.ownWorlds(),
    ownVersions: (t) => e.ownVersions(t),
    ownGet: (t) => e.ownGet(t),
    ownName: (t, r) => e.ownName(t, r),
    ownRemove: (t) => e.ownRemove(t),
    async siteYesList(t) {
      return await n(), e.siteYesList(t);
    },
    async siteYesSet(t, r, i, u) {
      return await n(), e.siteYesSet(t, r, i, u);
    },
    onTakenBack(t) {
      e.onTakenBack = () => {
        a = null, t();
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
      return i.locked ? { locked: !0 } : (a = i.restored && i.everydayPublicKey ? i.everydayPublicKey : null, a ? { pubkey: a } : null);
    },
    async addAccount(t) {
      await v(() => e.accountsAdd(), { waiting: t, save: () => e.paySettingsLoad() }), a = null;
    },
    async isUnlocked() {
      if (a) return !0;
      const t = await e.getSessionStatus();
      return t.unlocked && t.everydayPublicKey && (a = t.everydayPublicKey), !!t.unlocked;
    },
    getPublicKey() {
      return n();
    },
    async previewBacklogImport(t) {
      return await n(), e.previewBacklogImport(t);
    },
    async importBacklog(t, r) {
      return await n(), V(t, r, (i) => e.postBacklogImport(i));
    },
    async signBacklog(t) {
      return await n(), e.signBacklog(t);
    },
    async signEvent(t) {
      return await n(), e.signEvent(t);
    },
    async nip44Encrypt(t, r) {
      return await n(), (await e.nip44Encrypt({ peerPublicKey: t, plaintext: r })).ciphertext;
    },
    async nip44Decrypt(t, r) {
      return await n(), (await e.nip44Decrypt({ peerPublicKey: t, payload: r })).plaintext;
    },
    async beginHandoff() {
      return (await e.handoffBegin()).recipientPublicKey;
    },
    async exportHandoff(t, r, i, u, h, d, p) {
      return await n(), e.handoffExport({ recipientPublicKey: t, ...r ? { app: r } : {}, ...i ? { site: i } : {}, ...u ? { remember: !0 } : {}, ...h ? { family: h } : {}, ...d?.length ? { more: [...d] } : {}, ...p ? { at: p } : {} });
    },
    async allowedStands(t) {
      return await n(), (await e.allowedStands(t)).stands;
    },
    async proveSelf(t) {
      await n(), await e.proveSelf(t);
    },
    async lockStatus() {
      return e.lockStatus();
    },
    async lockOpen(t) {
      const r = await e.lockOpen(t);
      return a = r.ok && r.everydayPublicKey && !r.wordsUnsaved ? r.everydayPublicKey : null, { ok: r.ok, left: r.left, removed: r.removed, ...r.wordsUnsaved ? { wordsUnsaved: !0 } : {} };
    },
    async loadProfile(t = {}) {
      return await n(), (await e.loadProfile(t)).profile ?? null;
    },
    async publicProfileRead() {
      return await n(), e.publicProfileRead();
    },
    async publicProfileSave(t) {
      return await n(), e.publicProfileSave(t);
    },
    async profileContent() {
      return await n(), e.profileContent();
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
      return await n(), e.lookCurrent();
    },
    async lookSave(t) {
      return await n(), e.lookSave(t);
    },
    async itemCurrent(t) {
      return await n(), e.itemCurrent(t);
    },
    async itemSave(t) {
      return await n(), e.itemSave(t);
    },
    guests: {
      async find(t, r) {
        return await n(), e.guestListFind({ subject: t, scope: r });
      },
      async sign(t, r, i, u) {
        return await n(), (await e.guestListSign({ subject: t, scope: r, people: i, replaces: u })).event;
      }
    },
    pay: {
      async profile(t) {
        return await n(), e.payProfile(t);
      },
      async listing(t, r) {
        return await n(), e.payListing({ coordinate: t, relays: r });
      },
      async auth(t) {
        return await n(), (await e.unlockAuth(t)).token;
      },
      async receipts() {
        return await n(), e.receiptsLoad();
      },
      async receiptsPeek() {
        return await n(), e.receiptsPeek();
      },
      async keep(t) {
        return await n(), e.receiptsKeep(t);
      },
      async settings() {
        return await n(), e.paySettingsLoad();
      },
      async setLimit(t) {
        return await n(), e.paySettingsSave({ limitSats: t });
      },
      async keepOrder(t) {
        return await n(), e.paySettingsSave({ addOrder: t });
      },
      async dropOrder(t) {
        return await n(), e.paySettingsSave({ removeOrder: t });
      },
      async notePaid(t, r) {
        return await n(), e.paySettingsSave({ paidPart: { order: t, part: r } });
      },
      async noteTried(t, r) {
        return await n(), e.paySettingsSave({ triedPart: { order: t, part: r } });
      }
    },
    drive: {
      pubkey: () => n(),
      async load() {
        return await n(), e.driveLoad();
      },
      async save(t) {
        return await n(), e.driveSave(t);
      },
      async auth(t, r, i) {
        return await n(), (await e.blossomAuth({ verb: t, server: r, sha256: i })).token;
      },
      async servers(t, r) {
        return await n(), e.blossomServers(t === !0, r === !0);
      },
      async peek() {
        return await n(), e.drivePeek();
      },
      async setServers(t) {
        return await n(), (await e.blossomSetServers(t)).mine;
      }
    },
    ecash: {
      async load() {
        return await n(), e.ecashLoad();
      },
      async setMints(t) {
        return await n(), e.ecashSetMints(t);
      },
      async canKeep() {
        return (await e.ecashCanKeep()).keep;
      },
      async roll(t, r) {
        return e.ecashRoll(t, r);
      },
      async recommended() {
        return await n(), (await e.ecashMints()).mints;
      },
      async peek() {
        return await n(), e.ecashPeek();
      },
      async begun(t) {
        return (await e.ecashBegun(t)).begun;
      },
      async funding(t) {
        return (await e.ecashFunding(t)).funding;
      },
      seed: {
        async lane(t) {
          return await n(), (await e.ecashLaneGet(t)).state;
        },
        async shared(t) {
          return await n(), (await e.ecashLaneGet(t)).shared;
        },
        async draw(t, r) {
          return await n(), (await e.ecashDraw(t, r)).state;
        },
        async reserve(t, r, i) {
          return await n(), e.ecashReserve(t, r, i);
        },
        async forward(t, r) {
          return await n(), (await e.ecashForward(t, r)).state;
        },
        async blinded(t, r, i) {
          return await n(), (await e.ecashBlinded(t, r, i)).blinded;
        },
        async unblind(t, r, i) {
          return await n(), (await e.ecashUnblind(t, r, i)).proofs;
        },
        async trialOutput(t, r) {
          return await n(), (await e.ecashTrialOutput(t, r)).output;
        },
        async repin(t, r) {
          await n(), await e.ecashRepin(t, r);
        }
      },
      async noteLists(t) {
        return await n(), e.ecashNoteLists(t);
      },
      async keepTrial(t) {
        return await n(), e.ecashKeepTrial(t);
      }
    },
    async takeBack(t) {
      return await n(), e.takeBack(t);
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
    async relayPublish(t, r) {
      return e.relayPublish({ event: t, ...r ? { earlier: r } : {} });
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
      return await n(), e.sessionsRelayLoad();
    },
    async sessionsRelaySave(t) {
      return await n(), e.sessionsRelaySave(t);
    },
    async worldScore(t, r, i, u = {}) {
      return e.worldScore({ world: t, board: r, score: i, ...u.title ? { title: u.title } : {}, ...u.format === "time" ? { format: "time" } : {} });
    },
    async worldAchieve(t, r, i) {
      return e.worldAchieve({ world: t, achievement: r, title: i });
    },
    async acceptHandoff(t) {
      const r = await e.handoffAccept(t);
      return a = r.identity ?? r.everydayPublicKey, { pubkey: a, ...r.deviceGrant ? { deviceGrant: r.deviceGrant, devicePubkey: r.everydayPublicKey } : {}, ...r.vr ? { vr: !0 } : {}, ...r.beside ? { beside: !0 } : {}, ...r.app ? { app: r.app } : {}, ...r.site ? { site: r.site } : {}, ...r.profile ? { profile: r.profile } : {}, ...r.remember ? { remember: !0 } : {}, ...r.family ? { family: r.family } : {}, ...r.more?.length ? { more: r.more } : {} };
    },
    async appEncrypt(t, r, i = "nip44") {
      return (await e.appEncrypt({ peerPublicKey: t, text: r, scheme: i })).text;
    },
    async appDecrypt(t, r, i = "nip44") {
      return (await e.appDecrypt({ peerPublicKey: t, text: r, scheme: i })).text;
    },
    async sealedInside(t) {
      return (await e.sealedInside(t)).sealed;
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
    async restoreSignerGrant(t, r, i, u, h, d, p) {
      const o = await e.signerRestore({ site: t, ...r ? { family: r } : {}, ...i ? { guest: !0 } : {}, ...u ? { asApplication: !0 } : {}, ...h ? { visitor: !0 } : {}, ...u && d ? { permissions: d } : {}, ...p ? { onlyGuest: !0 } : {} });
      return !o.restored || !o.everydayPublicKey || typeof o.until != "number" ? null : (a = o.identity ?? o.everydayPublicKey, {
        pubkey: a,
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
        ...o.lockOn ? { lockOn: !0 } : {},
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
    async forgetSignerGrant(t, r, i) {
      await e.signerForget({ site: t, ...r ? { family: r } : {}, ...i ? { byPress: !0 } : {} });
    },
    async signedOutOf(t, r) {
      return (await e.signedOutOf({ site: t, ...r ? { family: r } : {} })).out;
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
      return t.status !== "paired" || !t.everydayPublicKey ? { status: t.status, ...t.number !== void 0 ? { number: t.number } : {} } : (a = t.everydayPublicKey, { status: "paired", got: { pubkey: a, ...t.site ? { site: t.site } : {}, ...t.profile ? { profile: t.profile } : {}, ...t.remember ? { remember: !0 } : {}, ...t.family ? { family: t.family } : {} } });
    },
    async pairCancel() {
      await e.pairCancel();
    },
    async headsetBegin(t, r, i, u, h, d, p, o) {
      return e.headsetBegin(t, r, i, u, h, d, p, o);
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
    async pairEnd(t, r) {
      await e.pairEnd(t, r);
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
      return await n(), (await e.signedInList()).apps;
    },
    async vrPayments() {
      return await n(), (await e.vrPayments()).payments;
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
      return await n(), e.devicesOut(t);
    },
    async pairAnswer(t, r, i, u) {
      return await n(), e.pairAnswer(t, r, i, u);
    },
    async pairOutcome() {
      return (await e.pairOutcome()).signedIn;
    },
    async logout() {
      await e.logout(), a = null;
    },
    destroy() {
      e.terminate("BitLogin headless signer was destroyed."), a = null;
    }
  };
}
export {
  Q as W,
  X as c,
  G as i
};
