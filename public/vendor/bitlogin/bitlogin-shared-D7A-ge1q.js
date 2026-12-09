import { y as g } from "./bitlogin-shared-B8YGawD_.js";
import { c as v, g as f } from "./bitlogin-shared-D5XTqJvL.js";
import { C as S } from "./bitlogin-shared-CuZh0vL5.js";
const k = ["/connect/", "/sites/", "/pair/", "/signer/", "/headset/", "/speed/", "/demo.html"];
function m() {
  try {
    return g(location.origin) && k.some((o) => location.pathname.startsWith(o));
  } catch {
    return !1;
  }
}
const p = 6e4, u = 26e4, P = 32e4, b = /* @__PURE__ */ new Set(["ecashLoad", "driveLoad", "receiptsLoad", "paySettingsLoad", "blossomServers", "ecashMints"]), O = /* @__PURE__ */ new Set(["ecashPeek", "drivePeek", "receiptsPeek", "lockStatus"]);
function y(o) {
  const e = new Worker(o, { type: "module" });
  return {
    post: (a) => e.postMessage(a),
    listen: (a) => e.addEventListener("message", a),
    failed: (a, s) => {
      e.addEventListener("error", a), e.addEventListener("messageerror", s);
    },
    end: () => e.terminate()
  };
}
function w(o, e) {
  const a = `bitlogin-frame-${crypto.randomUUID()}`, s = o.SharedWorker(e, { type: "module", name: a }), n = s.port;
  return {
    post: (t) => n.postMessage(t),
    listen: (t) => {
      n.addEventListener("message", t), n.start();
    },
    failed: (t, r) => {
      s.addEventListener("error", t), n.addEventListener("messageerror", r);
    },
    // A SharedWorker can't be ended from outside: it is asked to let its session go and close, and the port closed.
    end: () => {
      n.postMessage(S), n.close();
    }
  };
}
class L {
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
  /** `ownStorage: false`: on this frame's own store whatever it was given (the world's side of a carry-over, SA6). */
  constructor(e = {}) {
    const a = ["cryptoWorker", ".js"].join(""), s = new URL(a, import.meta.url);
    if (e.handle) {
      this.onOwnStorage = Promise.resolve(!0), this.attach(w(e.handle, s));
      return;
    }
    if (e.ownStorage === !1 || !v()) {
      this.onOwnStorage = Promise.resolve(!1), this.attach(y(s));
      return;
    }
    const n = f().catch(() => null);
    this.onOwnStorage = n.then((t) => t !== null), n.then((t) => {
      let r = null;
      if (t)
        try {
          r = w(t, s);
        } catch {
        }
      this.attach(r ?? y(s));
    });
  }
  attach(e) {
    if (this.dead) return e.end();
    this.channel = e;
    for (const s of this.early.splice(0)) e.post(s);
    e.listen((s) => {
      const n = s.data;
      if (!n || typeof n != "object") return;
      const t = n;
      if (t.notify === "nip46-auth-url" && typeof t.url == "string") {
        this.onNotification?.(t);
        return;
      }
      if (t.notify === "signed-out") {
        this.onSignedOut?.("storage-cleared");
        return;
      }
      if (t.notify === "taken-back") {
        this.onTakenBack?.();
        return;
      }
      if (t.notify === "ecash-sealed") {
        const i = t.id;
        typeof i == "string" && this.sealed.get(i)?.();
        return;
      }
      if (typeof n.id != "string") return;
      const r = this.pending.get(n.id);
      if (r)
        if (this.pending.delete(n.id), clearTimeout(r.timer), n.ok)
          r.resolve(n.result);
        else {
          const i = new Error(n.error);
          i.name = n.errorName ?? "Error", typeof n.errorCode == "string" && (i.code = n.errorCode), r.reject(i);
        }
    });
    const a = (s) => () => this.failAll(s);
    e.failed(a("The BitLogin crypto worker stopped unexpectedly."), a("The BitLogin crypto worker sent an unreadable message."));
  }
  /** Settles every outstanding call with an error. Idempotent. */
  failAll(e) {
    const a = [...this.pending.values()];
    this.pending.clear();
    for (const s of a)
      clearTimeout(s.timer), s.reject(new Error(e));
  }
  /** Loads asked again while the same one is still on its way: the panel shown twice shares one answer, not two in line. */
  inFlight = /* @__PURE__ */ new Map();
  /** Calls to be told when their ecash is sealed in this browser, by call id. */
  sealed = /* @__PURE__ */ new Map();
  call(e, a, s = p) {
    if (!b.has(e))
      return O.has(e) ? this.send(e, a, s) : (this.inFlight.clear(), this.send(e, a, s));
    const n = `${e}:${JSON.stringify(a ?? null)}`, t = this.inFlight.get(n);
    if (t) return t;
    const r = this.send(e, a, s);
    this.inFlight.set(n, r);
    const i = () => this.inFlight.delete(n);
    return r.then(i, i), r;
  }
  send(e, a, s, n) {
    if (this.dead)
      return Promise.reject(new Error(this.deadReason));
    const t = `${Date.now().toString(36)}-${(this.counter++).toString(36)}`;
    n && this.sealed.set(t, n);
    const r = new Promise((c, l) => {
      const d = setTimeout(() => {
        this.pending.delete(t), l(new Error(`BitLogin's ${e} call timed out.`));
      }, s);
      this.pending.set(t, { resolve: c, reject: l, timer: d });
      const h = { id: t, action: e, payload: a };
      this.channel ? this.channel.post(h) : this.early.push(h);
    });
    if (!n) return r;
    const i = () => this.sealed.delete(t);
    return r.then(i, i), r;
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
  liftReady(e, a) {
    return this.call("liftReady", { site: e, ...a ? { family: a } : {} });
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
  knownVisitor() {
    return this.call("knownVisitor", {});
  }
  guestStatus(e) {
    return this.call("guestStatus", { family: e });
  }
  pairBegin(e, a) {
    return this.call("pairBegin", { site: e, device: a });
  }
  pairPoll() {
    return this.call("pairPoll", {});
  }
  pairCancel() {
    return this.call("pairCancel", {});
  }
  headsetBegin(e, a, s, n, t) {
    return this.call("headsetBegin", { site: e, device: a, to: s, ...n ? { create: !0 } : {}, ...t != null ? { wants: t } : {} });
  }
  headsetSend(e) {
    return this.call("headsetSend", { sealed: e });
  }
  guestSeal(e) {
    return this.call("guestSeal", { to: e });
  }
  pairPick(e, a) {
    return this.call("pairPick", { offer: e, number: a });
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
  vrDelete(e, a, s) {
    return this.call("vrDelete", { ids: e, reason: a, ...s ? { dry: !0 } : {} });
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
  devicesOut(e) {
    return this.call("devicesOut", { deviceKey: e });
  }
  headsetCancel() {
    return this.call("headsetCancel", {});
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
  pairAnswer(e, a, s, n) {
    return this.call("pairAnswer", { offer: e, number: a, ...s ? { family: s } : {}, ...n ? { vr: !0 } : {} });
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
  signerWatch(e, a) {
    return this.call("signerWatch", a ? { on: e, widget: !0 } : { on: e });
  }
  /** The widget inside an application: whether its own session was taken back (docs/take-back.md TB11). */
  widgetCheck(e) {
    return this.call("widgetCheck", e ? { fresh: !0 } : {});
  }
  carryReady(e) {
    return this.call("carryReady", { site: e });
  }
  carrySeal(e, a) {
    return this.call("carrySeal", { site: e, to: a });
  }
  carryOpen(e, a) {
    return this.call("carryOpen", { site: e, sealed: a });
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
  ecashDraw(e, a) {
    return this.call("ecashDraw", { keysetId: e, lane: a });
  }
  ecashReserve(e, a, s) {
    return this.call("ecashReserve", { keysetId: e, amounts: a, keyset: s });
  }
  ecashForward(e, a) {
    return this.call("ecashForward", { keysetId: e, next: a });
  }
  ecashBlinded(e, a, s) {
    return this.call("ecashBlinded", { keysetId: e, from: a, count: s });
  }
  ecashUnblind(e, a, s) {
    return this.call("ecashUnblind", { keysetId: e, keyset: a, found: s });
  }
  ecashTrialOutput(e, a) {
    return this.call("ecashTrialOutput", { keysetId: e, keyset: a });
  }
  ecashRepin(e, a) {
    return this.call("ecashRepin", { keysetId: e, keyset: a });
  }
  ecashSetMints(e) {
    return this.call("ecashSetMints", { mints: e });
  }
  /** `sealed` is called when the new proofs are sealed in this browser, before relays are asked. */
  ecashRoll(e, a) {
    return this.inFlight.clear(), this.send("ecashRoll", e, p, a);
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
    return this.call("nip46Connect", e, u);
  }
  nip46NostrconnectStart(e) {
    return this.call("nip46NostrconnectStart", e);
  }
  nip46NostrconnectAwait() {
    return this.call("nip46NostrconnectAwait", {}, P);
  }
  nip46SignEvent(e) {
    return this.call("nip46SignEvent", e, u);
  }
  nip46Nip44Encrypt(e) {
    return this.call("nip46Nip44Encrypt", e, u);
  }
  nip46Nip44Decrypt(e) {
    return this.call("nip46Nip44Decrypt", e, u);
  }
  nip46Nip04Encrypt(e) {
    return this.call("nip46Nip04Encrypt", e, u);
  }
  nip46Nip04Decrypt(e) {
    return this.call("nip46Nip04Decrypt", e, u);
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
const R = "BitLogin: no session is unlocked. Call restore() first, or have the user sign in once via <bitlogin-auth>.";
async function C(o = {}) {
  const e = new L(o.storageHandle ? { handle: o.storageHandle } : o.ownStorage === !1 ? { ownStorage: !1 } : {});
  await e.configure({
    vaultRelayUrls: o.vaultRelays ?? [],
    discoveryRelayUrls: o.discoveryRelays ?? [],
    ...o.deviceKeys === !0 ? { deviceKeys: !0 } : {},
    ...o.vrWay === !0 ? { vrWay: !0 } : {},
    ...m() ? { ownPage: !0 } : {}
  });
  let a = null, s;
  const n = async () => {
    if (a) return a;
    const t = await e.getSessionStatus();
    if (!t.unlocked || !t.everydayPublicKey) throw new Error(R);
    return a = t.everydayPublicKey, a;
  };
  return {
    async restore() {
      const t = await e.restoreSession();
      return a = t.restored && t.everydayPublicKey ? t.everydayPublicKey : null, s = a ? void 0 : t.why, a ? { pubkey: a } : null;
    },
    whyNotRestored() {
      return s;
    },
    onSignedOut(t) {
      e.onSignedOut = (r) => {
        a = null, t(r);
      };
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
    async switchAccount(t) {
      const r = await e.accountsSwitch(t);
      return r.locked ? { locked: !0 } : (a = r.restored && r.everydayPublicKey ? r.everydayPublicKey : null, a ? { pubkey: a } : null);
    },
    async addAccount() {
      await e.accountsAdd(), a = null;
    },
    async isUnlocked() {
      if (a) return !0;
      const t = await e.getSessionStatus();
      return t.unlocked && t.everydayPublicKey && (a = t.everydayPublicKey), !!t.unlocked;
    },
    getPublicKey() {
      return n();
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
    async exportHandoff(t, r, i, c, l, d) {
      return await n(), e.handoffExport({ recipientPublicKey: t, ...r ? { app: r } : {}, ...i ? { site: i } : {}, ...c ? { remember: !0 } : {}, ...l ? { family: l } : {}, ...d?.length ? { more: [...d] } : {} });
    },
    async lockStatus() {
      return e.lockStatus();
    },
    async lockOpen(t) {
      const r = await e.lockOpen(t);
      return a = r.ok && r.everydayPublicKey ? r.everydayPublicKey : null, { ok: r.ok, left: r.left, removed: r.removed };
    },
    async loadProfile(t = {}) {
      return await n(), (await e.loadProfile(t)).profile ?? null;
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
    async lookCurrent() {
      return await n(), e.lookCurrent();
    },
    async lookSave(t) {
      return await n(), e.lookSave(t);
    },
    guests: {
      async find(t, r) {
        return await n(), e.guestListFind({ subject: t, scope: r });
      },
      async sign(t, r, i, c) {
        return await n(), (await e.guestListSign({ subject: t, scope: r, people: i, ...c !== void 0 ? { replaces: c } : {} })).event;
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
      }
    },
    drive: {
      async load() {
        return await n(), e.driveLoad();
      },
      async save(t) {
        return await n(), e.driveSave(t);
      },
      async auth(t, r, i) {
        return await n(), (await e.blossomAuth({ verb: t, server: r, sha256: i })).token;
      },
      async servers(t) {
        return await n(), e.blossomServers(t === !0);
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
      seed: {
        async lane(t) {
          return await n(), (await e.ecashLaneGet(t)).state;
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
    async worldScore(t, r, i, c = {}) {
      return e.worldScore({ world: t, board: r, score: i, ...c.title ? { title: c.title } : {}, ...c.format === "time" ? { format: "time" } : {} });
    },
    async worldAchieve(t, r, i) {
      return e.worldAchieve({ world: t, achievement: r, title: i });
    },
    async acceptHandoff(t) {
      const r = await e.handoffAccept(t);
      return a = r.identity ?? r.everydayPublicKey, { pubkey: a, ...r.deviceGrant ? { deviceGrant: r.deviceGrant, devicePubkey: r.everydayPublicKey } : {}, ...r.vr ? { vr: !0 } : {}, ...r.app ? { app: r.app } : {}, ...r.site ? { site: r.site } : {}, ...r.profile ? { profile: r.profile } : {}, ...r.remember ? { remember: !0 } : {}, ...r.family ? { family: r.family } : {}, ...r.more?.length ? { more: r.more } : {} };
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
    async restoreSignerGrant(t, r, i, c) {
      const l = await e.signerRestore({ site: t, ...r ? { family: r } : {}, ...i ? { guest: !0 } : {}, ...c ? { asApplication: !0 } : {} });
      return !l.restored || !l.everydayPublicKey || typeof l.until != "number" ? null : (a = l.identity ?? l.everydayPublicKey, {
        pubkey: a,
        ...l.deviceGrant ? { deviceGrant: l.deviceGrant, devicePubkey: l.everydayPublicKey } : {},
        ...l.vr ? { vr: !0 } : {},
        until: l.until,
        ...l.name ? { name: l.name } : {},
        ...l.profile ? { profile: l.profile } : {},
        signed: l.signed ?? [],
        ...l.signedPass ? { signedPass: l.signedPass } : {},
        ...l.check ? { check: l.check } : {},
        ...l.family ? { family: l.family } : {},
        ...l.more?.length ? { more: l.more } : {},
        ...l.permissions ? { permissions: l.permissions, signedSensitive: l.signedSensitive ?? [] } : {},
        ...l.guest ? { guest: !0 } : {}
      });
    },
    async touchSignerGrant(t, r, i, c) {
      await e.signerTouch({ site: t, signed: r, ...i ? { signedSensitive: i } : {}, ...c ? { signedPass: c } : {} });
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
    async headsetBegin(t, r, i, c, l) {
      return e.headsetBegin(t, r, i, c, l);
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
      return await n(), (await e.signedInList()).apps;
    },
    async vrPayments() {
      return await n(), (await e.vrPayments()).payments;
    },
    async vrOff() {
      await e.vrOff();
    },
    async signOutDevice(t) {
      return await n(), e.devicesOut(t);
    },
    async pairAnswer(t, r, i, c) {
      return await n(), e.pairAnswer(t, r, i, c);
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
  L as W,
  C as c,
  m as i
};
