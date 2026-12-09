const d = /* @__PURE__ */ new Set(["ecashLoad", "driveLoad", "receiptsLoad", "paySettingsLoad", "blossomServers", "ecashMints"]), p = /* @__PURE__ */ new Set(["ecashPeek", "drivePeek", "receiptsPeek", "lockStatus"]);
class y {
  worker;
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
  constructor() {
    const e = ["cryptoWorker", ".js"].join(""), a = new URL(e, import.meta.url);
    this.worker = new Worker(a, { type: "module" }), this.worker.addEventListener("message", (n) => {
      const t = n.data;
      if (!t || typeof t != "object") return;
      const r = t;
      if (r.notify === "nip46-auth-url" && typeof r.url == "string") {
        this.onNotification?.(r);
        return;
      }
      if (r.notify === "signed-out") {
        this.onSignedOut?.("storage-cleared");
        return;
      }
      if (r.notify === "taken-back") {
        this.onTakenBack?.();
        return;
      }
      if (r.notify === "ecash-sealed") {
        const c = r.id;
        typeof c == "string" && this.sealed.get(c)?.();
        return;
      }
      if (typeof t.id != "string") return;
      const i = this.pending.get(t.id);
      if (i)
        if (this.pending.delete(t.id), clearTimeout(i.timer), t.ok)
          i.resolve(t.result);
        else {
          const c = new Error(t.error);
          c.name = t.errorName ?? "Error", typeof t.errorCode == "string" && (c.code = t.errorCode), i.reject(c);
        }
    });
    const l = (n) => () => this.failAll(n);
    this.worker.addEventListener("error", l("The BitLogin crypto worker stopped unexpectedly.")), this.worker.addEventListener(
      "messageerror",
      l("The BitLogin crypto worker sent an unreadable message.")
    );
  }
  /** Settles every outstanding call with an error. Idempotent. */
  failAll(e) {
    const a = [...this.pending.values()];
    this.pending.clear();
    for (const l of a)
      clearTimeout(l.timer), l.reject(new Error(e));
  }
  /** Loads asked again while the same one is still on its way: the panel shown twice shares one answer, not two in line. */
  inFlight = /* @__PURE__ */ new Map();
  /** Calls to be told when their ecash is sealed in this browser, by call id. */
  sealed = /* @__PURE__ */ new Map();
  call(e, a, l = 6e4) {
    if (!d.has(e))
      return p.has(e) ? this.send(e, a, l) : (this.inFlight.clear(), this.send(e, a, l));
    const n = `${e}:${JSON.stringify(a ?? null)}`, t = this.inFlight.get(n);
    if (t) return t;
    const r = this.send(e, a, l);
    this.inFlight.set(n, r);
    const i = () => this.inFlight.delete(n);
    return r.then(i, i), r;
  }
  send(e, a, l, n) {
    if (this.dead)
      return Promise.reject(new Error(this.deadReason));
    const t = `${Date.now().toString(36)}-${(this.counter++).toString(36)}`;
    n && this.sealed.set(t, n);
    const r = new Promise((c, s) => {
      const u = setTimeout(() => {
        this.pending.delete(t), s(new Error(`BitLogin's ${e} call timed out.`));
      }, l);
      this.pending.set(t, { resolve: c, reject: s, timer: u });
      const h = { id: t, action: e, payload: a };
      this.worker.postMessage(h);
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
  headsetBegin(e, a, l, n, t) {
    return this.call("headsetBegin", { site: e, device: a, to: l, ...n ? { create: !0 } : {}, ...t != null ? { wants: t } : {} });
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
  vrDelete(e, a, l) {
    return this.call("vrDelete", { ids: e, reason: a, ...l ? { dry: !0 } : {} });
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
  pairAnswer(e, a, l, n) {
    return this.call("pairAnswer", { offer: e, number: a, ...l ? { family: l } : {}, ...n ? { vr: !0 } : {} });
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
  signerWatch(e) {
    return this.call("signerWatch", { on: e });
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
  ecashReserve(e, a, l) {
    return this.call("ecashReserve", { keysetId: e, amounts: a, keyset: l });
  }
  ecashForward(e, a) {
    return this.call("ecashForward", { keysetId: e, next: a });
  }
  ecashBlinded(e, a, l) {
    return this.call("ecashBlinded", { keysetId: e, from: a, count: l });
  }
  ecashUnblind(e, a, l) {
    return this.call("ecashUnblind", { keysetId: e, keyset: a, found: l });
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
    return this.inFlight.clear(), this.send("ecashRoll", e, 6e4, a);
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
    return this.call("nip46Connect", e, 26e4);
  }
  nip46NostrconnectStart(e) {
    return this.call("nip46NostrconnectStart", e);
  }
  nip46NostrconnectAwait() {
    return this.call("nip46NostrconnectAwait", {}, 32e4);
  }
  nip46SignEvent(e) {
    return this.call("nip46SignEvent", e, 26e4);
  }
  nip46Nip44Encrypt(e) {
    return this.call("nip46Nip44Encrypt", e, 26e4);
  }
  nip46Nip44Decrypt(e) {
    return this.call("nip46Nip44Decrypt", e, 26e4);
  }
  nip46Nip04Encrypt(e) {
    return this.call("nip46Nip04Encrypt", e, 26e4);
  }
  nip46Nip04Decrypt(e) {
    return this.call("nip46Nip04Decrypt", e, 26e4);
  }
  nip46Disconnect() {
    return this.call("nip46Disconnect", {});
  }
  logout() {
    return this.call("logout", {});
  }
  terminate(e) {
    this.dead = !0, e && (this.deadReason = e), this.worker.terminate(), this.failAll(this.deadReason);
  }
}
const w = "BitLogin: no session is unlocked. Call restore() first, or have the user sign in once via <bitlogin-auth>.";
async function v(o = {}) {
  const e = new y();
  await e.configure({
    vaultRelayUrls: o.vaultRelays ?? [],
    discoveryRelayUrls: o.discoveryRelays ?? [],
    ...o.deviceKeys === !0 ? { deviceKeys: !0 } : {},
    ...o.vrWay === !0 ? { vrWay: !0 } : {}
  });
  let a = null, l;
  const n = async () => {
    if (a) return a;
    const t = await e.getSessionStatus();
    if (!t.unlocked || !t.everydayPublicKey) throw new Error(w);
    return a = t.everydayPublicKey, a;
  };
  return {
    async restore() {
      const t = await e.restoreSession();
      return a = t.restored && t.everydayPublicKey ? t.everydayPublicKey : null, l = a ? void 0 : t.why, a ? { pubkey: a } : null;
    },
    whyNotRestored() {
      return l;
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
    async exportHandoff(t, r, i, c, s, u) {
      return await n(), e.handoffExport({ recipientPublicKey: t, ...r ? { app: r } : {}, ...i ? { site: i } : {}, ...c ? { remember: !0 } : {}, ...s ? { family: s } : {}, ...u?.length ? { more: [...u] } : {} });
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
      const s = await e.signerRestore({ site: t, ...r ? { family: r } : {}, ...i ? { guest: !0 } : {}, ...c ? { asApplication: !0 } : {} });
      return !s.restored || !s.everydayPublicKey || typeof s.until != "number" ? null : (a = s.identity ?? s.everydayPublicKey, {
        pubkey: a,
        ...s.deviceGrant ? { deviceGrant: s.deviceGrant, devicePubkey: s.everydayPublicKey } : {},
        ...s.vr ? { vr: !0 } : {},
        until: s.until,
        ...s.name ? { name: s.name } : {},
        ...s.profile ? { profile: s.profile } : {},
        signed: s.signed ?? [],
        ...s.signedPass ? { signedPass: s.signedPass } : {},
        ...s.check ? { check: s.check } : {},
        ...s.family ? { family: s.family } : {},
        ...s.more?.length ? { more: s.more } : {},
        ...s.permissions ? { permissions: s.permissions, signedSensitive: s.signedSensitive ?? [] } : {},
        ...s.guest ? { guest: !0 } : {}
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
    async headsetBegin(t, r, i, c, s) {
      return e.headsetBegin(t, r, i, c, s);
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
  y as W,
  v as c
};
