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
  constructor() {
    const e = ["cryptoWorker", ".js"].join(""), n = new URL(e, import.meta.url);
    this.worker = new Worker(n, { type: "module" }), this.worker.addEventListener("message", (t) => {
      const r = t.data;
      if (!r || typeof r != "object") return;
      const i = r;
      if (i.notify === "nip46-auth-url" && typeof i.url == "string") {
        this.onNotification?.(i);
        return;
      }
      if (i.notify === "ecash-sealed") {
        const s = i.id;
        typeof s == "string" && this.sealed.get(s)?.();
        return;
      }
      if (typeof r.id != "string") return;
      const l = this.pending.get(r.id);
      if (l)
        if (this.pending.delete(r.id), clearTimeout(l.timer), r.ok)
          l.resolve(r.result);
        else {
          const s = new Error(r.error);
          s.name = r.errorName ?? "Error", typeof r.errorCode == "string" && (s.code = r.errorCode), l.reject(s);
        }
    });
    const a = (t) => () => this.failAll(t);
    this.worker.addEventListener("error", a("The BitLogin crypto worker stopped unexpectedly.")), this.worker.addEventListener(
      "messageerror",
      a("The BitLogin crypto worker sent an unreadable message.")
    );
  }
  /** Settles every outstanding call with an error. Idempotent. */
  failAll(e) {
    const n = [...this.pending.values()];
    this.pending.clear();
    for (const a of n)
      clearTimeout(a.timer), a.reject(new Error(e));
  }
  /** Loads asked again while the same one is still on its way: the panel shown twice shares one answer, not two in line. */
  inFlight = /* @__PURE__ */ new Map();
  /** Calls to be told when their ecash is sealed in this browser, by call id. */
  sealed = /* @__PURE__ */ new Map();
  call(e, n, a = 6e4) {
    if (!d.has(e))
      return p.has(e) ? this.send(e, n, a) : (this.inFlight.clear(), this.send(e, n, a));
    const t = `${e}:${JSON.stringify(n ?? null)}`, r = this.inFlight.get(t);
    if (r) return r;
    const i = this.send(e, n, a);
    this.inFlight.set(t, i);
    const l = () => this.inFlight.delete(t);
    return i.then(l, l), i;
  }
  send(e, n, a, t) {
    if (this.dead)
      return Promise.reject(new Error(this.deadReason));
    const r = `${Date.now().toString(36)}-${(this.counter++).toString(36)}`;
    t && this.sealed.set(r, t);
    const i = new Promise((s, o) => {
      const u = setTimeout(() => {
        this.pending.delete(r), o(new Error(`BitLogin's ${e} call timed out.`));
      }, a);
      this.pending.set(r, { resolve: s, reject: o, timer: u });
      const h = { id: r, action: e, payload: n };
      this.worker.postMessage(h);
    });
    if (!t) return i;
    const l = () => this.sealed.delete(r);
    return i.then(l, l), i;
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
  pairBegin(e, n) {
    return this.call("pairBegin", { site: e, device: n });
  }
  pairPoll() {
    return this.call("pairPoll", {});
  }
  pairCancel() {
    return this.call("pairCancel", {});
  }
  headsetBegin(e, n, a, t) {
    return this.call("headsetBegin", { site: e, device: n, to: a, ...t ? { create: !0 } : {} });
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
  vrNotice(e) {
    return this.call("vrNotice", { paid: e });
  }
  vrNoticeShown(e) {
    return this.call("vrNotice", { shown: e });
  }
  vrProposeCheck(e) {
    return this.call("vrProposeCheck", { event: e });
  }
  vrDelete(e, n, a) {
    return this.call("vrDelete", { ids: e, reason: n, ...a ? { dry: !0 } : {} });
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
  pairAnswer(e, n, a, t) {
    return this.call("pairAnswer", { offer: e, number: n, ...a ? { family: a } : {}, ...t ? { vr: !0 } : {} });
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
  ecashReserve(e, n, a) {
    return this.call("ecashReserve", { keysetId: e, amounts: n, keyset: a });
  }
  ecashForward(e, n) {
    return this.call("ecashForward", { keysetId: e, next: n });
  }
  ecashBlinded(e, n, a) {
    return this.call("ecashBlinded", { keysetId: e, from: n, count: a });
  }
  ecashUnblind(e, n, a) {
    return this.call("ecashUnblind", { keysetId: e, keyset: n, found: a });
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
    return this.inFlight.clear(), this.send("ecashRoll", e, 6e4, n);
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
async function v(c = {}) {
  const e = new y();
  await e.configure({
    vaultRelayUrls: c.vaultRelays ?? [],
    discoveryRelayUrls: c.discoveryRelays ?? [],
    ...c.deviceKeys === !0 ? { deviceKeys: !0 } : {},
    ...c.vrWay === !0 ? { vrWay: !0 } : {}
  });
  let n = null;
  const a = async () => {
    if (n) return n;
    const t = await e.getSessionStatus();
    if (!t.unlocked || !t.everydayPublicKey) throw new Error(w);
    return n = t.everydayPublicKey, n;
  };
  return {
    async restore() {
      const t = await e.restoreSession();
      return n = t.restored && t.everydayPublicKey ? t.everydayPublicKey : null, n ? { pubkey: n } : null;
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
    async exportHandoff(t, r, i, l, s, o) {
      return await a(), e.handoffExport({ recipientPublicKey: t, ...r ? { app: r } : {}, ...i ? { site: i } : {}, ...l ? { remember: !0 } : {}, ...s ? { family: s } : {}, ...o?.length ? { more: [...o] } : {} });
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
    guests: {
      async find(t, r) {
        return await a(), e.guestListFind({ subject: t, scope: r });
      },
      async sign(t, r, i, l) {
        return await a(), (await e.guestListSign({ subject: t, scope: r, people: i, ...l !== void 0 ? { replaces: l } : {} })).event;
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
      async roll(t, r) {
        return await a(), e.ecashRoll(t, r);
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
    async checkTakenBack(t) {
      return (await e.signerCheck({ site: t })).state;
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
    async worldSeal(t, r) {
      return e.worldSeal({ to: t, text: r });
    },
    async worldUnwrap(t) {
      return (await e.worldUnwrap({ event: t })).message;
    },
    async worldReach(t) {
      return e.worldReach({ relays: t });
    },
    async worldScore(t, r, i, l = {}) {
      return e.worldScore({ world: t, board: r, score: i, ...l.title ? { title: l.title } : {}, ...l.format === "time" ? { format: "time" } : {} });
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
    async restoreSignerGrant(t, r, i, l) {
      const s = await e.signerRestore({ site: t, ...r ? { family: r } : {}, ...i ? { guest: !0 } : {}, ...l ? { asApplication: !0 } : {} });
      return !s.restored || !s.everydayPublicKey || typeof s.until != "number" ? null : (n = s.identity ?? s.everydayPublicKey, {
        pubkey: n,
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
    async touchSignerGrant(t, r, i, l) {
      await e.signerTouch({ site: t, signed: r, ...i ? { signedSensitive: i } : {}, ...l ? { signedPass: l } : {} });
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
      return t.status !== "paired" || !t.everydayPublicKey ? { status: t.status, ...t.number !== void 0 ? { number: t.number } : {} } : (n = t.everydayPublicKey, { status: "paired", got: { pubkey: n, ...t.site ? { site: t.site } : {}, ...t.profile ? { profile: t.profile } : {}, ...t.remember ? { remember: !0 } : {}, ...t.family ? { family: t.family } : {} } });
    },
    async pairCancel() {
      await e.pairCancel();
    },
    async headsetBegin(t, r, i, l) {
      return e.headsetBegin(t, r, i, l);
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
      return await a(), (await e.vrPayments()).payments;
    },
    async vrOff() {
      await e.vrOff();
    },
    async signOutDevice(t) {
      return await a(), e.devicesOut(t);
    },
    async pairAnswer(t, r, i, l) {
      return await a(), e.pairAnswer(t, r, i, l);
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
  y as W,
  v as c
};
