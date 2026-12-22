import {
  NO_ANSWER_HOLD,
  askOwn,
  askSoon,
  askWell,
  createNoAnswer,
  sendWell
} from "./shared-ZYUFTGV2.js";
import {
  leavingOnPurpose,
  sendLastWords
} from "./shared-KZVZT63N.js";
import {
  resumeFullscreen
} from "./shared-WPMH4MWO.js";
import {
  CLIENT_WORD_MS,
  arriveAs,
  arriveWith,
  arrivedSettings,
  copiedRefused,
  currentForm,
  currentSettings,
  framed,
  onClientHas,
  reportSettings
} from "./shared-KHPXV2L6.js";

// packages/sdk/src/noted.ts
var noteTaker = null;
function takeNotes(taker) {
  noteTaker = taker;
}
var noteWorld = (event, values) => {
  try {
    noteTaker?.(event, values);
  } catch {
  }
};

// packages/sdk/src/lead-hand.ts
var LEAD_HAND = { degrees: 2, metres: 0.02, withinS: 0.5 };
var angleBetween = (a, b) => {
  const la = Math.hypot(a[0], a[1], a[2]);
  const lb = Math.hypot(b[0], b[1], b[2]);
  if (la === 0 || lb === 0) return 0;
  const cos = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb);
  return Math.acos(Math.min(1, Math.max(-1, cos))) * 180 / Math.PI;
};
function createLeadHand(o = {}) {
  const degrees = o.degrees ?? LEAD_HAND.degrees;
  const metres = o.metres ?? LEAD_HAND.metres;
  const withinS = o.withinS ?? LEAD_HAND.withinS;
  let lead = null;
  const since = /* @__PURE__ */ new Map();
  return {
    pressed(hand) {
      lead = hand;
      since.clear();
    },
    order(hands, now) {
      const shown3 = hands.flatMap((p, i) => p ? [i] : []);
      for (const i of [...since.keys()]) if (!hands[i]) since.delete(i);
      if (lead !== null && !hands[lead]) lead = null;
      for (const i of shown3) {
        const pose = hands[i];
        const was = since.get(i);
        if (!was || i === lead || now - was.t > withinS) {
          since.set(i, { pose, t: now });
          continue;
        }
        const moved = Math.hypot(pose.at[0] - was.pose.at[0], pose.at[1] - was.pose.at[1], pose.at[2] - was.pose.at[2]);
        if (moved > metres || angleBetween(pose.toward, was.pose.toward) > degrees) {
          lead = i;
          since.clear();
          for (const j of shown3) since.set(j, { pose: hands[j], t: now });
          break;
        }
      }
      if (lead === null && shown3.length > 0) lead = shown3[shown3.length - 1];
      return lead === null ? shown3 : [lead, ...shown3.filter((i) => i !== lead)];
    },
    get lead() {
      return lead;
    }
  };
}

// packages/sdk/src/index.ts
import {
  arrivalParam,
  buildAirlockUrl,
  buildArrivalUrl,
  buildWayUrl,
  checkDestination,
  signerAt,
  readMainPlace,
  decodeArrival,
  doorFor,
  fromLocal,
  KIT_VERSION,
  localMap,
  parseManifest,
  stripArrivalParam,
  toLocal,
  verifyRoomPass as verifyRoomPass2,
  WELL_KNOWN_PATH
} from "@nswp/core";

// packages/sdk/src/devices-out.ts
import { DEFAULT_RELAYS, DEVICES_OUT_D, DEVICES_OUT_KIND, isHex64, parseDevicesOut } from "@nswp/core";
var DEVICES_OUT_EVERY_MS = 24 * 3600 * 1e3;
var DEVICES_OUT_RETRY_MS = 3600 * 1e3;
var DEVICES_OUT_KEPT = 200;
var KEY = "nswp:devices-out";
function createDevicesOut(opts = {}) {
  const now = opts.now ?? (() => Date.now());
  const store = () => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  };
  let kept = null;
  const read = () => {
    if (kept) return kept;
    try {
      const got = JSON.parse(store()?.getItem(KEY) ?? "{}");
      kept = got && typeof got === "object" && !Array.isArray(got) ? got : {};
    } catch {
      kept = {};
    }
    return kept;
  };
  const write = () => {
    const all = read();
    const names = Object.keys(all);
    if (names.length > DEVICES_OUT_KEPT) {
      for (const name of names.sort((a, b) => all[a].at - all[b].at).slice(0, names.length - DEVICES_OUT_KEPT)) delete all[name];
    }
    try {
      store()?.setItem(KEY, JSON.stringify(all));
    } catch {
    }
  };
  const tried = /* @__PURE__ */ new Map();
  const asking = /* @__PURE__ */ new Map();
  const known = (identity) => {
    const entry = read()[identity];
    if (!entry || !Array.isArray(entry.out)) return void 0;
    return new Map(entry.out.filter((e) => Array.isArray(e) && isHex64(e[0]) && Number.isSafeInteger(e[1])));
  };
  return {
    known,
    ask(identity) {
      if (!isHex64(identity)) return Promise.resolve(void 0);
      const at = now();
      if (at - (read()[identity]?.at ?? 0) < DEVICES_OUT_EVERY_MS || at - (tried.get(identity) ?? -Infinity) < DEVICES_OUT_RETRY_MS) return Promise.resolve(known(identity));
      const already = asking.get(identity);
      if (already) return already;
      const going = askOwn({ kinds: [DEVICES_OUT_KIND], authors: [identity], "#d": [DEVICES_OUT_D] }, identity, { usual: opts.relays ?? DEFAULT_RELAYS, ...opts.query ? { query: opts.query } : {}, now }).then((got) => {
        if (got.state === "unreached") {
          tried.set(identity, at);
          return known(identity);
        }
        const newest = got.events.filter((e) => e.pubkey === identity).sort((a, b) => b.created_at - a.created_at);
        let out = /* @__PURE__ */ new Map();
        for (const e of newest) {
          const parsed = parseDevicesOut(e, identity);
          if (parsed.ok) {
            out = parsed.value;
            break;
          }
        }
        read()[identity] = { at, out: [...out] };
        write();
        return out;
      }).catch(() => {
        tried.set(identity, at);
        return known(identity);
      }).finally(() => asking.delete(identity));
      asking.set(identity, going);
      return going;
    }
  };
}
var shared = null;
function devicesOut() {
  return shared ??= createDevicesOut();
}

// packages/sdk/src/why-stayed.ts
function whyStayed(error) {
  try {
    return error?.name === "NetworkError" ? "unreachable" : "failed";
  } catch {
    return "failed";
  }
}
function stayedLine(why, what = "door") {
  if (why === "dealt") return null;
  if (why === "unreachable") return "That world couldn't be reached. Try again in a moment.";
  if (what === "link") return "That link didn't open. Press it again to try.";
  return what === "row" ? "That didn't open. Press it again to try." : "That door didn't open. Walk in or press it to try again.";
}

// packages/sdk/src/file-hosts.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS2, FILE_HOST_LIST_KIND, FILE_HOSTS, fileAt, onceEachHost, hintProblem, isTryingHost, onFileHost, parseFileHostList } from "@nswp/core";

// node_modules/@noble/hashes/_u64.js
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE ? l : h, isLE);
  view.setUint32(byteOffset + 4, isLE ? h : l, isLE);
}

// node_modules/@noble/hashes/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
var aobject = (value, label) => {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError((label === "object" ? "" : `"${label}" `) + "expected object, got type=" + typeof value);
};
var aopts = (value, label) => {
  aobject(value, label);
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null)
    throw new TypeError(`"${label}" expected plain object`);
  if (Object.hasOwn(value, "__proto__"))
    throw new TypeError(`"${label}.__proto__" is not allowed`);
};
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
function bytesToHex(bytes) {
  abytes(bytes);
  if (hasHexBuiltin)
    return bytes.toHex();
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += hexes[bytes[i]];
  }
  return hex;
}
function asciiToBase16(ch) {
  return ch >= 48 && ch <= 57 ? ch - 48 : ch >= 65 && ch <= 70 ? ch - (65 - 10) : ch >= 97 && ch <= 102 ? ch - (97 - 10) : void 0;
}
function hexToBytes(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  if (hasHexBuiltin) {
    try {
      return Uint8Array.fromHex(hex);
    } catch (error) {
      if (error instanceof SyntaxError)
        throw new RangeError(error.message);
      throw error;
    }
  }
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + hl);
  const array = new Uint8Array(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = asciiToBase16(hex.charCodeAt(hi));
    const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) {
      const char = hex[hi] + hex[hi + 1];
      throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
    }
    array[ai] = n1 * 16 + n2;
  }
  return array;
}
function concatBytes(...arrays) {
  let sum = 0;
  for (let i = 0; i < arrays.length; i++) {
    const a = arrays[i];
    abytes(a);
    sum += a.length;
  }
  const res = new Uint8Array(sum);
  for (let i = 0, pad = 0; i < arrays.length; i++) {
    const a = arrays[i];
    res.set(a, pad);
    pad += a.length;
  }
  return res;
}
function checkOpts(defaults, opts, title = "opts") {
  aopts(defaults, "defaults");
  if (opts !== void 0)
    aopts(opts, title);
  const merged = Object.assign(/* @__PURE__ */ Object.create(null), defaults, opts);
  return merged;
}
function createHasher(hashCons, info = {}) {
  if (typeof hashCons !== "function")
    throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
  info = checkOpts({}, info, "info");
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function randomBytes(bytesLength = 32) {
  anumber(bytesLength, "bytesLength");
  const cr = typeof globalThis === "object" ? globalThis.crypto : null;
  if (typeof cr?.getRandomValues !== "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (bytesLength > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
  return cr.getRandomValues(new Uint8Array(bytesLength));
}
var oidNist = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/@noble/hashes/_md.js
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE) {
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE);
    this.process(view, 0);
    this.roundClean();
    const oview = out === buffer ? view : createView(out);
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i = 0; i < outLen; i++)
      oview.setUint32(4 * i, state[i], isLE);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);

// node_modules/@noble/hashes/sha2.js
var SHA256_K = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
var SHA2_32B = class extends HashMD {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  // Numeric initializers matter: starting the fields as `undefined` changes
  // V8's field representation and makes sha256 3x slower (measured).
  A = 0;
  B = 0;
  C = 0;
  D = 0;
  E = 0;
  F = 0;
  G = 0;
  H = 0;
  constructor(outputLen, IV) {
    super(64, outputLen, 8, false);
    this.A = IV[0] | 0;
    this.B = IV[1] | 0;
    this.C = IV[2] | 0;
    this.D = IV[3] | 0;
    this.E = IV[4] | 0;
    this.F = IV[5] | 0;
    this.G = IV[6] | 0;
    this.H = IV[7] | 0;
  }
  get() {
    const { A, B, C, D, E, F, G, H } = this;
    return [A, B, C, D, E, F, G, H];
  }
  // prettier-ignore
  set(A, B, C, D, E, F, G, H) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C | 0;
    this.D = D | 0;
    this.E = E | 0;
    this.F = F | 0;
    this.G = G | 0;
    this.H = H | 0;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4)
      SHA256_W[i] = view.getUint32(offset, false);
    for (let i = 16; i < 64; i++) {
      const W15 = SHA256_W[i - 15];
      const W2 = SHA256_W[i - 2];
      const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
      const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
      SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
    }
    let { A, B, C, D, E, F, G, H } = this;
    for (let i = 0; i < 64; i++) {
      const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
      const T1 = H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
      const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
      const T2 = sigma0 + Maj(A, B, C) | 0;
      H = G;
      G = F;
      F = E;
      E = D + T1 | 0;
      D = C;
      C = B;
      B = A;
      A = T1 + T2 | 0;
    }
    A = A + this.A | 0;
    B = B + this.B | 0;
    C = C + this.C | 0;
    D = D + this.D | 0;
    E = E + this.E | 0;
    F = F + this.F | 0;
    G = G + this.G | 0;
    H = H + this.H | 0;
    this.set(A, B, C, D, E, F, G, H);
  }
  roundClean() {
    clean(SHA256_W);
  }
  destroy() {
    this.destroyed = true;
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean(this.buffer);
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV);
  }
};
var sha256 = /* @__PURE__ */ createHasher(
  () => new _SHA256(),
  /* @__PURE__ */ oidNist(1)
);

// packages/sdk/src/file-hosts.ts
var OWN_HOSTS_KEY = "nswp:files-own-hosts";
var watchers = /* @__PURE__ */ new Set();
var ownOnly = null;
var keep = (on) => {
  try {
    if (on) globalThis.localStorage?.setItem(OWN_HOSTS_KEY, "on");
    else globalThis.localStorage?.removeItem(OWN_HOSTS_KEY);
  } catch {
  }
};
function ownHostsOnly() {
  if (ownOnly !== null) return ownOnly;
  const came = arrivedSettings().filesOwnHosts;
  let kept = null;
  try {
    kept = globalThis.localStorage?.getItem(OWN_HOSTS_KEY) ?? null;
  } catch {
  }
  ownOnly = came === true || kept === "on";
  if (came === true) keep(true);
  reportSettings(
    "files-own-hosts",
    () => ownHostsOnly() ? { filesOwnHosts: true } : {},
    (now) => void (now.filesOwnHosts === true && ownOnly !== true && setOwnHostsOnly(true))
  );
  return ownOnly;
}
function setOwnHostsOnly(on) {
  const was = ownHostsOnly();
  ownOnly = on;
  keep(on);
  if (was !== on) for (const fn of watchers) fn();
}
function onFileHostsChange(fn) {
  watchers.add(fn);
  return () => void watchers.delete(fn);
}
var own = null;
function learnFileHosts(pubkey, opts = {}) {
  if (!pubkey || !/^[0-9a-f]{64}$/.test(pubkey)) {
    own = null;
    return Promise.resolve([]);
  }
  if (own?.pubkey === pubkey) return own.asked;
  let heard = false;
  const mine = {
    pubkey,
    hosts: [],
    // Used as soon as a relay has given it; a newer one from a slower relay takes its place.
    asked: askSoon({ kinds: [FILE_HOST_LIST_KIND], authors: [pubkey], limit: 4 }, { own: [], usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.query ? { query: opts.query } : {}, timeoutMs: 4e3, ...opts.now ? { now: opts.now } : {} }, (got) => {
      const hosts = parseFileHostList(got?.events ?? [], pubkey);
      const same = heard && hosts.join() === mine.hosts.join();
      heard = true;
      mine.hosts = hosts;
      if (own === mine && !same) for (const fn of watchers) fn();
    }).then(() => mine.hosts)
  };
  own = mine;
  return mine.asked;
}
function fileHosts() {
  return [.../* @__PURE__ */ new Set([...own?.hosts ?? [], ...FILE_HOSTS])];
}
var pageHostName = () => {
  try {
    return globalThis.location?.hostname ?? "";
  } catch {
    return "";
  }
};
var pageOrigin = () => {
  try {
    const at = globalThis.location?.origin;
    return at && at !== "null" ? at : "";
  } catch {
    return "";
  }
};
function hintAsked(hint, sha2562, origin = pageOrigin()) {
  const problem = hintProblem(hint, sha2562);
  if (!problem) return true;
  if (problem !== "name" && problem !== "port") return false;
  try {
    const u = new URL(hint);
    return !!origin && u.origin === origin && isTryingHost(u.hostname);
  } catch {
    return false;
  }
}
function keptElsewhere(hint) {
  return ownHostsOnly() && !onFileHost(hint, fileHosts());
}
var FETCH_MS = 3e4;
async function fetchWithin(url, most) {
  try {
    const res = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal: AbortSignal.timeout(FETCH_MS) });
    if (!res.ok) return null;
    const stated = Number(res.headers.get("content-length") ?? 0);
    if (stated > most) return null;
    const bytes = new Uint8Array(await res.arrayBuffer());
    return bytes.length <= most ? bytes : null;
  } catch {
    return null;
  }
}
function addressesFor(sha2562, hint, hosts = fileHosts(), own2 = ownHostsOnly(), origin = pageOrigin()) {
  const at = hosts.map((host) => fileAt(host, sha2562, hint));
  const useHint = !!hint && hintAsked(hint, sha2562, origin) && (!own2 || onFileHost(hint, hosts));
  return onceEachHost(useHint ? [hint, ...at] : at);
}
var hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
};
function fileFaultLine(fault) {
  const at = fault.host || "where its maker keeps it";
  switch (fault.cause) {
    case "elsewhere":
      return `Kept at ${at}, and you load files only from hosts you use. "Only load files from hosts I use", under People, turned off would fetch it.`;
    case "not-own":
      return "Its maker named its file at an address that isn't the file's own, so it isn't fetched from there.";
    case "missing":
      return `Its file didn't come from ${at} just now. Its site may be down, or may not let other worlds read it.`;
    case "wrong":
      return `The file at ${at} isn't the one its maker signed.`;
  }
}
function faultOf(sha2562, hint, origin) {
  const host = hostOf(hint);
  if (hint && !hintAsked(hint, sha2562, origin)) return { cause: "not-own", host };
  if (keptElsewhere(hint)) return { cause: "elsewhere", host };
  return { cause: "missing", host };
}
async function fetchByHashSaying(sha2562, hint, opts = {}) {
  if (!/^[0-9a-f]{64}$/.test(sha2562)) return { bytes: null, wrong: false, fault: { cause: "not-own", host: hostOf(hint) } };
  const most = opts.most ?? Infinity;
  if (opts.viewer !== void 0) await learnFileHosts(opts.viewer, opts.hosts);
  const get = opts.fetchBytes ?? ((url) => fetchWithin(url, most));
  let wrongAt = "";
  for (const url of addressesFor(sha2562, hint)) {
    const bytes = await get(url).catch(() => null);
    if (bytes && bytes.length <= most && bytesToHex(sha256(bytes)) === sha2562) return { bytes, wrong: false, fault: null };
    if (bytes && !wrongAt) wrongAt = url;
  }
  if (wrongAt) return { bytes: null, wrong: true, fault: { cause: "wrong", host: hostOf(wrongAt) } };
  return { bytes: null, wrong: false, fault: faultOf(sha2562, hint, pageOrigin()) };
}
async function fetchAtByHash(sha2562, url, opts = {}) {
  if (!/^[0-9a-f]{64}$/.test(sha2562)) return { bytes: null, wrong: false, fault: { cause: "not-own", host: "" } };
  const most = opts.most ?? Infinity;
  const bytes = await (opts.fetchBytes ?? ((u) => fetchWithin(u, most)))(url).catch(() => null);
  if (bytes && bytes.length <= most && bytesToHex(sha256(bytes)) === sha2562) return { bytes, wrong: false, fault: null };
  const host = hostOf(url) || pageHostName();
  return { bytes: null, wrong: !!bytes, fault: { cause: bytes ? "wrong" : "missing", host } };
}

// node_modules/@noble/curves/utils.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function aarray(item, title, inner = () => {
}) {
  if (!Array.isArray(item))
    throw new TypeError(`"${title}" expected array, got type=${typeof item}`);
  for (let i = 0; i < item.length; i++)
    inner(item[i], `${title}[${i}]`);
  return item;
}
var abytes2 = (value, length, title) => abytes(value, length, title);
var anumber2 = anumber;
function aobject2(value, title = "object") {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError(title === "object" ? "expected valid options object" : `"${title}" expected object, got type=${typeof value}`);
  return value;
}
function afunction(value, title) {
  if (typeof value !== "function")
    throw new TypeError(`"${title}" is invalid: expected function, got ${typeof value}`);
  return value;
}
var bytesToHex2 = bytesToHex;
var concatBytes2 = (...arrays) => concatBytes(...arrays);
var hexToBytes2 = (hex) => hexToBytes(hex);
var isBytes2 = isBytes;
var randomBytes2 = (bytesLength) => randomBytes(bytesLength);
var _0n = /* @__PURE__ */ BigInt(0);
var _1n = /* @__PURE__ */ BigInt(1);
var atitle2 = (title) => title ? `"${title}" ` : "";
function abool(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle2(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abignumber(n) {
  if (typeof n === "bigint") {
    if (!isPosBig(n))
      throw new RangeError("positive bigint expected, got " + n);
  } else
    anumber2(n);
  return n;
}
function asafenumber(value, title = "") {
  if (typeof value !== "number") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected number, got type=" + typeof value);
  }
  if (!Number.isSafeInteger(value)) {
    const prefix = title && `"${title}" `;
    throw new RangeError(prefix + "expected safe integer, got " + value);
  }
}
function hexToNumber(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  return hex === "" ? _0n : BigInt("0x" + hex);
}
function bytesToNumberBE(bytes) {
  return hexToNumber(bytesToHex(bytes));
}
function bytesToNumberLE(bytes) {
  return hexToNumber(bytesToHex(copyBytes(abytes(bytes)).reverse()));
}
function numberToBytesBE(n, len) {
  anumber(len);
  if (len === 0)
    throw new Error("zero output length is invalid");
  n = abignumber(n);
  const expectedLen = len * 2;
  const hex = n.toString(16);
  if (hex.length > expectedLen)
    throw new RangeError("number is too large");
  return hexToBytes(hex.padStart(expectedLen, "0"));
}
function numberToBytesLE(n, len) {
  return numberToBytesBE(n, len).reverse();
}
function copyBytes(bytes) {
  return Uint8Array.from(abytes2(bytes));
}
function asciiToBytes(ascii) {
  if (typeof ascii !== "string")
    throw new TypeError("ascii string expected, got " + typeof ascii);
  return Uint8Array.from(ascii, (c, i) => {
    const charCode = c.charCodeAt(0);
    if (c.length !== 1 || charCode > 127) {
      throw new RangeError(`string contains non-ASCII character "${ascii[i]}" with code ${charCode} at position ${i}`);
    }
    return charCode;
  });
}
function isPosBig(n) {
  return typeof n === "bigint" && _0n <= n;
}
function inRange(n, min, max) {
  return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
}
function aInRange(title, n, min, max) {
  if (!inRange(n, min, max))
    throw new RangeError("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
function bitLen(n) {
  if (n < _0n)
    throw new Error("expected non-negative bigint, got " + n);
  return n === _0n ? 0 : n.toString(2).length;
}
var bitMask = (n) => {
  asafenumber(n, "n");
  return (_1n << BigInt(n)) - _1n;
};
function validateObject(object, fields = {}, optFields = {}, title = "object") {
  aobject2(object, title);
  aobject2(fields, "fields");
  aobject2(optFields, "optFields");
  function checkField(fieldName, expectedType, isOpt) {
    const label = title === "object" ? `param "${String(fieldName)}"` : `"${title}.${String(fieldName)}"`;
    const val = object[fieldName];
    if (!Object.hasOwn(object, fieldName) && (isOpt ? val !== void 0 : expectedType !== "function")) {
      throw new TypeError(`${label} is invalid: expected own property`);
    }
    if (isOpt && val === void 0)
      return;
    const current = typeof val;
    if (current !== expectedType || val === null)
      throw new TypeError(`${label} is invalid: expected ${expectedType}, got ${current}`);
  }
  const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
  iter(fields, false);
  iter(optFields, true);
}

// node_modules/@noble/curves/abstract/modular.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n2 = /* @__PURE__ */ BigInt(0);
var _1n2 = /* @__PURE__ */ BigInt(1);
var _2n = /* @__PURE__ */ BigInt(2);
var _3n = /* @__PURE__ */ BigInt(3);
var _4n = /* @__PURE__ */ BigInt(4);
var _5n = /* @__PURE__ */ BigInt(5);
var _7n = /* @__PURE__ */ BigInt(7);
var _8n = /* @__PURE__ */ BigInt(8);
var _9n = /* @__PURE__ */ BigInt(9);
var _15n = /* @__PURE__ */ BigInt(15);
var _16n = /* @__PURE__ */ BigInt(16);
var POW_WINDOWED_MIN = /* @__PURE__ */ BigInt("0x10000000000000000");
function mod(a, b) {
  if (b <= _0n2)
    throw new Error("mod: expected positive modulus, got " + b);
  const result = a % b;
  return result >= _0n2 ? result : b + result;
}
function pow(num2, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow: expected modulus > 1, got " + modulo);
  if (typeof power !== "bigint")
    throw new TypeError("invalid exponent: expected bigint, got " + typeof power);
  if (power < _0n2)
    throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n2)
    return _1n2;
  if (power === _1n2)
    return num2;
  let d = num2 % modulo;
  if (d < _0n2)
    d += modulo;
  if (power < POW_WINDOWED_MIN) {
    let p2 = _1n2;
    while (power > _0n2) {
      if (power & _1n2)
        p2 = p2 * d % modulo;
      d = d * d % modulo;
      power >>= _1n2;
    }
    return p2;
  }
  const digits = [];
  while (power > _0n2) {
    digits.push(Number(power & _15n));
    power >>= _4n;
  }
  const table = new Array(16);
  table[0] = _1n2;
  table[1] = d;
  for (let i = 2; i < 16; i++)
    table[i] = table[i - 1] * d % modulo;
  let p = table[digits[digits.length - 1]];
  for (let w = digits.length - 2; w >= 0; w--) {
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    const digit = digits[w];
    if (digit !== 0)
      p = p * table[digit] % modulo;
  }
  return p;
}
function pow2(x, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow2: expected modulus > 1, got " + modulo);
  if (power < _0n2)
    throw new Error("pow2: expected non-negative exponent, got " + power);
  let res = x;
  while (power-- > _0n2) {
    res *= res;
    res %= modulo;
  }
  return res;
}
function invert(number, modulo) {
  if (number === _0n2)
    throw new Error("invert: expected non-zero number");
  if (modulo <= _1n2)
    throw new Error("invert: expected modulus > 1, got " + modulo);
  let a = mod(number, modulo);
  let b = modulo;
  let x = _0n2, u = _1n2;
  while (a !== _0n2) {
    const q = b / a;
    const r = b - a * q;
    const m = x - u * q;
    b = a, a = r, x = u, u = m;
  }
  const gcd = b;
  if (gcd !== _1n2)
    throw new Error("invert: does not exist");
  return mod(x, modulo);
}
function assertIsSquare(Fp, root, n) {
  const F = Fp;
  if (!F.eql(F.sqr(root), n))
    throw new Error("Cannot find square root");
}
function aoddModulus(order, fnName) {
  if ((order & _1n2) === _0n2)
    throw new Error(fnName + ": expected odd modulus, got " + order);
}
function sqrt3mod4(Fp, n) {
  const F = Fp;
  const p1div4 = (F.ORDER + _1n2) / _4n;
  const root = F.pow(n, p1div4);
  assertIsSquare(F, root, n);
  return root;
}
function sqrt5mod8(Fp, n) {
  const F = Fp;
  const p5div8 = (F.ORDER - _5n) / _8n;
  const n2 = F.mul(n, _2n);
  const v = F.pow(n2, p5div8);
  const nv = F.mul(n, v);
  const i = F.mul(F.mul(nv, _2n), v);
  const root = F.mul(nv, F.sub(i, F.ONE));
  assertIsSquare(F, root, n);
  return root;
}
function sqrt9mod16(P) {
  const Fp_ = Field(P);
  const tn = tonelliShanks(P);
  const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
  const c2 = tn(Fp_, c1);
  const c3 = tn(Fp_, Fp_.neg(c1));
  const c4 = (P + _7n) / _16n;
  return ((Fp, n) => {
    const F = Fp;
    let tv1 = F.pow(n, c4);
    let tv2 = F.mul(tv1, c1);
    const tv3 = F.mul(tv1, c2);
    const tv4 = F.mul(tv1, c3);
    const e1 = F.eql(F.sqr(tv2), n);
    const e2 = F.eql(F.sqr(tv3), n);
    tv1 = F.cmov(tv1, tv2, e1);
    tv2 = F.cmov(tv4, tv3, e2);
    const e3 = F.eql(F.sqr(tv2), n);
    const root = F.cmov(tv1, tv2, e3);
    assertIsSquare(F, root, n);
    return root;
  });
}
function tonelliShanks(P) {
  if (P < _3n)
    throw new Error("sqrt is not defined for small field");
  aoddModulus(P, "tonelliShanks");
  let Q = P - _1n2;
  let S = 0;
  while (Q % _2n === _0n2) {
    Q /= _2n;
    S++;
  }
  let Z = _2n;
  const _Fp = Field(P);
  while (FpLegendre(_Fp, Z) === 1) {
    if (Z++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  }
  if (S === 1)
    return sqrt3mod4;
  let cc = _Fp.pow(Z, Q);
  const Q1div2 = (Q + _1n2) / _2n;
  return function tonelliSlow(Fp, n) {
    const F = Fp;
    if (F.is0(n))
      return n;
    if (FpLegendre(F, n) !== 1)
      throw new Error("Cannot find square root");
    let M = S;
    let c = F.mul(F.ONE, cc);
    let t = F.pow(n, Q);
    let R = F.pow(n, Q1div2);
    while (!F.eql(t, F.ONE)) {
      if (F.is0(t))
        throw new Error("Cannot find square root: probably non-prime P");
      let i = 1;
      let t_tmp = F.sqr(t);
      while (!F.eql(t_tmp, F.ONE)) {
        i++;
        t_tmp = F.sqr(t_tmp);
        if (i === M)
          throw new Error("Cannot find square root");
      }
      const exponent = _1n2 << BigInt(M - i - 1);
      const b = F.pow(c, exponent);
      M = i;
      c = F.sqr(b);
      t = F.mul(t, c);
      R = F.mul(R, b);
    }
    return R;
  };
}
function FpSqrt(P) {
  aoddModulus(P, "Fp.sqrt");
  if (P % _4n === _3n)
    return sqrt3mod4;
  if (P % _8n === _5n)
    return sqrt5mod8;
  if (P % _16n === _9n)
    return sqrt9mod16(P);
  return tonelliShanks(P);
}
var FIELD_FIELDS = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function validateField(field) {
  aobject2(field, "field");
  if (typeof field.ORDER !== "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof field.ORDER);
  asafenumber(field.BYTES, "BYTES");
  asafenumber(field.BITS, "BITS");
  for (const name of FIELD_FIELDS)
    afunction(field[name], "field." + name);
  if (field.BYTES < 1 || field.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (field.ORDER <= _1n2)
    throw new Error("invalid field: expected ORDER > 1, got " + field.ORDER);
  return field;
}
function FpInvertBatch(Fp, nums, passZero = false) {
  validateField(Fp);
  aarray(nums, "nums");
  abool(passZero, "passZero");
  const F = Fp;
  const inverted = new Array(nums.length).fill(passZero ? F.ZERO : void 0);
  const multipliedAcc = nums.reduce((acc, num2, i) => {
    if (F.is0(num2))
      return acc;
    inverted[i] = acc;
    return F.mul(acc, num2);
  }, F.ONE);
  const invertedAcc = F.inv(multipliedAcc);
  nums.reduceRight((acc, num2, i) => {
    if (F.is0(num2))
      return acc;
    inverted[i] = F.mul(acc, inverted[i]);
    return F.mul(acc, num2);
  }, invertedAcc);
  return inverted;
}
function FpLegendre(Fp, n) {
  validateField(Fp);
  const F = Fp;
  aoddModulus(F.ORDER, "FpLegendre");
  const p1mod2 = (F.ORDER - _1n2) / _2n;
  const powered = F.pow(n, p1mod2);
  const yes = F.eql(powered, F.ONE);
  const zero = F.eql(powered, F.ZERO);
  const no = F.eql(powered, F.neg(F.ONE));
  if (!yes && !zero && !no)
    throw new Error("invalid Legendre symbol result");
  return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
  if (nBitLength !== void 0)
    anumber2(nBitLength);
  if (n <= _0n2)
    throw new Error("invalid n length: expected positive n, got " + n);
  if (nBitLength !== void 0 && nBitLength < 1)
    throw new Error("invalid n length: expected positive bit length, got " + nBitLength);
  const bits = bitLen(n);
  if (nBitLength !== void 0 && nBitLength < bits)
    throw new Error(`invalid n length: expected nBitLength (${nBitLength}) >= bitLen(n) (${bits})`);
  const _nBitLength = nBitLength !== void 0 ? nBitLength : bits;
  const nByteLength = Math.ceil(_nBitLength / 8);
  return { nBitLength: _nBitLength, nByteLength };
}
var FIELD_SQRT = /* @__PURE__ */ new WeakMap();
var _Field = class {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = _0n2;
  ONE = _1n2;
  _lengths;
  _mod;
  constructor(ORDER, opts = {}) {
    if (ORDER <= _1n2)
      throw new Error("invalid field: expected ORDER > 1, got " + ORDER);
    let _nbitLength = void 0;
    this.isLE = false;
    if (opts != null && typeof opts === "object") {
      if (typeof opts.BITS === "number")
        _nbitLength = opts.BITS;
      if (typeof opts.sqrt === "function")
        Object.defineProperty(this, "sqrt", { value: opts.sqrt, enumerable: true });
      if (typeof opts.isLE === "boolean")
        this.isLE = opts.isLE;
      if (opts.allowedLengths)
        this._lengths = Object.freeze(opts.allowedLengths.slice());
      if (typeof opts.modFromBytes === "boolean")
        this._mod = opts.modFromBytes;
    }
    const { nBitLength, nByteLength } = nLength(ORDER, _nbitLength);
    if (nByteLength > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = ORDER;
    this.BITS = nBitLength;
    this.BYTES = nByteLength;
    Object.freeze(this);
  }
  create(num2) {
    return mod(num2, this.ORDER);
  }
  isValid(num2) {
    if (typeof num2 !== "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof num2);
    return _0n2 <= num2 && num2 < this.ORDER;
  }
  is0(num2) {
    return num2 === _0n2;
  }
  // is valid and invertible
  isValidNot0(num2) {
    return !this.is0(num2) && this.isValid(num2);
  }
  isOdd(num2) {
    return (num2 & _1n2) === _1n2;
  }
  neg(num2) {
    return mod(-num2, this.ORDER);
  }
  eql(lhs, rhs) {
    return lhs === rhs;
  }
  sqr(num2) {
    return mod(num2 * num2, this.ORDER);
  }
  add(lhs, rhs) {
    return mod(lhs + rhs, this.ORDER);
  }
  sub(lhs, rhs) {
    return mod(lhs - rhs, this.ORDER);
  }
  mul(lhs, rhs) {
    return mod(lhs * rhs, this.ORDER);
  }
  pow(num2, power) {
    return pow(num2, power, this.ORDER);
  }
  div(lhs, rhs) {
    return mod(lhs * invert(rhs, this.ORDER), this.ORDER);
  }
  // Same as above, but doesn't normalize
  sqrN(num2) {
    return num2 * num2;
  }
  addN(lhs, rhs) {
    return lhs + rhs;
  }
  subN(lhs, rhs) {
    return lhs - rhs;
  }
  mulN(lhs, rhs) {
    return lhs * rhs;
  }
  inv(num2) {
    return invert(num2, this.ORDER);
  }
  sqrt(num2) {
    let sqrt = FIELD_SQRT.get(this);
    if (!sqrt)
      FIELD_SQRT.set(this, sqrt = FpSqrt(this.ORDER));
    return sqrt(this, num2);
  }
  toBytes(num2) {
    return this.isLE ? numberToBytesLE(num2, this.BYTES) : numberToBytesBE(num2, this.BYTES);
  }
  fromBytes(bytes, skipValidation = false) {
    abytes2(bytes);
    const { _lengths: allowedLengths, BYTES, isLE, ORDER, _mod: modFromBytes } = this;
    if (allowedLengths) {
      if (bytes.length < 1 || !allowedLengths.includes(bytes.length) || bytes.length > BYTES) {
        throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes.length);
      }
      const padded = new Uint8Array(BYTES);
      padded.set(bytes, isLE ? 0 : padded.length - bytes.length);
      bytes = padded;
    }
    if (bytes.length !== BYTES)
      throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
    let scalar = isLE ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
    if (modFromBytes)
      scalar = mod(scalar, ORDER);
    if (!skipValidation) {
      if (!this.isValid(scalar))
        throw new Error("invalid field element: outside of range 0..ORDER");
    }
    return scalar;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(lst) {
    return FpInvertBatch(this, lst, true);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(a, b, condition) {
    abool(condition, "condition");
    return condition ? b : a;
  }
};
function Field(ORDER, opts = {}) {
  Object.freeze(_Field.prototype);
  return new _Field(ORDER, opts);
}
function getFieldBytesLength(fieldOrder) {
  if (typeof fieldOrder !== "bigint")
    throw new Error("field order must be bigint");
  if (fieldOrder <= _1n2)
    throw new Error("field order must be greater than 1");
  const bitLength = bitLen(fieldOrder - _1n2);
  return Math.ceil(bitLength / 8);
}
function getMinHashLength(fieldOrder) {
  const length = getFieldBytesLength(fieldOrder);
  return length + Math.ceil(length / 2);
}
function mapHashToField(key, fieldOrder, isLE = false) {
  abytes2(key);
  const len = key.length;
  const fieldLen = getFieldBytesLength(fieldOrder);
  const minLen = Math.max(getMinHashLength(fieldOrder), 16);
  if (len < minLen || len > 1024)
    throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
  const num2 = isLE ? bytesToNumberLE(key) : bytesToNumberBE(key);
  const reduced = mod(num2, fieldOrder - _1n2) + _1n2;
  return isLE ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
}

// node_modules/@noble/curves/abstract/curve.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n3 = /* @__PURE__ */ BigInt(0);
var _1n3 = /* @__PURE__ */ BigInt(1);
var _4n2 = /* @__PURE__ */ BigInt(4);
var BLIND_BYTES = 16;
var BLIND_BITS = 128;
var FW_WINDOW = 5;
var TABLE_BYTES_MAX = /* @__PURE__ */ (() => 2 ** 31)();
function validatePointCons(Point) {
  const pc = Point;
  if (typeof pc !== "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof Point);
  afunction(pc.fromAffine, "Point.fromAffine");
  afunction(pc.fromBytes, "Point.fromBytes");
  afunction(pc.fromHex, "Point.fromHex");
  aobject2(pc.BASE, "Point.BASE");
  aobject2(pc.ZERO, "Point.ZERO");
  validateField(pc.Fp);
  validateField(pc.Fn);
}
function normalizeZ(c, points) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
  return points.map((p, i) => c.fromAffine(p.toAffine(invertedZs[i])));
}
function validateW(W, bits, min = 1) {
  if (!Number.isSafeInteger(W) || W < min || W > bits)
    throw new Error("invalid window size, expected [" + min + ".." + bits + "], got W=" + W);
}
function validateTableBytes(numPoints, fpBytes) {
  const bytes = numPoints * (4 * fpBytes + 128);
  if (bytes > TABLE_BYTES_MAX)
    throw new Error("invalid window size: table would need ~" + Math.ceil(bytes / 2 ** 20) + " MiB, max " + TABLE_BYTES_MAX / 2 ** 20 + " MiB");
}
function probeRandomBytes(randomBytes3, length) {
  if (randomBytes3 === void 0)
    return void 0;
  afunction(randomBytes3, "randomBytes");
  try {
    const probe = randomBytes3(length);
    if (!isBytes2(probe) || probe.length !== length)
      return void 0;
  } catch {
    return void 0;
  }
  return randomBytes3;
}
function validateMSMPoints(points, c) {
  aarray(points, "points");
  points.forEach((p, i) => {
    if (!(p instanceof c))
      throw new Error("invalid point at index " + i);
  });
}
function validateMSMScalars(scalars, field, maxScalar) {
  if (!Array.isArray(scalars))
    throw new Error("array of scalars expected");
  scalars.forEach((s, i) => {
    const ok = maxScalar === void 0 ? field.isValid(s) : isPosBig(s) && s < maxScalar;
    if (!ok)
      throw new Error("invalid scalar at index " + i);
  });
}
var pointWindowSizes = /* @__PURE__ */ new WeakMap();
function getWindowSize(P) {
  return pointWindowSizes.get(P) || 1;
}
function oddMultiples(p, size) {
  const dbl = p.double();
  const t = [p];
  for (let j = 1; j < size; j++)
    t.push(t[j - 1].add(dbl));
  return t;
}
function wnafDigits(n, W) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const d = [];
  while (n > _0n3) {
    let w = 0;
    if (n & _1n3) {
      w = Number(n & mask);
      if (w >= half)
        w -= size;
      n -= BigInt(w);
    }
    d.push(w);
    n >>= _1n3;
  }
  return d;
}
function signedWindowDigits(n, W, windows) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const shiftBy = BigInt(W);
  const d = [];
  for (let w = 0; w < windows; w++) {
    let v = Number(n & mask);
    n >>= shiftBy;
    if (v > half) {
      v -= size;
      n += _1n3;
    }
    d.push(v);
  }
  if (n !== _0n3)
    throw new Error("invalid wnaf");
  return d;
}
function wnafWalk(zero, tables, digits) {
  let max = 0;
  for (const d of digits)
    max = Math.max(max, d.length);
  let acc = zero;
  for (let bit = max - 1; bit >= 0; bit--) {
    if (bit !== max - 1)
      acc = acc.double();
    for (let i = 0; i < digits.length; i++) {
      const w = digits[i][bit];
      if (w) {
        const item = tables[i][Math.abs(w) - 1 >> 1];
        acc = acc.add(w < 0 ? item.negate() : item);
      }
    }
  }
  return acc;
}
var ScalarMultiplier = class {
  Point;
  BASE;
  ZERO;
  randomBytes;
  wnafPrecomputes = /* @__PURE__ */ new WeakMap();
  baseCanBeBlinded;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(Point, randomBytes3) {
    validatePointCons(Point);
    this.randomBytes = probeRandomBytes(randomBytes3, BLIND_BYTES);
    this.Point = Point;
    this.BASE = Point.BASE;
    this.ZERO = Point.ZERO;
    this.bits = Point.Fn.BITS;
  }
  /**
   * Creates a signed fixed-window wNAF precomputation table: for every window w, the
   * multiples `[1..2^(W−1)]⋅2^(w⋅W)⋅P`, flattened. All doublings are baked into the table,
   * so cached multiplication is additions-only. `windows = ceil(bits/W) + 1`: the extra
   * window absorbs the final carry of signed-digit recoding.
   * For a 256-bit curve and W=6, the table is 44⋅32 = 1408 points.
   * @param point - Point instance
   * @param W - window size
   * @param bits - scalar bitlength the table must cover
   */
  buildWnafTable(point, W, bits) {
    const windows = Math.ceil(bits / W) + 1;
    const half = 2 ** (W - 1);
    const comp = [];
    let base = point;
    for (let w = 0; w < windows; w++) {
      let acc = base;
      for (let i = 0; i < half; i++) {
        comp.push(acc);
        acc = acc.add(base);
      }
      base = comp[comp.length - 1].double();
    }
    return { W, bits, windows, comp };
  }
  /**
   * Implements ec multiplication using precomputed signed fixed-window wNAF tables.
   * Constant-time: fixed window count with one table addition per window — zero digits feed
   * the fake accumulator — and no doublings; the lookup scans the whole window slice.
   * Scalar bounds are validated by the public entry points ({@link ScalarMultiplier.mulCT},
   * {@link ScalarMultiplier.mulCTBlinded}, {@link ScalarMultiplier.mulUnsafe});
   * signedWindowDigits throws if `n` exceeds the table.
   * @returns real and fake (for const-time) points
   */
  wnafCachedCT(precomputes, n) {
    const { W, windows, comp } = precomputes;
    const half = 2 ** (W - 1);
    const digits = signedWindowDigits(n, W, windows);
    let p = this.ZERO;
    let f = this.BASE;
    for (let w = 0; w < windows; w++) {
      const digit = digits[w];
      const start = w * half;
      const idx = Math.abs(digit) - 1;
      let sel = comp[start];
      for (let i = 1; i < half; i++)
        sel = i === idx ? comp[start + i] : sel;
      const neg = sel.negate();
      if (digit === 0)
        f = f.add(comp[start]);
      else
        p = p.add(digit < 0 ? neg : sel);
    }
    return { p, f };
  }
  // Cache key is point identity plus (W, bits); at most two entries exist per point (public-width
  // `Fn.BITS` and blinded `Fn.BITS + BLIND_BITS`). Callers must not reuse the same point with
  // incompatible `transform(...)` layouts and expect a separate cache entry.
  getWnafPrecomputes(W, point, bits, transform) {
    let entries = this.wnafPrecomputes.get(point);
    let comp = entries?.find((entry) => entry.W === W && entry.bits === bits);
    if (!comp) {
      comp = this.buildWnafTable(point, W, bits);
      if (typeof transform === "function")
        comp = { ...comp, comp: transform(comp.comp) };
      if (!entries) {
        entries = [];
        this.wnafPrecomputes.set(point, entries);
      }
      entries.push(comp);
    }
    return comp;
  }
  assertPoint(point) {
    if (!(point instanceof this.Point))
      throw new TypeError('"point" expected Point instance, got type=' + typeof point);
  }
  // Shared prologue of the constant-time entry points. Rejects scalar 0: in key/signature-style
  // callers a zero scalar means broken upstream plumbing, and concrete Points already reject it.
  // Uses inRange instead of Fn.isValidNot0: validateField() only certifies the arithmetic subset.
  validateMulInput(point, scalar) {
    this.assertPoint(point);
    if (!inRange(scalar, _1n3, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  // Constant-time dispatch shared by mulCT / mulCTBlinded. Un-precomputed points (W===1, e.g.
  // ECDH peer keys) skip building a throwaway cached table in favor of a small fixed-window
  // multiply. `n` must be < 2^bits.
  runCT(point, n, bits, transform) {
    const W = getWindowSize(point);
    if (W === 1)
      return this.fixedWindowCT(point, n, bits);
    return this.wnafCachedCT(this.getWnafPrecomputes(W, point, bits, transform), n);
  }
  mulCT(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    return this.runCT(point, scalar, this.bits, transform);
  }
  mulCTBlinded(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    if (this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const bits = this.Point.Fn.BITS + BLIND_BITS;
    const blind = this.randomBytes(BLIND_BYTES);
    if (!isBytes2(blind) || blind.length !== BLIND_BYTES)
      throw new Error("randomBytes returned invalid byte array");
    blind[0] = blind[0] & 63 | 128;
    const n = scalar + bytesToNumberBE(blind) * this.Point.Fn.ORDER;
    return this.runCT(point, n, bits, transform);
  }
  /**
   * Constant-time multiplication `n*point` for an un-precomputed point, via a small fixed window.
   * A cached wNAF table only pays off when reused; a flat 2^FW_WINDOW table (`size-1` adds) is
   * far cheaper to build for a single use. The point-operation sequence is independent of `n`:
   * build the table, then per window exactly FW_WINDOW doublings, a data-oblivious scan over
   * every table entry, and one addition (adds the identity when the window digit is 0 — never
   * skipped).
   *
   * `n` must be `< 2^bits`. Assumes complete addition (adding the identity costs the same as any
   * add), which holds for the Weierstrass/Edwards point types used here. The table is left in
   * projective form (no normalizeZ): normalizing this small a table costs more than the
   * mixed-add savings it would buy for a single multiply.
   * @returns real point `p`; `f` duplicates it only to match {@link wnafCachedCT}'s return shape
   * (this path needs no fake accumulator — its op-count is already scalar-independent).
   */
  fixedWindowCT(point, n, bits) {
    const W = FW_WINDOW;
    const size = 1 << W;
    const mask = bitMask(W);
    const table = new Array(size);
    table[0] = this.ZERO;
    for (let i = 1; i < size; i++)
      table[i] = table[i - 1].add(point);
    const windows = Math.ceil(bits / W);
    let acc = this.ZERO;
    for (let window2 = windows - 1; window2 >= 0; window2--) {
      if (window2 !== windows - 1)
        for (let d = 0; d < W; d++)
          acc = acc.double();
      const digit = Number(n >> BigInt(window2 * W) & mask);
      let sel = table[0];
      for (let i = 1; i < size; i++)
        sel = i === digit ? table[i] : sel;
      acc = acc.add(sel);
    }
    return { p: acc, f: acc };
  }
  shouldBlind(point, cofactor) {
    if (this.randomBytes === void 0)
      return false;
    if (cofactor === _1n3)
      return true;
    if (point !== this.BASE)
      return false;
    if (this.baseCanBeBlinded === void 0)
      this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0();
    return this.baseCanBeBlinded;
  }
  mulSecret(point, scalar, cofactor, transform) {
    return this.shouldBlind(point, cofactor) ? this.mulCTBlinded(point, scalar, transform) : this.mulCT(point, scalar, transform);
  }
  mulUnsafe(point, scalar, transform) {
    this.assertPoint(point);
    if (!isPosBig(scalar))
      throw new Error("invalid scalar");
    const W = getWindowSize(point);
    if (W === 1 || scalar >= this.Point.Fn.ORDER)
      return mulAddUnsafe(this.Point, [point], [scalar], true);
    const precomputes = this.getWnafPrecomputes(W, point, this.bits, transform);
    return this.wnafCachedCT(precomputes, scalar).p;
  }
  // Remembers the window size used for precomputed wNAF multiplication of the given point
  // and drops any previously built tables. Usually only the base point is precomputed.
  // W=1 resets the point to the un-precomputed (table-less) paths.
  // W is additionally capped so tables stay under ~2 GiB ({@link TABLE_BYTES_MAX}).
  setWindowSize(point, W) {
    this.assertPoint(point);
    validateW(W, this.bits);
    const windows = Math.ceil((this.bits + BLIND_BITS) / W) + 1;
    validateTableBytes(windows * 2 ** (W - 1), this.Point.Fp.BYTES);
    pointWindowSizes.set(point, W);
    this.wnafPrecomputes.delete(point);
  }
  // True when a window size is set: tables themselves are built lazily on first multiply.
  hasWindowSize(point) {
    return getWindowSize(point) !== 1;
  }
};
function mulAddUnsafe(c, points, scalars, allowOversized = false) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  abool(allowOversized, "allowOversized");
  validateMSMScalars(scalars, c.Fn, allowOversized ? c.Fn.ORDER ** _4n2 : void 0);
  if (points.length !== scalars.length)
    throw new Error("arrays of points and scalars must have equal length");
  const tables = points.map((p) => oddMultiples(p, 4));
  const digits = scalars.map((n) => wnafDigits(n, 4));
  return wnafWalk(c.ZERO, tables, digits);
}
function createField(order, field, isLE) {
  if (field) {
    if (field.ORDER !== order)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    validateField(field);
    return field;
  } else {
    return Field(order, { isLE });
  }
}
function createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
  if (type !== "weierstrass" && type !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (FpFnLE === void 0)
    FpFnLE = type === "edwards";
  if (!CURVE || typeof CURVE !== "object")
    throw new Error(`expected valid ${type} CURVE object`);
  validateObject(curveOpts);
  for (const p of ["p", "n", "h"]) {
    const val = CURVE[p];
    if (!(isPosBig(val) && val !== _0n3))
      throw new Error(`CURVE.${p} must be positive bigint`);
  }
  const Fp = createField(CURVE.p, curveOpts.Fp, FpFnLE);
  const Fn = createField(CURVE.n, curveOpts.Fn, FpFnLE);
  const _b = type === "weierstrass" ? "b" : "d";
  const params = ["Gx", "Gy", "a", _b];
  for (const p of params) {
    if (!Fp.isValid(CURVE[p]))
      throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
  }
  CURVE = Object.freeze(Object.assign({}, CURVE));
  return { CURVE, Fp, Fn };
}
function createKeygen(randomSecretKey, getPublicKey2) {
  return function keygen(seed) {
    const secretKey = randomSecretKey(seed);
    return { secretKey, publicKey: getPublicKey2(secretKey) };
  };
}

// node_modules/@noble/curves/abstract/weierstrass.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var divNearest = (num2, den) => (num2 + (num2 >= 0 ? den : -den) / _2n2) / den;
function _splitEndoScalar(k, basis, n) {
  aInRange("scalar", k, _0n4, n);
  const [[a1, b1], [a2, b2]] = basis;
  const c1 = divNearest(b2 * k, n);
  const c2 = divNearest(-b1 * k, n);
  let k1 = k - c1 * a1 - c2 * a2;
  let k2 = -c1 * b1 - c2 * b2;
  const k1neg = k1 < _0n4;
  const k2neg = k2 < _0n4;
  if (k1neg)
    k1 = -k1;
  if (k2neg)
    k2 = -k2;
  const MAX_NUM = bitMask(Math.ceil(bitLen(n) / 2)) + _1n4;
  if (k1 < _0n4 || k1 >= MAX_NUM || k2 < _0n4 || k2 >= MAX_NUM) {
    throw new Error("splitScalar (endomorphism): failed for k");
  }
  return { k1neg, k1, k2neg, k2 };
}
var _0n4 = /* @__PURE__ */ BigInt(0);
var _1n4 = /* @__PURE__ */ BigInt(1);
var _2n2 = /* @__PURE__ */ BigInt(2);
var _3n2 = /* @__PURE__ */ BigInt(3);
var _4n3 = /* @__PURE__ */ BigInt(4);
function weierstrass(params, extraOpts = {}) {
  const validated = createCurveFields("weierstrass", params, extraOpts);
  const Fp = validated.Fp;
  const Fn = validated.Fn;
  let CURVE = validated.CURVE;
  const { h: cofactor, n: CURVE_ORDER } = CURVE;
  validateObject(extraOpts, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    randomBytes: "function"
  });
  const { endo: endoOpts, allowInfinityPoint, clearCofactor, isTorsionFree, fromBytes, toBytes } = extraOpts;
  const randomBytes3 = extraOpts.randomBytes === void 0 ? randomBytes2 : extraOpts.randomBytes;
  if (endoOpts) {
    if (!Fp.is0(CURVE.a) || typeof endoOpts.beta !== "bigint" || !Array.isArray(endoOpts.basises)) {
      throw new Error('invalid endo: expected "beta": bigint and "basises": array');
    }
  }
  const endo = endoOpts ? {
    beta: endoOpts.beta,
    basises: endoOpts.basises.map((basis) => [...basis])
  } : void 0;
  const lengths = getWLengths(Fp, Fn);
  function assertCompressionIsSupported() {
    if (!Fp.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function pointToBytes2(_c, point, isCompressed) {
    if (point.is0()) {
      if (!allowInfinityPoint)
        throw new Error("bad point: ZERO");
      return Uint8Array.of(0);
    }
    const { x, y } = point.toAffine();
    const bx = Fp.toBytes(x);
    abool(isCompressed, "isCompressed");
    if (isCompressed) {
      assertCompressionIsSupported();
      const hasEvenY = !Fp.isOdd(y);
      return concatBytes2(pprefix(hasEvenY), bx);
    } else {
      return concatBytes2(Uint8Array.of(4), bx, Fp.toBytes(y));
    }
  }
  function pointFromBytes(bytes) {
    abytes2(bytes, void 0, "Point");
    const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths;
    const length = bytes.length;
    const head = bytes[0];
    const tail = bytes.subarray(1);
    if (allowInfinityPoint && length === 1 && head === 0)
      return { x: Fp.ZERO, y: Fp.ZERO };
    if (length === comp && (head === 2 || head === 3)) {
      const x = Fp.fromBytes(tail);
      if (!Fp.isValid(x))
        throw new Error("bad point: is not on curve, wrong x");
      const y2 = weierstrassEquation(x);
      let y;
      try {
        y = Fp.sqrt(y2);
      } catch (sqrtError) {
        const err = sqrtError instanceof Error ? ": " + sqrtError.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + err);
      }
      assertCompressionIsSupported();
      const evenY = Fp.isOdd(y);
      const evenH = (head & 1) === 1;
      if (evenH !== evenY)
        y = Fp.neg(y);
      return { x, y };
    } else if (length === uncomp && head === 4) {
      const L = Fp.BYTES;
      const x = Fp.fromBytes(tail.subarray(0, L));
      const y = Fp.fromBytes(tail.subarray(L, L * 2));
      if (!isValidXY(x, y))
        throw new Error("bad point: is not on curve");
      return { x, y };
    } else {
      throw new Error(`bad point: got length ${length}, expected compressed=${comp} or uncompressed=${uncomp}`);
    }
  }
  const encodePoint = toBytes === void 0 ? pointToBytes2 : toBytes;
  const decodePoint = fromBytes === void 0 ? pointFromBytes : fromBytes;
  const b3 = Fp.mul(CURVE.b, _3n2);
  const mulA = Fp.is0(CURVE.a) ? (_) => Fp.ZERO : (x) => Fp.mul(CURVE.a, x);
  function weierstrassEquation(x) {
    const x2 = Fp.sqr(x);
    const x3 = Fp.mul(x2, x);
    return Fp.add(Fp.add(x3, Fp.mul(x, CURVE.a)), CURVE.b);
  }
  function isValidXY(x, y) {
    const left = Fp.sqr(y);
    const right = weierstrassEquation(x);
    return Fp.eql(left, right);
  }
  if (!isValidXY(CURVE.Gx, CURVE.Gy))
    throw new Error("bad curve params: generator point");
  const _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n2), _4n3);
  const _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
  if (Fp.is0(Fp.add(_4a3, _27b2)))
    throw new Error("bad curve params: a or b");
  function acoord(title, n, banZero = false) {
    if (!Fp.isValid(n) || banZero && Fp.is0(n))
      throw new Error(`bad point coordinate ${title}`);
    return typeof n === "object" && n !== null ? Fp.create(n) : n;
  }
  function aprjpoint(other) {
    if (!(other instanceof Point))
      throw new Error("Weierstrass Point expected");
  }
  function splitEndoScalarN(k) {
    if (!endo || !endo.basises)
      throw new Error("no endo");
    return _splitEndoScalar(k, endo.basises, Fn.ORDER);
  }
  function pushWnafPair(points, scalars, p, k) {
    if (!Fn.isValid(k))
      throw new RangeError("invalid scalar: out of range");
    if (endo) {
      const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(k);
      const psi = new Point(Fp.mul(p.X, endo.beta), p.Y, p.Z);
      points.push(k1neg ? p.negate() : p, k2neg ? psi.negate() : psi);
      scalars.push(k1, k2);
    } else {
      points.push(p);
      scalars.push(k);
    }
  }
  const validityCache = /* @__PURE__ */ new WeakSet();
  class Point {
    static BASE = new Point(CURVE.Gx, CURVE.Gy, Fp.ONE);
    static ZERO = new Point(Fp.ZERO, Fp.ONE, Fp.ZERO);
    static Fp = Fp;
    static Fn = Fn;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(X, Y, Z) {
      this.X = acoord("x", X);
      this.Y = acoord("y", Y, true);
      this.Z = acoord("z", Z);
      Object.freeze(this);
    }
    static CURVE() {
      return CURVE;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(p) {
      const { x, y } = p || {};
      if (!p || !Fp.isValid(x) || !Fp.isValid(y))
        throw new Error("invalid affine point");
      if (p instanceof Point)
        throw new Error("projective point not allowed");
      if (Fp.is0(x) && Fp.is0(y))
        return Point.ZERO;
      return new Point(x, y, Fp.ONE);
    }
    static fromBytes(bytes) {
      const P = Point.fromAffine(decodePoint(abytes2(bytes, void 0, "point")));
      P.assertValidity();
      return P;
    }
    static fromHex(hex) {
      return Point.fromBytes(hexToBytes2(hex));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     * @param isLazy - true will defer table computation until the first multiplication
     */
    precompute(windowSize = 6, isLazy = true) {
      wnaf.setWindowSize(this, windowSize);
      if (!isLazy)
        this.multiply(_3n2);
      return this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const p = this;
      if (p.is0()) {
        if (allowInfinityPoint && Fp.is0(p.X) && Fp.eql(p.Y, Fp.ONE) && Fp.is0(p.Z))
          return;
        throw new Error("bad point: ZERO");
      }
      if (validityCache.has(p))
        return;
      const { x, y } = p.toAffine();
      if (!Fp.isValid(x) || !Fp.isValid(y))
        throw new Error("bad point: x or y not field elements");
      if (!isValidXY(x, y))
        throw new Error("bad point: equation left != right");
      if (!p.isTorsionFree())
        throw new Error("bad point: not in prime-order subgroup");
      validityCache.add(p);
    }
    hasEvenY() {
      const { y } = this.toAffine();
      if (!Fp.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !Fp.isOdd(y);
    }
    /** Compare one point to another. */
    equals(other) {
      aprjpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      const U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1));
      const U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
      return U1 && U2;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new Point(this.X, Fp.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { X: X1, Y: Y1, Z: Z1 } = this;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      let t0 = Fp.mul(X1, X1);
      let t1 = Fp.mul(Y1, Y1);
      let t2 = Fp.mul(Z1, Z1);
      let t3 = Fp.mul(X1, Y1);
      t3 = Fp.add(t3, t3);
      Z3 = Fp.mul(X1, Z1);
      Z3 = Fp.add(Z3, Z3);
      X3 = mulA(Z3);
      Y3 = Fp.mul(b3, t2);
      Y3 = Fp.add(X3, Y3);
      X3 = Fp.sub(t1, Y3);
      Y3 = Fp.add(t1, Y3);
      Y3 = Fp.mul(X3, Y3);
      X3 = Fp.mul(t3, X3);
      Z3 = Fp.mul(b3, Z3);
      t2 = mulA(t2);
      t3 = Fp.sub(t0, t2);
      t3 = mulA(t3);
      t3 = Fp.add(t3, Z3);
      Z3 = Fp.add(t0, t0);
      t0 = Fp.add(Z3, t0);
      t0 = Fp.add(t0, t2);
      t0 = Fp.mul(t0, t3);
      Y3 = Fp.add(Y3, t0);
      t2 = Fp.mul(Y1, Z1);
      t2 = Fp.add(t2, t2);
      t0 = Fp.mul(t2, t3);
      X3 = Fp.sub(X3, t0);
      Z3 = Fp.mul(t2, t1);
      Z3 = Fp.add(Z3, Z3);
      Z3 = Fp.add(Z3, Z3);
      return new Point(X3, Y3, Z3);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(other) {
      aprjpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      let t0 = Fp.mul(X1, X2);
      let t1 = Fp.mul(Y1, Y2);
      let t2 = Fp.mul(Z1, Z2);
      let t3 = Fp.add(X1, Y1);
      let t4 = Fp.add(X2, Y2);
      t3 = Fp.mul(t3, t4);
      t4 = Fp.add(t0, t1);
      t3 = Fp.sub(t3, t4);
      t4 = Fp.add(X1, Z1);
      let t5 = Fp.add(X2, Z2);
      t4 = Fp.mul(t4, t5);
      t5 = Fp.add(t0, t2);
      t4 = Fp.sub(t4, t5);
      t5 = Fp.add(Y1, Z1);
      X3 = Fp.add(Y2, Z2);
      t5 = Fp.mul(t5, X3);
      X3 = Fp.add(t1, t2);
      t5 = Fp.sub(t5, X3);
      Z3 = mulA(t4);
      X3 = Fp.mul(b3, t2);
      Z3 = Fp.add(X3, Z3);
      X3 = Fp.sub(t1, Z3);
      Z3 = Fp.add(t1, Z3);
      Y3 = Fp.mul(X3, Z3);
      t1 = Fp.add(t0, t0);
      t1 = Fp.add(t1, t0);
      t2 = mulA(t2);
      t4 = Fp.mul(b3, t4);
      t1 = Fp.add(t1, t2);
      t2 = Fp.sub(t0, t2);
      t2 = mulA(t2);
      t4 = Fp.add(t4, t2);
      t0 = Fp.mul(t1, t4);
      Y3 = Fp.add(Y3, t0);
      t0 = Fp.mul(t5, t4);
      X3 = Fp.mul(t3, X3);
      X3 = Fp.sub(X3, t0);
      t0 = Fp.mul(t3, t1);
      Z3 = Fp.mul(t5, Z3);
      Z3 = Fp.add(Z3, t0);
      return new Point(X3, Y3, Z3);
    }
    subtract(other) {
      aprjpoint(other);
      return this.add(other.negate());
    }
    is0() {
      return this.equals(Point.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses precomputed tables (signed fixed-window wNAF) when available.
     * Uses scalar blinding and avoids endomorphism splitting in the secret-scalar path.
     * @param scalar - by which the point would be multiplied
     * @returns New point
     */
    multiply(scalar) {
      if (!Fn.isValidNot0(scalar))
        throw new RangeError("invalid scalar: out of range");
      const { p, f } = wnaf.mulSecret(this, scalar, cofactor, normalize);
      return normalize([p, f])[0];
    }
    /**
     * Non-constant-time multiplication. Uses width-4 wNAF with GLV endomorphism splitting
     * when available (two half-width scalars sharing one halved doubling chain).
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(scalar) {
      const p = this;
      const sc = scalar;
      if (!Fn.isValid(sc))
        throw new RangeError("invalid scalar: out of range");
      if (sc === _0n4 || p.is0())
        return Point.ZERO;
      if (sc === _1n4)
        return p;
      if (wnaf.hasWindowSize(this))
        return wnaf.mulUnsafe(p, sc, normalize);
      const points = [];
      const scalars = [];
      pushWnafPair(points, scalars, p, sc);
      return mulAddUnsafe(Point, points, scalars);
    }
    /**
     * Non-constant-time double-scalar multiplication `a⋅this + b⋅other` (Strauss–Shamir).
     * Both walks share one doubling chain via {@link mulAddUnsafe}, and GLV endomorphism
     * (when available) halves the chain again by splitting each scalar into two half-width
     * parts. Used by ECDSA verification and public-key recovery for `R = u1⋅G + u2⋅P`.
     * Only for public scalars.
     */
    mulAddUnsafe(a, other, b) {
      aprjpoint(other);
      const points = [];
      const scalars = [];
      pushWnafPair(points, scalars, this, a);
      pushWnafPair(points, scalars, other, b);
      return mulAddUnsafe(Point, points, scalars);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(invertedZ) {
      const p = this;
      let iz = invertedZ;
      if (iz != null && !Fp.isValid(iz))
        throw new RangeError('"invertedZ" expected valid field element');
      const { X, Y, Z } = p;
      if (Fp.eql(Z, Fp.ONE))
        return { x: X, y: Y };
      const is0 = p.is0();
      if (iz == null)
        iz = is0 ? Fp.ONE : Fp.inv(Z);
      const x = Fp.mul(X, iz);
      const y = Fp.mul(Y, iz);
      const zz = Fp.mul(Z, iz);
      if (is0)
        return { x: Fp.ZERO, y: Fp.ZERO };
      if (!Fp.eql(zz, Fp.ONE))
        throw new Error("invZ was invalid");
      return { x, y };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      if (cofactor === _1n4)
        return true;
      if (isTorsionFree)
        return isTorsionFree(Point, this);
      return wnaf.mulUnsafe(this, CURVE_ORDER).is0();
    }
    clearCofactor() {
      if (cofactor === _1n4)
        return this;
      if (clearCofactor)
        return clearCofactor(Point, this);
      return this.multiplyUnsafe(cofactor);
    }
    isSmallOrder() {
      if (cofactor === _1n4)
        return this.is0();
      return this.clearCofactor().is0();
    }
    toBytes(isCompressed = true) {
      abool(isCompressed, "isCompressed");
      this.assertValidity();
      return encodePoint(Point, this, isCompressed);
    }
    toHex(isCompressed = true) {
      return bytesToHex2(this.toBytes(isCompressed));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const normalize = (points) => normalizeZ(Point, points);
  const wnaf = new ScalarMultiplier(Point, randomBytes3);
  if (wnaf.bits >= 6)
    Point.BASE.precompute(6);
  Object.freeze(Point.prototype);
  Object.freeze(Point);
  return Point;
}
function pprefix(hasEvenY) {
  return Uint8Array.of(hasEvenY ? 2 : 3);
}
function getWLengths(Fp, Fn) {
  return {
    secretKey: Fn.BYTES,
    publicKey: 1 + Fp.BYTES,
    publicKeyUncompressed: 1 + 2 * Fp.BYTES,
    publicKeyHasPrefix: true,
    // Raw compact `(r || s)` signature width; DER and recovered signatures use
    // different lengths outside this helper.
    signature: 2 * Fn.BYTES
  };
}

// node_modules/@noble/curves/secp256k1.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var secp256k1_CURVE = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
};
var secp256k1_ENDO = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
};
var _0n5 = /* @__PURE__ */ BigInt(0);
var _2n3 = /* @__PURE__ */ BigInt(2);
function sqrtMod(y) {
  const P = secp256k1_CURVE.p;
  const _3n3 = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
  const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
  const b2 = y * y * y % P;
  const b3 = b2 * b2 * y % P;
  const b6 = pow2(b3, _3n3, P) * b3 % P;
  const b9 = pow2(b6, _3n3, P) * b3 % P;
  const b11 = pow2(b9, _2n3, P) * b2 % P;
  const b22 = pow2(b11, _11n, P) * b11 % P;
  const b44 = pow2(b22, _22n, P) * b22 % P;
  const b88 = pow2(b44, _44n, P) * b44 % P;
  const b176 = pow2(b88, _88n, P) * b88 % P;
  const b220 = pow2(b176, _44n, P) * b44 % P;
  const b223 = pow2(b220, _3n3, P) * b3 % P;
  const t1 = pow2(b223, _23n, P) * b22 % P;
  const t2 = pow2(t1, _6n, P) * b2 % P;
  const root = pow2(t2, _2n3, P);
  if (!Fpk1.eql(Fpk1.sqr(root), y))
    throw new Error("Cannot find square root");
  return root;
}
var Fpk1 = /* @__PURE__ */ Field(secp256k1_CURVE.p, { sqrt: sqrtMod });
var Pointk1 = /* @__PURE__ */ weierstrass(secp256k1_CURVE, {
  Fp: Fpk1,
  endo: secp256k1_ENDO
});
var TAGGED_HASH_PREFIXES = /* @__PURE__ */ Object.create(null);
function taggedHash(tag, ...messages) {
  let tagP = TAGGED_HASH_PREFIXES[tag];
  if (tagP === void 0) {
    const tagH = sha256(asciiToBytes(tag));
    tagP = concatBytes2(tagH, tagH);
    TAGGED_HASH_PREFIXES[tag] = tagP;
  }
  return sha256(concatBytes2(tagP, ...messages));
}
var pointToBytes = (point) => point.toBytes(true).slice(1);
var affineXToBytes = ({ x }) => Fpk1.toBytes(x);
var hasEven = (y) => !Fpk1.isOdd(y);
function schnorrGetExtPubKey(priv) {
  const { Fn, BASE } = Pointk1;
  const d_ = Fn.fromBytes(abytes2(priv, 32, "secretKey"));
  const p = BASE.multiply(d_);
  const affine = p.toAffine();
  const scalar = hasEven(affine.y) ? d_ : Fn.neg(d_);
  return { scalar, bytes: affineXToBytes(affine) };
}
function lift_x(x) {
  const Fp = Fpk1;
  if (!Fp.isValidNot0(x))
    throw new Error("invalid x: Fail if x \u2265 p");
  const xx = Fp.sqr(x);
  const c = Fp.add(Fp.mulN(xx, x), BigInt(7));
  let y = Fp.sqrt(c);
  if (!hasEven(y))
    y = Fp.neg(y);
  const p = Pointk1.fromAffine({ x, y });
  p.assertValidity();
  return p;
}
var num = bytesToNumberBE;
function challenge(...args) {
  return Pointk1.Fn.create(num(taggedHash("BIP0340/challenge", ...args)));
}
function schnorrGetPublicKey(secretKey) {
  return schnorrGetExtPubKey(secretKey).bytes;
}
function schnorrSign(message, secretKey, auxRand = randomBytes(32)) {
  const { Fn, BASE } = Pointk1;
  const m = copyBytes(abytes2(message, void 0, "message"));
  const { bytes: px, scalar: d } = schnorrGetExtPubKey(secretKey);
  const a = abytes2(auxRand, 32, "auxRand");
  const t = Fn.toBytes(d ^ num(taggedHash("BIP0340/aux", a)));
  const rand = taggedHash("BIP0340/nonce", t, px, m);
  const k_ = Fn.create(num(rand));
  if (k_ === _0n5)
    throw new Error("sign failed: k is zero");
  const p = BASE.multiply(k_);
  const affine = p.toAffine();
  const k = hasEven(affine.y) ? k_ : Fn.neg(k_);
  const rx = affineXToBytes(affine);
  const e = challenge(rx, px, m);
  const sig = new Uint8Array(64);
  sig.set(rx, 0);
  sig.set(Fn.toBytes(Fn.create(k + e * d)), 32);
  if (!schnorrVerify(sig, m, px))
    throw new Error("sign: Invalid signature produced");
  return sig;
}
function schnorrVerify(signature, message, publicKey) {
  const { Fp, Fn, BASE } = Pointk1;
  const sig = abytes2(signature, 64, "signature");
  const m = abytes2(message, void 0, "message");
  const pub = abytes2(publicKey, 32, "publicKey");
  try {
    const P = lift_x(num(pub));
    const rBytes = sig.subarray(0, 32);
    const r = num(rBytes);
    if (!Fp.isValidNot0(r))
      return false;
    const s = num(sig.subarray(32, 64));
    if (!Fn.isValidNot0(s))
      return false;
    const e = challenge(rBytes, pointToBytes(P), m);
    const R = BASE.mulAddUnsafe(s, P, Fn.neg(e));
    const { x, y } = R.toAffine();
    if (R.is0() || !hasEven(y) || !Fp.eql(x, r))
      return false;
    return true;
  } catch (error) {
    return false;
  }
}
var schnorr = /* @__PURE__ */ (() => {
  const size = 32;
  const seedLength = 48;
  const randomSecretKey = (seed) => {
    seed = seed === void 0 ? randomBytes(seedLength) : seed;
    return mapHashToField(abytes2(seed, seedLength, "seed"), secp256k1_CURVE.n);
  };
  return Object.freeze({
    keygen: createKeygen(randomSecretKey, schnorrGetPublicKey),
    getPublicKey: schnorrGetPublicKey,
    sign: schnorrSign,
    verify: schnorrVerify,
    Point: Pointk1,
    utils: Object.freeze({
      randomSecretKey,
      taggedHash,
      lift_x,
      pointToBytes
    }),
    lengths: Object.freeze({
      secretKey: size,
      publicKey: size,
      publicKeyHasPrefix: false,
      signature: size * 2,
      seed: seedLength
    })
  });
})();

// packages/sdk/src/room.ts
import {
  buildHello,
  isLocalHost,
  buildSay,
  buildSignal,
  CHAT_LIMITS,
  createChatGate,
  emojiOnly,
  parseSay,
  liveRelays,
  ROOM_RELAYS,
  getPublicKey,
  guestColor,
  guestName,
  openSignal,
  packPose,
  ROOM_LIMITS,
  ROOM_SIGNAL_KIND,
  lobbyName,
  roomTopic,
  shouldInitiate,
  unpackPose,
  claimsKey,
  decodeLook,
  generatedLook,
  markFor,
  PASS_LIMITS,
  DEVICE_GRANT_KIND,
  DEVICE_LIMITS,
  hasEventShape,
  shortNpub,
  verifyRoomPass,
  createRate,
  itemCoordinate,
  isTryingItem,
  buildTints,
  buildWear,
  parseWear,
  parseProofWord,
  buildSize,
  parseSize,
  buildHands,
  handsClosedAny,
  parseHands,
  AVATAR_KIND,
  LOOK_NOTE_LIMIT,
  readLookModel,
  verifyEvent
} from "@nswp/core";

// packages/sdk/src/room-values.ts
var VALUE_NAME = /^([a-z0-9-]+):[a-z0-9-]+$/;
var VALUE_NAME_LONGEST = 32;
var VALUE_NAMES_KEPT = ["juke", "room"];
var VALUE_BYTES = 4096;
var VALUE_EVERY_MS = 1e3;
var VALUE_MEMBERS = 64;
var VALUE_NAMES_PER_MEMBER = 16;
var VALUE_SAID = { burst: 4, perSecond: 1 };
var encoder = new TextEncoder();
function valueName(name) {
  if (typeof name !== "string" || name.length > VALUE_NAME_LONGEST) return false;
  const m = VALUE_NAME.exec(name);
  return !!m && !VALUE_NAMES_KEPT.includes(m[1]);
}
function valueJson(value) {
  let json;
  try {
    json = JSON.stringify(value);
  } catch {
    return null;
  }
  if (typeof json !== "string") return null;
  if (json.length * 3 > VALUE_BYTES && encoder.encode(json).length > VALUE_BYTES) return null;
  return json;
}
function valueWord(seq, name, json) {
  return `val:${seq}:${name}=${json}`;
}
var WORD = /^val:(\d{1,12}):([a-z0-9:-]{3,32})=/;
function readValueWord(word) {
  if (word.length > VALUE_BYTES + 64) return null;
  const m = WORD.exec(word);
  if (!m || !valueName(m[2])) return null;
  const json = word.slice(m[0].length);
  if (json.length * 3 > VALUE_BYTES && encoder.encode(json).length > VALUE_BYTES) return null;
  try {
    return { seq: Number(m[1]), name: m[2], value: JSON.parse(json) };
  } catch {
    return null;
  }
}

// packages/sdk/src/room.ts
var PLAY_WORD = /^(shot|hit|did|st|tint):/;
var PLAY_SAID = { burst: 40, perSecond: 30 };
var JUKE_WORD = /^juke:(here|now|ping|pong):/;
var JUKE_SAID = { burst: 8, perSecond: 1, longest: 200 };
var JUKE_TIME_WORD = /^juke:(ping|pong):/;
var JUKE_TIME_SAID = { burst: 4, perSecond: 1 };
var DEFAULT_ICE = [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }];
var ICE_FROM = "https://bitblocks-ice.bitunlock.workers.dev/";
function trialAsksNoIce() {
  if (typeof window === "undefined" || typeof location === "undefined") return false;
  const host = String(location.hostname ?? "").toLowerCase();
  return window.__nswpTrial?.iceFrom === null && (isLocalHost(host) || host.endsWith(".test"));
}
var ICE_FROM_WAIT_MS = 3e3;
async function askIce(url) {
  try {
    const res = await fetch(url, { credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(ICE_FROM_WAIT_MS) });
    if (!res.ok) return null;
    const got = await res.json();
    if (!Array.isArray(got.iceServers) || typeof got.ttl !== "number" || !(got.ttl >= 60)) return null;
    const servers = [];
    for (const s of got.iceServers.slice(0, 8)) {
      const urls = (Array.isArray(s?.urls) ? s.urls : []).filter((u) => typeof u === "string" && u.length < 200 && /^(stun|turns?):[^\s]+$/.test(u)).slice(0, 8);
      if (!urls.length) continue;
      const turn = urls.some((u) => u.startsWith("turn"));
      if (turn && (typeof s.username !== "string" || typeof s.credential !== "string")) continue;
      servers.push(turn ? { urls, username: s.username, credential: s.credential } : { urls });
    }
    return servers.length ? { servers, ttl: Math.min(got.ttl, 86400) } : null;
  } catch {
    return null;
  }
}
var HELLO_EVERY_MS = 2e4;
var RECORDING_HOLD_MS = 6e3;
var CONNECT_TIMEOUT_MS = 25e3;
var RETRY_AT_MS = 15e3;
var FULL_WINDOW_S = 15;
var SILENT_TIMEOUT_MS = 8e3;
var NAMED_WAIT_MS = 7e3;
var GATHER_TIMEOUT_MS = 2500;
var hexToBytes3 = (hex) => {
  if (!/^[0-9a-f]{64}$/.test(hex)) throw new Error("not a key");
  return Uint8Array.from(hex.match(/../g).map((b) => parseInt(b, 16)));
};
var AVATAR_EVERY_MS = 3e3;
var FACE_EVERY_MS = 2e3;
var PROOFS_SAID = { kept: 2, burst: 2, everyMs: 2e3 };
var SIZE_EVERY_MS = 1e3;
var HANDS_SAID = { everyMs: 100, againMs: 2e3 };
var HAND_SAID_MS = 250;
function modelOf(note, author) {
  if (!verifyEvent(note) || note.kind !== AVATAR_KIND || note.pubkey !== author) return void 0;
  return readLookModel(note) ?? void 0;
}
function modelFrom(text, author) {
  try {
    return modelOf(JSON.parse(text), author);
  } catch {
    return void 0;
  }
}
function seenLook(member, said) {
  const look = said?.look ?? generatedLook(member.pubkey);
  if (member.identity) return { ...look, mark: markFor(member.identity) };
  if (said && claimsKey(said.seed)) return { ...look, mark: markFor(member.pubkey) };
  return look;
}
var PASS_TRIES = 4;
var RoomSession = class {
  self;
  /** The room's name. For the default room it changes as a full lobby sends this visitor on: "lobby", "lobby-2", … */
  name;
  /** Where its handshake happens (`roomTopic`): changes with the name. */
  topic;
  status = "connecting";
  key;
  /** The relays this room's handshake goes through: the world's own, or `ROOM_RELAYS`. */
  relays;
  /** Keys this visitor won't be in a room with: session keys, and the identity keys behind names. */
  blocked = /* @__PURE__ */ new Set();
  /** Identity keys the world's owner keeps out. Never the visitor's own: never kept or carried on. */
  ownerBlocked = /* @__PURE__ */ new Set();
  /** Session keys let go this visit for the world's rules (the owner's list, or no pass where one is needed): not answered again. */
  turnedAway = /* @__PURE__ */ new Set();
  /** Whether this room shows only people whose pass checks out: so where it is by invitation, too. */
  namedOnly;
  /** Whether guest accounts may be in this room (`JoinOptions.takesGuests`). */
  takesGuests;
  devicesOut;
  /** Where the world is by invitation, who may be in its rooms; null where it isn't. */
  invited = null;
  /** In a room that shows only named people: the members shown, by session key, and what arrived for each before. */
  announced = /* @__PURE__ */ new Set();
  waiting = /* @__PURE__ */ new Map();
  maxMembers;
  iceServers;
  /** Where TURN servers are asked for (`JoinOptions.iceFrom`), or null. */
  iceFrom;
  iceTimer;
  sockets = /* @__PURE__ */ new Map();
  peers = /* @__PURE__ */ new Map();
  seen = /* @__PURE__ */ new Set();
  listeners = {
    member: /* @__PURE__ */ new Set(),
    leave: /* @__PURE__ */ new Set(),
    pose: /* @__PURE__ */ new Set(),
    look: /* @__PURE__ */ new Set(),
    identity: /* @__PURE__ */ new Set(),
    recording: /* @__PURE__ */ new Set(),
    holding: /* @__PURE__ */ new Set(),
    hand: /* @__PURE__ */ new Set(),
    wearing: /* @__PURE__ */ new Set(),
    size: /* @__PURE__ */ new Set(),
    hands: /* @__PURE__ */ new Set(),
    face: /* @__PURE__ */ new Set(),
    proofs: /* @__PURE__ */ new Set(),
    play: /* @__PURE__ */ new Set(),
    juke: /* @__PURE__ */ new Set(),
    value: /* @__PURE__ */ new Set(),
    screen: /* @__PURE__ */ new Set(),
    video: /* @__PURE__ */ new Set(),
    tune: /* @__PURE__ */ new Set(),
    music: /* @__PURE__ */ new Set(),
    audio: /* @__PURE__ */ new Set(),
    said: /* @__PURE__ */ new Set(),
    status: /* @__PURE__ */ new Set(),
    unreached: /* @__PURE__ */ new Set()
  };
  look;
  /** The world's origin: the only place a pass shown here may have been made for. */
  origin;
  /** The world's address, which the room's topic is made from. */
  world;
  /** Which lobby this is, where it is the world's default room ("lobby" is 1); null for a room by name. */
  lobby = null;
  /** The name its lobbies are counted from: "lobby", or an open room's own name. */
  base = "lobby";
  /** Whose hello this visitor has heard in this lobby: a "full" is taken only from one of them. */
  heardHello = /* @__PURE__ */ new Set();
  /** Who said "full" before their hello was heard: taken if their hello comes while it still may be. */
  fullBefore = /* @__PURE__ */ new Set();
  /** When each member's joining hello was signed, in seconds: who joined before whom, for a full lobby. */
  joinedAtOf = /* @__PURE__ */ new Map();
  /** This visitor's own pass, as it is said to the others, and when it stops. */
  pass = null;
  /** The grant behind it, as it is said to the others, where a headset's own key made the pass. */
  grant = null;
  /** This visitor's own look note, as it is handed to each member: only where it is their pass's key's. */
  avatar = null;
  /** The item this visitor says they are holding, by its coordinate, or "". */
  held = "";
  /** The hand this visitor holds things in, as said: the right unless they said otherwise. */
  heldSide = "right";
  /** The emoji this visitor shows on their face until they change it, or "". */
  face = "";
  /** What this visitor wears on their head, as it is said ("wear:…"), or "" for nothing said yet. */
  worn = "";
  /** The proofs this visitor shows beside paid things held or worn, as said ("proof:…"): two at most. */
  proofs = [];
  /** This visitor's size, as it is said ("size:…"), or "" for nothing said yet. */
  sized = "";
  /** How closed this visitor's hands are: as last said ("hands:…", or "" for nothing yet), as wanted, and when. */
  handsSaid = "";
  handsWant = "";
  handsSaidAt = 0;
  handsSoon;
  handsAgain;
  /** The colours this visitor chose for what they hold, as they are said ("tint:…"), or "". */
  tints = "";
  passUntil = 0;
  recordingTimer;
  /** This visitor's shared screen, while they share one. */
  screen = null;
  screenTimer;
  /** This visitor's music, while they share it. */
  tune = null;
  tuneTimer;
  /** Whose music this visitor is listening to. */
  heard = /* @__PURE__ */ new Set();
  hearTimer;
  /** Whose screens this visitor is watching. */
  watched = /* @__PURE__ */ new Set();
  watchTimer;
  mic = null;
  /** This visitor's own words, counted as everyone's are. */
  words = createChatGate();
  timers = [];
  closed = false;
  /** When this visitor joined, in unix seconds, and who has joined since (by a joining hello signed after it). */
  joinedAt = Math.floor(Date.now() / 1e3);
  newer = /* @__PURE__ */ new Set();
  /** How many tries at connecting to each member there have been since they were last connected (`Peer.attempt`). */
  attempts = /* @__PURE__ */ new Map();
  constructor(opts = {}) {
    const world = opts.world ?? `${location.origin}${location.pathname}`;
    this.origin = new URL(world).origin;
    let key = schnorr.utils.randomSecretKey();
    let proven = null;
    if (opts.identity) {
      try {
        const named = hexToBytes3(opts.identity.sessionKey);
        const device = opts.identity.device;
        const checked = verifyRoomPass(opts.identity.pass, { origin: this.origin, session: getPublicKey(named), ...device ? { device } : {} });
        const text = JSON.stringify(opts.identity.pass);
        const grant = device ? JSON.stringify(device) : null;
        if (checked.ok && text.length <= PASS_LIMITS.chars && (!grant || grant.length <= DEVICE_LIMITS.chars)) {
          key = named;
          proven = checked.value;
          this.pass = text;
          this.grant = grant;
          this.passUntil = checked.value.expiresAt;
        }
      } catch {
      }
    }
    this.key = key;
    const pubkey = getPublicKey(this.key);
    const mine = opts.look ? decodeLook(opts.look) : null;
    this.look = mine?.ok ? opts.look : null;
    this.self = { pubkey, guest: true, name: guestName(pubkey), color: guestColor(pubkey), look: generatedLook(pubkey), recording: false };
    if (proven) Object.assign(this.self, { guest: false, identity: proven.pubkey, name: proven.name || (proven.guest ? guestName(proven.pubkey) : shortNpub(proven.pubkey)), ...proven.guest ? { guestAccount: true } : {}, ...proven.picture ? { picture: proven.picture } : {}, ...proven.banner ? { banner: proven.banner } : {}, ...proven.about ? { about: proven.about } : {} });
    this.self.look = seenLook(this.self, mine?.ok ? mine.value : void 0);
    if (proven && opts.avatar) {
      const text = JSON.stringify(opts.avatar);
      const model = text.length <= LOOK_NOTE_LIMIT ? modelOf(opts.avatar, proven.pubkey) : void 0;
      if (model) {
        this.avatar = text;
        this.self.model = model;
      }
    }
    this.name = (opts.name ?? "lobby").slice(0, ROOM_LIMITS.maxNameChars);
    this.base = this.name;
    this.world = world;
    this.lobby = this.name === "lobby" || opts.open === true && lobbyName(1, this.name) !== null ? 1 : null;
    this.topic = roomTopic(world, this.name);
    this.relays = liveRelays(opts.relays, ROOM_RELAYS);
    this.maxMembers = opts.maxMembers ?? ROOM_LIMITS.defaultMaxMembers;
    this.iceServers = opts.iceServers ?? DEFAULT_ICE;
    this.iceFrom = trialAsksNoIce() ? null : opts.iceFrom === void 0 ? ICE_FROM : opts.iceFrom;
    for (const k of opts.blocked ?? []) if (/^[0-9a-f]{64}$/.test(k)) this.blocked.add(k);
    for (const k of opts.ownerBlocked ?? []) if (/^[0-9a-f]{64}$/.test(k)) this.ownerBlocked.add(k);
    this.invited = opts.invited ? new Set([...opts.invited].filter((k) => /^[0-9a-f]{64}$/.test(k))) : null;
    this.namedOnly = opts.namedOnly === true || this.invited !== null;
    this.takesGuests = opts.takesGuests !== false;
    this.devicesOut = opts.devicesOut ?? null;
  }
  /** Who may be in this world's rooms, as its gate last read the owner's allow list. Anyone here not on it is let go at once. */
  setInvited(keys) {
    if (keys === null || this.invited === null) return;
    this.invited = new Set([...keys].filter((k) => /^[0-9a-f]{64}$/.test(k)));
    for (const peer of [...this.peers.values()]) if (peer.member.identity && !this.invited.has(peer.member.identity)) this.turnAway(peer.member.pubkey);
  }
  /**
   * The keys the world's owner keeps out, as the world's gate last read them. Anyone here whose pass names one is
   * let go at once: to them, this visitor has left. Nobody is told, and nothing is kept.
   */
  setOwnerBlocked(keys) {
    this.ownerBlocked = new Set([...keys].filter((k) => /^[0-9a-f]{64}$/.test(k)));
    for (const peer of [...this.peers.values()]) if (peer.member.identity && this.ownerBlocked.has(peer.member.identity)) this.turnAway(peer.member.pubkey);
  }
  /** Let someone go for the world's rules, and answer them no more this visit. */
  turnAway(pubkey) {
    this.turnedAway.add(pubkey);
    try {
      this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
    } catch {
    }
    this.drop(pubkey, true);
  }
  /**
   * Stop being in a room with someone. The connection to them is closed and
   * no new one is made, by their session key and, if they came by name, by
   * the key behind the name: so it holds when they come back. It is this
   * visitor's decision alone and nobody else is told; to the blocked person,
   * this visitor has left. Returns what was blocked, or null if they aren't
   * here.
   */
  block(pubkey) {
    const peer = this.peers.get(pubkey);
    if (!peer) return null;
    const { identity, name } = peer.member;
    this.blocked.add(pubkey);
    if (identity) this.blocked.add(identity);
    try {
      this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
    } catch {
    }
    this.drop(pubkey, true);
    return { session: pubkey, ...identity ? { identity } : {}, name };
  }
  /** Let someone back: they are connected to again the next time either side announces itself. */
  unblock(key) {
    this.blocked.delete(key);
  }
  isBlocked(key) {
    return this.blocked.has(key);
  }
  on(event, fn) {
    this.listeners[event].add(fn);
    return () => this.listeners[event].delete(fn);
  }
  emit(event, ...args) {
    const about = args[0];
    if (this.namedOnly && about && typeof about === "object" && about !== this.self && !this.announced.has(about.pubkey)) {
      if (event === "audio" || event === "music" || event === "video") {
        const kept = this.waiting.get(about.pubkey) ?? [];
        this.waiting.set(about.pubkey, [...kept.filter((w) => w.kind !== event), { kind: event, stream: args[1] }]);
      }
      return;
    }
    for (const fn of this.listeners[event]) {
      try {
        fn(...args);
      } catch (err) {
        console.error("nswp-sdk room listener failed", err);
      }
    }
  }
  get members() {
    return [...this.peers.values()].filter((p) => p.open && (!this.namedOnly || this.announced.has(p.member.pubkey))).map((p) => p.member);
  }
  /** How many relays are currently connected. */
  get relayCount() {
    return [...this.sockets.values()].filter((s) => s.readyState === WebSocket.OPEN).length;
  }
  start() {
    this.joinedAt = Math.floor(Date.now() / 1e3);
    for (const url of this.relays) this.connectRelay(url);
    this.timers.push(
      setInterval(() => this.announce(), HELLO_EVERY_MS),
      setInterval(() => this.sweep(), 2e3)
    );
    addEventListener("pagehide", this.onPageHide);
    setTimeout(() => {
      if (!this.closed && this.relayCount === 0) this.setStatus("no-relays");
    }, 8e3);
  }
  onPageHide = () => this.leave();
  setStatus(s) {
    if (this.status === s) return;
    this.status = s;
    noteWorld("room", { state: s, people: this.peers.size, ms: Date.now() - this.joinedAt * 1e3 });
    this.emit("status", s);
  }
  connectRelay(url) {
    if (this.closed) return;
    let ws;
    try {
      ws = new WebSocket(url);
    } catch {
      return;
    }
    this.sockets.set(url, ws);
    ws.onopen = () => {
      ws.send(JSON.stringify(["REQ", "room", { kinds: [ROOM_SIGNAL_KIND], "#x": [this.topic], since: Math.floor(Date.now() / 1e3) - 5 }]));
      ws.send(JSON.stringify(["EVENT", buildHello(this.topic, this.key, void 0, { first: Math.floor(Date.now() / 1e3) - this.joinedAt < 15 })]));
      this.setStatus("open");
    };
    ws.onmessage = (msg) => {
      let data;
      try {
        data = JSON.parse(String(msg.data));
      } catch {
        return;
      }
      if (Array.isArray(data) && data[0] === "EVENT" && data[1] === "room") void this.onEvent(data[2]);
    };
    ws.onclose = () => {
      if (this.sockets.get(url) === ws) this.sockets.delete(url);
      if (!this.closed) setTimeout(() => this.connectRelay(url), 5e3);
    };
    ws.onerror = () => {
    };
  }
  publish(event) {
    const frame = JSON.stringify(["EVENT", event]);
    for (const ws of this.sockets.values()) if (ws.readyState === WebSocket.OPEN) ws.send(frame);
  }
  announce() {
    if (!this.closed && this.peers.size < this.maxMembers - 1) this.publish(buildHello(this.topic, this.key));
  }
  async onEvent(raw) {
    const id = raw?.id;
    if (typeof id !== "string" || this.seen.has(id)) return;
    this.seen.add(id);
    if (this.seen.size > 2e3) this.seen.clear();
    const opened = openSignal(raw, this.key, this.topic);
    if (!opened || this.closed) return;
    const { from, message } = opened;
    if (this.blocked.has(from) || this.turnedAway.has(from)) return;
    const existing = this.peers.get(from);
    try {
      switch (message.t) {
        case "hello":
        case "welcome": {
          if (message.t === "hello") {
            if (this.heardHello.size > 500) this.heardHello.clear();
            this.heardHello.add(from);
            if (this.fullBefore.has(from) && this.mayMoveOn()) return this.moveOn(this.lobby + 1);
          }
          if (existing) return;
          const at = raw.created_at;
          if (message.t === "hello" && message.first === true && typeof at === "number") {
            if (this.joinedAtOf.size > 500) this.joinedAtOf.clear();
            this.joinedAtOf.set(from, at);
          }
          if (this.peers.size >= this.maxMembers - 1) {
            if (message.t === "hello" && message.first === true && typeof at === "number" && this.answersForFull()) this.tellFull(from, at);
            if (this.peers.size >= this.maxMembers - 1) return;
          }
          if (message.t === "hello" && message.first === true && typeof at === "number" && (at > this.joinedAt || at === this.joinedAt && from > this.self.pubkey)) this.newer.add(from);
          if (shouldInitiate(this.self.pubkey, from)) await this.offerTo(from);
          else if (message.t === "hello") this.publish(buildSignal(this.topic, this.key, from, { t: "welcome" }));
          return;
        }
        case "offer": {
          if (existing?.open) return;
          if (shouldInitiate(this.self.pubkey, from)) return;
          if (!existing && this.peers.size >= this.maxMembers - 1) return;
          if (existing) this.drop(from, false);
          await this.answerTo(from, message.sdp);
          return;
        }
        case "answer": {
          if (!existing || existing.pc.signalingState !== "have-local-offer") return;
          await existing.pc.setRemoteDescription({ type: "answer", sdp: message.sdp });
          return;
        }
        case "bye":
          this.attempts.delete(from);
          this.drop(from, true);
          return;
        case "full":
          if (!this.mayMoveOn()) return;
          if (this.heardHello.has(from)) {
            noteWorld("room", { state: "full", people: this.peers.size });
            return this.moveOn(this.lobby + 1);
          }
          if (this.fullBefore.size < 50) this.fullBefore.add(from);
          return;
      }
    } catch (err) {
      console.warn("nswp-sdk room handshake failed", err);
      this.drop(from, false);
    }
  }
  createPeer(pubkey) {
    const pc = new RTCPeerConnection({ iceServers: this.iceServers });
    const peer = {
      member: { pubkey, guest: true, name: guestName(pubkey), color: guestColor(pubkey), look: generatedLook(pubkey), recording: false, ...this.newer.has(pubkey) ? { joinedAfterYou: true } : {} },
      pc,
      refused: 0,
      words: createChatGate(),
      plays: createRate(PLAY_SAID.burst, PLAY_SAID.perSecond),
      jukes: createRate(JUKE_SAID.burst, JUKE_SAID.perSecond),
      jukeTimes: createRate(JUKE_TIME_SAID.burst, JUKE_TIME_SAID.perSecond),
      open: false,
      lastSeen: Date.now(),
      startedAt: Date.now(),
      attempt: (this.attempts.get(pubkey) ?? 0) + 1
    };
    if (this.attempts.size > 500) this.attempts.clear();
    this.attempts.set(pubkey, peer.attempt);
    this.peers.set(pubkey, peer);
    pc.ontrack = (e) => {
      const stream = e.streams[0] ?? new MediaStream([e.track]);
      if (e.track.kind === "video") this.emit("video", peer.member, stream);
      else this.emit(e.transceiver && e.transceiver === this.musicTransceiver(pc) ? "music" : "audio", peer.member, stream);
    };
    pc.onconnectionstatechange = () => {
      if (this.peers.get(pubkey) !== peer) return;
      if (pc.connectionState === "failed" && !peer.open) this.notOpened(pubkey, peer);
      else if (pc.connectionState === "failed" || pc.connectionState === "closed") this.drop(pubkey, peer.open);
    };
    return peer;
  }
  wirePoseChannel(peer, ch) {
    ch.binaryType = "arraybuffer";
    peer.pose = ch;
    ch.onopen = () => {
      if (peer.open || this.peers.get(peer.member.pubkey) !== peer) return;
      peer.open = true;
      peer.lastSeen = Date.now();
      peer.openedAt = Date.now();
      this.attempts.delete(peer.member.pubkey);
      this.emit("member", peer.member);
      this.introduce(ch);
    };
    ch.onmessage = (e) => {
      if (e.data === "scr:1" || e.data === "scr:0") {
        peer.sharingUntil = e.data === "scr:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        this.markSharing(peer);
        return;
      }
      if (e.data === "mus:1" || e.data === "mus:0") {
        peer.tuneUntil = e.data === "mus:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        this.markTune(peer);
        return;
      }
      if (e.data === "hear:1" || e.data === "hear:0") {
        peer.hearingUntil = e.data === "hear:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        void this.feedTune(peer);
        return;
      }
      if (e.data === "watch:1" || e.data === "watch:0") {
        peer.watchingUntil = e.data === "watch:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        void this.feed(peer);
        return;
      }
      if (e.data === "rec:1" || e.data === "rec:0") {
        peer.recordingUntil = e.data === "rec:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        this.markRecording(peer);
        return;
      }
      if (typeof e.data === "string") {
        if (e.data.startsWith("avatar:")) {
          const text = e.data.slice(7);
          const now = Date.now();
          if (text.length <= LOOK_NOTE_LIMIT && text !== peer.avatar && now - (peer.avatarAt ?? -AVATAR_EVERY_MS) >= AVATAR_EVERY_MS) {
            peer.avatar = text;
            peer.avatarAt = now;
            this.redraw(peer);
          }
        } else if (e.data.startsWith("look:")) {
          if (e.data === "look:") {
            if (peer.said) {
              delete peer.said;
              this.redraw(peer);
            }
          } else {
            const said = decodeLook(e.data.slice(5));
            if (said.ok) {
              peer.said = said.value;
              this.redraw(peer);
            }
          }
        } else if (e.data.startsWith("id:")) this.checkPass(peer, e.data.slice(3));
        else if (e.data.startsWith("device:")) this.takeGrant(peer, e.data.slice(7));
        else if (e.data.startsWith("face:")) {
          const emoji = emojiOnly(e.data.slice(5))?.[0] ?? "";
          const now = Date.now();
          if ((peer.member.face ?? "") !== emoji && now - (peer.faceAt ?? -FACE_EVERY_MS) >= FACE_EVERY_MS) {
            peer.faceAt = now;
            if (emoji) peer.member.face = emoji;
            else delete peer.member.face;
            this.emit("face", peer.member, emoji);
          }
        } else if (e.data.startsWith("size:")) {
          const said = parseSize(e.data);
          const now = Date.now();
          const was = peer.member.size;
          const same = said === "" ? !was : !!said && !!was && said.eye === was.eye && said.reach === was.reach && said.sitting === was.sitting;
          if (said !== null && !same && now - (peer.sizeAt ?? -SIZE_EVERY_MS) >= SIZE_EVERY_MS) {
            peer.sizeAt = now;
            if (said) peer.member.size = said;
            else delete peer.member.size;
            this.emit("size", peer.member, said || null);
          }
        } else if (e.data.startsWith("hands:")) {
          const said = parseHands(e.data);
          const now = Date.now();
          const was = buildHands(peer.member.hands ?? null);
          if (said && e.data !== was && now - (peer.handsAt ?? -HANDS_SAID.everyMs) >= HANDS_SAID.everyMs / 2) {
            peer.handsAt = now;
            if (handsClosedAny(said)) peer.member.hands = said;
            else delete peer.member.hands;
            this.emit("hands", peer.member, said);
          }
        } else if (e.data.startsWith("wear:")) {
          const worn = parseWear(e.data);
          const was = peer.member.wearing;
          if (worn && (worn.item !== (was?.item ?? "") || buildTints(worn.tints) !== buildTints(was?.tints ?? {}))) {
            if (worn.item) peer.member.wearing = worn;
            else delete peer.member.wearing;
            this.emit("wearing", peer.member, worn);
          }
        } else if (e.data.startsWith("proof:")) {
          const word = e.data.slice(6);
          const had = peer.member.proofs ?? [];
          if (!had.includes(word) && parseProofWord(word)) {
            const now = Date.now();
            const gate = peer.proofsLeft ??= { left: PROOFS_SAID.burst, at: now };
            const steps = Math.floor((now - gate.at) / PROOFS_SAID.everyMs);
            gate.left = Math.min(PROOFS_SAID.burst, gate.left + steps);
            gate.at = gate.left === PROOFS_SAID.burst ? now : gate.at + steps * PROOFS_SAID.everyMs;
            if (gate.left > 0) {
              gate.left--;
              peer.member.proofs = [word, ...had].slice(0, PROOFS_SAID.kept);
              this.emit("proofs", peer.member, peer.member.proofs);
            }
          }
        } else if (e.data === "hand:left" || e.data === "hand:right") {
          const side = e.data === "hand:left" ? "left" : "right";
          const now = Date.now();
          if ((peer.member.heldSide ?? "right") !== side && now - (peer.handAt ?? -HAND_SAID_MS) >= HAND_SAID_MS) {
            peer.handAt = now;
            if (side === "left") peer.member.heldSide = "left";
            else delete peer.member.heldSide;
            this.emit("hand", peer.member, side);
          }
        } else if (e.data.startsWith("hold:")) {
          const named = itemCoordinate(e.data.slice(5));
          const item = isTryingItem(named) ? "" : named;
          if ((peer.member.holding ?? "") !== item) {
            if (item) peer.member.holding = item;
            else delete peer.member.holding;
            this.emit("holding", peer.member, item);
          }
        } else if (PLAY_WORD.test(e.data)) {
          if (peer.plays.take(Date.now())) this.emit("play", peer.member, e.data);
        } else if (JUKE_WORD.test(e.data)) {
          if (e.data.length <= JUKE_SAID.longest && (JUKE_TIME_WORD.test(e.data) ? peer.jukeTimes : peer.jukes).take(Date.now())) this.emit("juke", peer.member, e.data);
        } else if (e.data.startsWith("val:")) {
          const got = readValueWord(e.data);
          if (got) {
            const values = peer.values ??= /* @__PURE__ */ new Map();
            let had = values.get(got.name);
            if (!had && values.size < VALUE_NAMES_PER_MEMBER) values.set(got.name, had = { seq: -1, gate: createRate(VALUE_SAID.burst, VALUE_SAID.perSecond) });
            if (had && got.seq > had.seq && had.gate.take(Date.now())) {
              had.seq = got.seq;
              if (this.namedOnly && !this.announced.has(peer.member.pubkey)) (peer.valuesWaiting ??= /* @__PURE__ */ new Map()).set(got.name, got.value);
              else this.emit("value", peer.member, got.name, got.value);
            }
          }
        } else if (e.data.startsWith("say:")) {
          const line = parseSay(e.data);
          const now = Date.now();
          if (line && peer.words.take(line.id, now)) this.emit("said", peer.member, { ...line, at: now });
        }
        return;
      }
      if (!(e.data instanceof ArrayBuffer)) return;
      const pose = unpackPose(e.data);
      if (!pose) return;
      peer.lastSeen = Date.now();
      this.emit("pose", peer.member, pose);
    };
    ch.onclose = () => {
      if (this.peers.get(peer.member.pubkey) === peer) this.drop(peer.member.pubkey, peer.open);
    };
  }
  /** Draw a member again if what is known about them changes how they look. */
  redraw(peer) {
    const look = seenLook(peer.member, peer.said);
    let model;
    if (peer.member.identity && peer.avatar) {
      if (peer.avatarRead?.text !== peer.avatar || peer.avatarRead.author !== peer.member.identity) peer.avatarRead = { text: peer.avatar, author: peer.member.identity, model: modelFrom(peer.avatar, peer.member.identity) };
      model = peer.avatarRead.model;
    }
    if (JSON.stringify(look) === JSON.stringify(peer.member.look) && JSON.stringify(model) === JSON.stringify(peer.member.model)) return;
    peer.member.look = look;
    if (model) peer.member.model = model;
    else delete peer.member.model;
    this.emit("look", peer.member, look);
  }
  /**
   * A member has shown a pass. It counts only if it checks out for this site
   * and names the session key they are speaking with, which they have already
   * proved they hold: the handshake was signed with it.
   */
  checkPass(peer, text) {
    if (text === peer.shown || text.length > PASS_LIMITS.chars || peer.refused >= PASS_TRIES) return;
    peer.shown = text;
    let event;
    try {
      event = JSON.parse(text);
    } catch {
      peer.refused++;
      return;
    }
    const out = peer.grant ? this.devicesOut?.known(peer.grant.pubkey) : void 0;
    const checked = verifyRoomPass(event, { origin: this.origin, session: peer.member.pubkey, ...peer.grant ? { device: peer.grant } : {}, ...out ? { devicesOut: out } : {} });
    if (!checked.ok) {
      peer.refused++;
      return;
    }
    if (this.blocked.has(checked.value.pubkey)) {
      this.blocked.add(peer.member.pubkey);
      try {
        this.publish(buildSignal(this.topic, this.key, peer.member.pubkey, { t: "bye" }));
      } catch {
      }
      this.drop(peer.member.pubkey, true);
      return;
    }
    if (this.invited && !this.invited.has(checked.value.pubkey) && !peer.grant && !this.ownerBlocked.has(checked.value.pubkey)) return;
    if (this.ownerBlocked.has(checked.value.pubkey) || this.invited && !this.invited.has(checked.value.pubkey)) return this.turnAway(peer.member.pubkey);
    if (checked.value.guest && !this.takesGuests) return this.turnAway(peer.member.pubkey);
    peer.passUntil = checked.value.expiresAt;
    Object.assign(peer.member, { guest: false, identity: checked.value.pubkey, name: checked.value.name || (checked.value.guest ? guestName(checked.value.pubkey) : shortNpub(checked.value.pubkey)) });
    if (checked.value.device) peer.member.device = checked.value.device;
    else delete peer.member.device;
    if (checked.value.device && peer.grant) this.askDevicesOut(peer, peer.grant);
    if (checked.value.guest) peer.member.guestAccount = true;
    else delete peer.member.guestAccount;
    if (this.namedOnly && !this.announced.has(peer.member.pubkey)) {
      this.announced.add(peer.member.pubkey);
      if (peer.open) this.emit("member", peer.member);
      for (const w of this.waiting.get(peer.member.pubkey) ?? []) this.emit(w.kind, peer.member, w.stream);
      this.waiting.delete(peer.member.pubkey);
      if (peer.open) {
        for (const [name, value] of peer.valuesWaiting ?? []) if (value !== null) this.emit("value", peer.member, name, value);
      }
      delete peer.valuesWaiting;
    }
    if (checked.value.picture) peer.member.picture = checked.value.picture;
    else delete peer.member.picture;
    if (checked.value.banner) peer.member.banner = checked.value.banner;
    else delete peer.member.banner;
    if (checked.value.about) peer.member.about = checked.value.about;
    else delete peer.member.about;
    this.emit("identity", peer.member);
    this.redraw(peer);
  }
  /** A pass that has run out leaves a guest behind. */
  expire(now) {
    for (const peer of [...this.peers.values()]) {
      if (!peer.passUntil || now < peer.passUntil) continue;
      if (this.namedOnly) {
        this.turnAway(peer.member.pubkey);
        continue;
      }
      delete peer.passUntil;
      delete peer.shown;
      delete peer.member.identity;
      delete peer.member.picture;
      delete peer.member.banner;
      delete peer.member.about;
      delete peer.member.guestAccount;
      delete peer.member.device;
      Object.assign(peer.member, { guest: true, name: guestName(peer.member.pubkey) });
      this.emit("identity", peer.member);
      this.redraw(peer);
    }
    if (this.pass && now >= this.passUntil) {
      this.pass = null;
      delete this.self.identity;
      delete this.self.picture;
      delete this.self.banner;
      delete this.self.about;
      delete this.self.model;
      delete this.self.guestAccount;
      this.avatar = null;
      Object.assign(this.self, { guest: true, name: guestName(this.self.pubkey) });
      const mine = this.look ? decodeLook(this.look) : null;
      this.self.look = seenLook(this.self, mine?.ok ? mine.value : void 0);
      this.emit("identity", this.self);
    }
  }
  /**
   * Ask for the list of devices this member's identity signed out, at most once a day (`DevicesOut.ask`). Where it
   * names their device from after its grant was made, their pass no longer counts: they are let go in a room that
   * shows only named people, and a guest anywhere else, and their pass isn't read again this visit.
   */
  askDevicesOut(peer, grant) {
    const reader = this.devicesOut;
    if (!reader) return;
    void reader.ask(grant.pubkey).then((out) => {
      const device = peer.member.device;
      if (this.closed || !out || !device || this.peers.get(peer.member.pubkey) !== peer || peer.grant !== grant) return;
      const before = out.get(device);
      if (before === void 0 || grant.created_at >= before) return;
      peer.refused = PASS_TRIES;
      if (this.namedOnly) return this.turnAway(peer.member.pubkey);
      delete peer.passUntil;
      delete peer.member.identity;
      delete peer.member.picture;
      delete peer.member.banner;
      delete peer.member.about;
      delete peer.member.guestAccount;
      delete peer.member.device;
      delete peer.member.model;
      Object.assign(peer.member, { guest: true, name: guestName(peer.member.pubkey) });
      this.emit("identity", peer.member);
      this.redraw(peer);
    });
  }
  /**
   * A member has said the grant behind their pass (`device:`, NSWP-06): kept to check their pass with. A new one
   * has the pass they showed checked again with it, the next time they say it. Only the pass says who they are.
   */
  takeGrant(peer, text) {
    if (text === peer.grantText || text.length > DEVICE_LIMITS.chars || peer.refused >= PASS_TRIES) return;
    peer.grantText = text;
    let event;
    try {
      event = JSON.parse(text);
    } catch {
      peer.refused++;
      return;
    }
    if (!hasEventShape(event) || event.kind !== DEVICE_GRANT_KIND) {
      peer.refused++;
      return;
    }
    peer.grant = event;
    const shown3 = peer.shown;
    peer.shown = void 0;
    if (shown3) this.checkPass(peer, shown3);
  }
  /**
   * Tell one member how you look and, if you came by name, who you are. The
   * channel drops what it can't deliver at once, so each is said a few times
   * over the first seconds.
   */
  introduce(ch) {
    if (!this.look && !this.pass && !this.held && this.heldSide === "right" && !this.face && !this.worn && !this.sized && !this.handsSaid && !this.proofs.length) return;
    const avatar = this.pass ? this.avatar : null;
    let left = 4;
    const say = () => {
      if (this.closed || ch.readyState !== "open") return;
      try {
        if (this.look) ch.send(`look:${this.look}`);
        if (this.pass && this.grant) ch.send(`device:${this.grant}`);
        if (this.pass) ch.send(`id:${this.pass}`);
        if (avatar) ch.send(`avatar:${avatar}`);
        if (this.held) ch.send(`hold:${this.held}`);
        if (this.heldSide === "left") ch.send("hand:left");
        if (this.held && this.tints) ch.send(this.tints);
        if (this.face) ch.send(`face:${this.face}`);
        if (this.worn && this.worn !== "wear:") ch.send(this.worn);
        for (const proof of this.proofs) ch.send(`proof:${proof}`);
        if (this.sized && this.sized !== "size:") ch.send(this.sized);
        if (this.handsSaid && this.handsSaid !== "hands:0000") ch.send(this.handsSaid);
      } catch {
      }
      if (--left > 0) setTimeout(say, 1500);
    };
    say();
  }
  async gathered(pc) {
    if (pc.iceGatheringState !== "complete") {
      await new Promise((resolve) => {
        const timer = setTimeout(resolve, GATHER_TIMEOUT_MS);
        pc.addEventListener("icegatheringstatechange", () => {
          if (pc.iceGatheringState === "complete") {
            clearTimeout(timer);
            resolve();
          }
        });
      });
    }
    return pc.localDescription.sdp;
  }
  audioTransceiver(pc) {
    return pc.getTransceivers().find((t) => t.receiver.track.kind === "audio");
  }
  /** The second sound line: music. Voice is the first. */
  musicTransceiver(pc) {
    return pc.getTransceivers().filter((t) => t.receiver.track.kind === "audio")[1];
  }
  videoTransceiver(pc) {
    return pc.getTransceivers().find((t) => t.receiver.track.kind === "video");
  }
  async offerTo(pubkey) {
    const peer = this.createPeer(pubkey);
    const audio = peer.pc.addTransceiver("audio", { direction: "sendrecv" });
    if (this.mic) await audio.sender.replaceTrack(this.mic);
    peer.pc.addTransceiver("video", { direction: "sendrecv" });
    peer.pc.addTransceiver("audio", { direction: "sendrecv" });
    this.wirePoseChannel(peer, peer.pc.createDataChannel("pose", { ordered: false, maxRetransmits: 0 }));
    await peer.pc.setLocalDescription(await peer.pc.createOffer());
    const sdp = await this.gathered(peer.pc);
    if (this.peers.get(pubkey) === peer) this.publish(buildSignal(this.topic, this.key, pubkey, { t: "offer", sdp }));
  }
  async answerTo(pubkey, sdp) {
    const peer = this.createPeer(pubkey);
    peer.pc.ondatachannel = (e) => {
      if (e.channel.label === "pose") this.wirePoseChannel(peer, e.channel);
    };
    await peer.pc.setRemoteDescription({ type: "offer", sdp });
    const audio = this.audioTransceiver(peer.pc);
    if (audio) {
      audio.direction = "sendrecv";
      if (this.mic) await audio.sender.replaceTrack(this.mic);
    }
    const video = this.videoTransceiver(peer.pc);
    if (video) video.direction = "sendrecv";
    const music = this.musicTransceiver(peer.pc);
    if (music) music.direction = "sendrecv";
    await peer.pc.setLocalDescription(await peer.pc.createAnswer());
    const answer = await this.gathered(peer.pc);
    if (this.peers.get(pubkey) === peer) this.publish(buildSignal(this.topic, this.key, pubkey, { t: "answer", sdp: answer }));
  }
  markRecording(peer) {
    const on = (peer.recordingUntil ?? 0) > Date.now();
    if (on === peer.member.recording) return;
    peer.member.recording = on;
    this.emit("recording", peer.member, on);
  }
  markSharing(peer) {
    const on = (peer.sharingUntil ?? 0) > Date.now();
    if (on === !!peer.member.sharing) return;
    peer.member.sharing = on;
    if (!on) this.watched.delete(peer.member.pubkey);
    this.emit("screen", peer.member, on);
  }
  /** Send this visitor's screen to a member who is watching it, and stop when they aren't or there is none. */
  async feed(peer) {
    const wants = !!this.screen && (peer.watchingUntil ?? 0) > Date.now();
    if (wants === !!peer.fed) return;
    peer.fed = wants;
    try {
      const sender = this.videoTransceiver(peer.pc)?.sender;
      await sender?.replaceTrack(wants ? this.screen : null);
      if (wants && sender) {
        const params = sender.getParameters();
        params.degradationPreference = "maintain-resolution";
        for (const e of params.encodings ?? []) e.maxBitrate = 25e5;
        await sender.setParameters(params).catch(() => {
        });
      }
    } catch {
    }
  }
  markTune(peer) {
    const on = (peer.tuneUntil ?? 0) > Date.now();
    if (on === !!peer.member.music) return;
    peer.member.music = on;
    if (!on) this.heard.delete(peer.member.pubkey);
    this.emit("tune", peer.member, on);
  }
  /** Send this visitor's music to a member who is listening to it, and stop when they aren't or there is none. */
  async feedTune(peer) {
    const wants = !!this.tune && (peer.hearingUntil ?? 0) > Date.now();
    if (wants === !!peer.tuned) return;
    peer.tuned = wants;
    try {
      await this.musicTransceiver(peer.pc)?.sender.replaceTrack(wants ? this.tune : null);
    } catch {
    }
  }
  /**
   * Offer music to the room, or stop. Like a screen, offering sends nothing
   * by itself: it goes only to members who ask to hear it, and they ask only
   * while they are near and have said they want to hear shared music at all.
   */
  async setMusic(track) {
    this.tune = track;
    this.self.music = !!track;
    clearInterval(this.tuneTimer);
    const say = () => this.tellAll(this.tune ? "mus:1" : "mus:0");
    say();
    if (track) this.tuneTimer = setInterval(say, 2e3);
    else setTimeout(say, 400);
    await Promise.all(
      [...this.peers.values()].map(async (peer) => {
        peer.tuned = false;
        await this.feedTune(peer).catch(() => {
        });
        if (!track) await this.musicTransceiver(peer.pc)?.sender.replaceTrack(null).catch(() => {
        });
      })
    );
  }
  /** How many members this visitor's music is going to now. */
  get musicListeners() {
    return this.tune ? [...this.peers.values()].filter((p) => p.open && p.tuned).length : 0;
  }
  /** Ask to be sent a member's music, or to stop being sent it. Asked again every couple of seconds while listening. */
  listen(pubkey, on) {
    if (on === this.heard.has(pubkey)) return;
    if (on) this.heard.add(pubkey);
    else this.heard.delete(pubkey);
    const peer = this.peers.get(pubkey);
    if (peer?.open && peer.pose?.readyState === "open") {
      try {
        peer.pose.send(on ? "hear:1" : "hear:0");
      } catch {
      }
    }
    clearInterval(this.hearTimer);
    if (this.heard.size) this.hearTimer = setInterval(() => this.tellAll("hear:1", (p) => this.heard.has(p.member.pubkey)), 2e3);
  }
  isListening(pubkey) {
    return this.heard.has(pubkey);
  }
  tellAll(word, to) {
    for (const peer of this.peers.values()) {
      if (!peer.open || peer.pose?.readyState !== "open" || to && !to(peer)) continue;
      try {
        peer.pose.send(word);
      } catch {
      }
    }
  }
  /**
   * Offer a screen to the room, or stop. Offering sends nothing by itself:
   * each member is told it is there, and it goes only to those who ask to
   * watch. Stopping takes it from everyone at once.
   */
  async setScreen(track) {
    this.screen = track;
    this.self.sharing = !!track;
    clearInterval(this.screenTimer);
    const say = () => this.tellAll(this.screen ? "scr:1" : "scr:0");
    say();
    if (track) this.screenTimer = setInterval(say, 2e3);
    else setTimeout(say, 400);
    await Promise.all(
      [...this.peers.values()].map(async (peer) => {
        peer.fed = false;
        await this.feed(peer).catch(() => {
        });
        if (!track) await this.videoTransceiver(peer.pc)?.sender.replaceTrack(null).catch(() => {
        });
      })
    );
  }
  /** Whether this visitor is offering their screen. */
  get sharing() {
    return !!this.screen;
  }
  /** How many members this visitor's screen is going to now. */
  get screenViewers() {
    return this.screen ? [...this.peers.values()].filter((p) => p.open && p.fed).length : 0;
  }
  /**
   * Ask to be sent a member's screen, or to stop being sent it. Nothing
   * arrives unless they are sharing. It is asked again every couple of
   * seconds while watching, so a member who stops being asked stops sending.
   */
  watch(pubkey, on) {
    if (on) this.watched.add(pubkey);
    else this.watched.delete(pubkey);
    const peer = this.peers.get(pubkey);
    if (peer?.open && peer.pose?.readyState === "open") {
      try {
        peer.pose.send(on ? "watch:1" : "watch:0");
      } catch {
      }
    }
    clearInterval(this.watchTimer);
    if (this.watched.size) this.watchTimer = setInterval(() => this.tellAll("watch:1", (p) => this.watched.has(p.member.pubkey)), 2e3);
  }
  isWatching(pubkey) {
    return this.watched.has(pubkey);
  }
  /**
   * Say that you are recording what you see, or have stopped. The others are
   * shown a light on your figure while it is true. An honest client says so
   * whenever it records other people; nothing can make a dishonest one.
   */
  /**
   * Say what this visitor is holding, or "" for nothing (protocol/17-items.md). The others are told its
   * coordinate and nothing else: each fetches and checks the item for themselves, or draws nothing.
   */
  setHolding(item) {
    const named = itemCoordinate(item);
    const next = isTryingItem(named) ? "" : named;
    if (next === this.held) return;
    this.held = next;
    if (next) this.self.holding = next;
    else delete this.self.holding;
    let left = 3;
    const say = () => {
      if (this.closed || this.held !== next) return;
      for (const peer of this.peers.values()) {
        if (!peer.open || peer.pose?.readyState !== "open") continue;
        try {
          peer.pose.send(`hold:${next}`);
        } catch {
        }
      }
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say which hand this visitor holds things in (protocol/06-rooms.md, `hand`): the others draw what they hold there.
   * The right is what nothing said means. Said a few times, because the channel doesn't try again, and to anyone who
   * comes in later where it is the left.
   */
  setHeldSide(side) {
    if (side === this.heldSide) return;
    this.heldSide = side;
    let left = 3;
    const say = () => {
      if (this.closed || this.heldSide !== side) return;
      this.tellAll(`hand:${side}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say how this visitor looks now, or null for plain (protocol/05-looks.md, "Your look goes with you"): where their
   * client's word came after they had joined. Said a few times, and to anyone who comes in later. A page from before
   * this kit ignores a plain one, and keeps the look it had until they join again.
   */
  setLook(look) {
    const mine = look ? decodeLook(look) : null;
    const next = mine?.ok ? look : null;
    if (next === this.look) return;
    this.look = next;
    this.self.look = seenLook(this.self, mine?.ok ? mine.value : void 0);
    let left = 3;
    const say = () => {
      if (this.closed || this.look !== next) return;
      this.tellAll(`look:${next ?? ""}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say this visitor's size, or null for none (docs/plans/docent-figure.md, phase 2): their standing eye height, their
   * reach and whether they are seated, and nothing else. Said a few times, and to anyone who comes in later.
   */
  setSize(size) {
    const next = buildSize(size);
    if (next === this.sized || next === "size:" && !this.sized) return;
    this.sized = next;
    const said = parseSize(next);
    if (said) this.self.size = said;
    else delete this.self.size;
    let left = 3;
    const say = () => {
      if (this.closed || this.sized !== next) return;
      this.tellAll(next);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say how closed this visitor's hands are, or null for none tracked (docs/plans/docent-figure.md, phase 2, slice
   * 3): four numbers in tenths and nothing else. Said on a change, ten times a second at most, again every 2 seconds
   * while either is closed, and to anyone who comes in later.
   */
  setHands(hands) {
    const next = buildHands(hands);
    if (next === this.handsWant) return;
    this.handsWant = next;
    const said = parseHands(next);
    if (handsClosedAny(said)) this.self.hands = said;
    else delete this.self.hands;
    this.sayHands();
  }
  sayHands() {
    if (this.closed || this.handsWant === this.handsSaid || this.handsWant === "hands:0000" && !this.handsSaid) return;
    const wait = HANDS_SAID.everyMs - (Date.now() - this.handsSaidAt);
    if (wait > 0) {
      this.handsSoon ??= setTimeout(() => {
        this.handsSoon = void 0;
        this.sayHands();
      }, wait);
      return;
    }
    this.handsSaid = this.handsWant;
    this.handsSaidAt = Date.now();
    this.tellAll(this.handsSaid);
    clearInterval(this.handsAgain);
    clearTimeout(this.handsAgain);
    this.handsAgain = this.handsSaid === "hands:0000" ? setTimeout(() => this.handsSaid === "hands:0000" && this.tellAll(this.handsSaid), HANDS_SAID.againMs) : setInterval(() => this.tellAll(this.handsSaid), HANDS_SAID.againMs);
  }
  /**
   * Say what this visitor wears on their head, and in which colours, or "" for nothing (protocol/17-items.md, "Worn
   * things"). The others are told its coordinate and its colours and nothing else: each fetches and checks the hat
   * for themselves, or draws none.
   */
  setWearing(item, tints = {}) {
    const next = buildWear(item, tints);
    if (next === this.worn || next === "wear:" && !this.worn) return;
    this.worn = next;
    const said = parseWear(next);
    if (said?.item) this.self.wearing = said;
    else delete this.self.wearing;
    let left = 3;
    const say = () => {
      if (this.closed || this.worn !== next) return;
      this.tellAll(next);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Show the proofs beside the paid things this visitor holds or wears, or none (protocol/10-identity.md, "A proof's
   * form"): `<end>.<mark>.<signature>` each, as the service signed it; two at most, one held and one worn. The others
   * are told nothing more: each checks a proof against the thing, the pass and the cancelled list, or draws the thing
   * on nobody. Said a few times when one is new, and to anyone who comes in later; never otherwise. Anything not in a
   * proof's form is never said.
   */
  setProofs(proofs) {
    const next = [...new Set(proofs.filter((p) => parseProofWord(p)))].slice(0, PROOFS_SAID.kept);
    const fresh = next.filter((p) => !this.proofs.includes(p));
    if (!fresh.length && next.length === this.proofs.length) return;
    this.proofs = next;
    if (next.length) this.self.proofs = next;
    else delete this.self.proofs;
    if (!fresh.length) return;
    let left = 3;
    const say = () => {
      if (this.closed) return;
      for (const proof of fresh) if (this.proofs.includes(proof)) this.tellAll(`proof:${proof}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Show an emoji on this visitor's face until they change it (the chat's `/face`), or "" to clear it. The others are
   * told the emoji and nothing else, now and as anyone comes in later. Anything that isn't one emoji is "".
   */
  setFace(emoji) {
    const next = emojiOnly(emoji)?.[0] ?? "";
    if (next === this.face) return;
    this.face = next;
    if (next) this.self.face = next;
    else delete this.self.face;
    let left = 3;
    const say = () => {
      if (this.closed || this.face !== next) return;
      this.tellAll(`face:${next}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say something of an item in play to everyone: a thing sent out, a hit, a sound, this visitor's state
   * (`buildShot`, `buildHit`, `buildDid`, `buildState` in the core). Anything that isn't one of those is not sent.
   */
  tellPlay(said) {
    if (this.closed || typeof said !== "string" || said.length > 200 || !PLAY_WORD.test(said)) return;
    if (said.startsWith("tint:")) this.tints = said;
    this.tellAll(said);
    if (!said.startsWith("did:")) setTimeout(() => !this.closed && this.tellAll(said), 90);
  }
  /**
   * Say something of the room's jukebox (NSWP-18, "A jukebox"): to everyone, or to one member by their key (a newcomer
   * told what plays). Anything that isn't a jukebox's word is not sent. Said twice, as the channel doesn't try again;
   * `once`, said once (the host's time: a copy 90 ms later would only read its round trip wrong).
   */
  tellJuke(said, to, o = {}) {
    if (this.closed || typeof said !== "string" || said.length > JUKE_SAID.longest || !JUKE_WORD.test(said)) return;
    const who = to ? (peer) => peer.member.pubkey === to : void 0;
    this.tellAll(said, who);
    if (!o.once) setTimeout(() => !this.closed && this.tellAll(said, who), 90);
  }
  /**
   * Say a value of the world's own (`val:`, room-values.ts): a word made by `valueWord`, to everyone, or to one member
   * by their key (a newcomer told what this visitor holds). Said twice to everyone, as the channel doesn't try again;
   * once to a newcomer, whose channel has just opened. Anything that isn't such a word is not sent.
   */
  tellValue(word, to) {
    if (this.closed || typeof word !== "string" || !readValueWord(word)) return;
    const who = to ? (peer) => peer.member.pubkey === to : void 0;
    this.tellAll(word, who);
    if (!to) setTimeout(() => !this.closed && this.tellAll(word), 90);
  }
  /** When this visitor joined this room (its lobby), in unix seconds, as its joining hello says. */
  get joinedSince() {
    return this.joinedAt;
  }
  setRecording(on) {
    if (on === this.self.recording) return;
    this.self.recording = on;
    clearInterval(this.recordingTimer);
    const say = () => {
      for (const peer of this.peers.values()) {
        if (!peer.open || peer.pose?.readyState !== "open") continue;
        try {
          peer.pose.send(on ? "rec:1" : "rec:0");
        } catch {
        }
      }
    };
    say();
    if (on) this.recordingTimer = setInterval(say, 2e3);
    else setTimeout(say, 400);
  }
  drop(pubkey, announce) {
    const peer = this.peers.get(pubkey);
    if (!peer) return;
    this.peers.delete(pubkey);
    this.waiting.delete(pubkey);
    try {
      peer.pc.close();
    } catch {
    }
    if (announce && peer.open) this.emit("leave", peer.member);
    this.announced.delete(pubkey);
  }
  /**
   * A try at connecting to someone that failed, or never opened. A first try is made again at once, afresh, by the
   * one who makes the offer; the other answers the new offer as it comes. A later one is given up, and said
   * (`unreached`): the room tries again at the next hello.
   */
  notOpened(pubkey, peer) {
    if (this.peers.get(pubkey) !== peer || peer.open) return;
    this.drop(pubkey, false);
    if (this.closed) return;
    if (peer.attempt === 1 && shouldInitiate(this.self.pubkey, pubkey)) {
      void this.offerTo(pubkey).catch(() => this.drop(pubkey, false));
      return;
    }
    if (peer.attempt >= 2) this.emit("unreached", pubkey);
  }
  /**
   * Whether this visitor is the one who tells a newcomer that this full room is full: the member with the lowest
   * session key of those it is connected to, so a newcomer hears it once, not from everyone here.
   */
  /** Whether a "full" may still send this visitor on: in a lobby before the last, and only just joined it. */
  mayMoveOn() {
    return this.lobby !== null && this.lobby < ROOM_LIMITS.lobbies && Math.floor(Date.now() / 1e3) - this.joinedAt <= FULL_WINDOW_S;
  }
  answersForFull() {
    for (const p of this.peers.values()) if (p.open && p.member.pubkey < this.self.pubkey) return false;
    return true;
  }
  /**
   * A newcomer (`from`, who signed their joining hello at `at`) finds this room full. Who stays is who joined first,
   * then the lower key: where someone here joined after them, only a moment ago, it is that one who is told to go
   * on, and the newcomer takes their place. Otherwise the newcomer is told.
   */
  tellFull(from, at) {
    const now = Math.floor(Date.now() / 1e3);
    const later = (k, t) => t > at || t === at && k > from;
    let last = null;
    for (const p of this.peers.values()) {
      const t = this.joinedAtOf.get(p.member.pubkey);
      if (t === void 0 || now - t > FULL_WINDOW_S || !later(p.member.pubkey, t)) continue;
      if (!last || t > last.at || t === last.at && p.member.pubkey > last.pubkey) last = { pubkey: p.member.pubkey, at: t };
    }
    const go = last ? last.pubkey : from;
    this.publish(buildHello(this.topic, this.key));
    this.publish(buildSignal(this.topic, this.key, go, { t: "full" }));
    if (last) this.drop(last.pubkey, true);
  }
  /**
   * Told that this lobby is full: say goodbye to anyone here, and go to lobby `n` on the same relays, as someone
   * just joining it. The sockets stay open; only what they listen for changes.
   */
  moveOn(n) {
    const name = lobbyName(n, this.base);
    if (!name || this.closed) return;
    for (const pubkey of [...this.peers.keys()]) {
      try {
        this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
      } catch {
      }
      this.drop(pubkey, true);
    }
    this.newer.clear();
    this.attempts.clear();
    this.joinedAtOf.clear();
    this.heardHello.clear();
    this.fullBefore.clear();
    this.lobby = n;
    this.name = name;
    this.topic = roomTopic(this.world, name);
    this.joinedAt = Math.floor(Date.now() / 1e3);
    for (const ws of this.sockets.values()) {
      if (ws.readyState !== WebSocket.OPEN) continue;
      ws.send(JSON.stringify(["REQ", "room", { kinds: [ROOM_SIGNAL_KIND], "#x": [this.topic], since: Math.floor(Date.now() / 1e3) - 5 }]));
      ws.send(JSON.stringify(["EVENT", buildHello(this.topic, this.key, void 0, { first: true })]));
    }
    this.emit("status", this.status);
  }
  /**
   * Ask for TURN servers (`iceFrom`), and use them beside the room's own STUN: for connections made from now on, and,
   * when they are asked for again before they run out, for those already made (`setConfiguration`). Where none come,
   * what the room had is kept, and nothing more is asked. Asked again at four fifths of what they are good for.
   *
   * @internal Called by `room.join`; not for a world.
   */
  async askForIce() {
    if (!this.iceFrom || this.closed) return;
    const got = await askIce(this.iceFrom);
    if (this.closed) return;
    if (got) {
      const own2 = this.iceServers.filter((s) => !s.username);
      const stun = own2.length ? own2 : DEFAULT_ICE;
      this.iceServers = [...stun, ...got.servers.filter((s) => s.username)];
      for (const peer of this.peers.values()) {
        try {
          peer.pc.setConfiguration({ iceServers: this.iceServers });
        } catch {
        }
      }
    }
    clearTimeout(this.iceTimer);
    if (got) this.iceTimer = setTimeout(() => void this.askForIce(), got.ttl * 800);
  }
  sweep() {
    const now = Date.now();
    for (const [pubkey, peer] of this.peers) {
      this.markRecording(peer);
      this.markSharing(peer);
      void this.feed(peer);
      this.markTune(peer);
      void this.feedTune(peer);
      if (!peer.open && peer.attempt === 1 && now - peer.startedAt > RETRY_AT_MS && shouldInitiate(this.self.pubkey, pubkey)) this.notOpened(pubkey, peer);
      else if (!peer.open && now - peer.startedAt > CONNECT_TIMEOUT_MS) this.notOpened(pubkey, peer);
      else if (this.namedOnly && peer.open && !this.announced.has(pubkey) && now - (peer.openedAt ?? now) > NAMED_WAIT_MS) this.turnAway(pubkey);
      else if (peer.open && now - peer.lastSeen > SILENT_TIMEOUT_MS) this.drop(pubkey, true);
    }
    this.expire(Math.floor(now / 1e3));
  }
  /** Send your pose to everyone. Call 10–20 times a second, from a timer rather than the render loop. */
  /**
   * Write a few words to the room. They go straight to each member, as poses do: no relay sees them and nothing
   * keeps them. They are sent a few times over, because the channel doesn't try again, and each reader takes the
   * first. Returns "said" (and `said` fires here too, with `self`), "nothing" if there was nothing to say, or
   * "slow" if this visitor has said too much in a short while: nothing is sent then.
   */
  say(text) {
    const word = buildSay(text);
    const line = word ? parseSay(word) : null;
    if (!word || !line || this.closed) return "nothing";
    const now = Date.now();
    if (!this.words.take(line.id, now)) return "slow";
    this.tellAll(word);
    for (let i = 1; i < CHAT_LIMITS.repeats; i++) setTimeout(() => !this.closed && this.tellAll(word), i * CHAT_LIMITS.repeatGapMs);
    this.emit("said", this.self, { ...line, at: now });
    return "said";
  }
  sendPose(pose) {
    if (this.closed) return;
    let packet;
    for (const peer of this.peers.values()) {
      if (peer.open && peer.pose?.readyState === "open" && peer.pose.bufferedAmount < 4096) {
        packet ??= packPose(pose);
        peer.pose.send(packet);
      }
    }
  }
  /** Start or stop sending a microphone track to everyone. */
  async setMicrophone(track) {
    this.mic = track;
    await Promise.all(
      [...this.peers.values()].map(async (peer) => {
        try {
          await this.audioTransceiver(peer.pc)?.sender.replaceTrack(track);
        } catch {
        }
      })
    );
  }
  leave() {
    if (this.closed) return;
    for (const pubkey of this.peers.keys()) {
      try {
        this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
      } catch {
      }
    }
    this.closed = true;
    clearTimeout(this.iceTimer);
    clearInterval(this.screenTimer);
    clearInterval(this.watchTimer);
    clearInterval(this.tuneTimer);
    clearInterval(this.hearTimer);
    clearInterval(this.handsAgain);
    clearTimeout(this.handsSoon);
    for (const t of this.timers) clearInterval(t);
    removeEventListener("pagehide", this.onPageHide);
    for (const pubkey of [...this.peers.keys()]) this.drop(pubkey, true);
    for (const ws of this.sockets.values()) {
      try {
        ws.close();
      } catch {
      }
    }
    this.sockets.clear();
    this.setStatus("closed");
  }
};
async function prepareRoom(opts) {
  if (typeof RTCPeerConnection === "undefined") throw new Error("nswp-sdk: this browser has no WebRTC support");
  const session2 = new RoomSession(opts);
  await session2.askForIce();
  return session2;
}

// packages/sdk/src/index.ts
import { guestName as guestName2 } from "@nswp/core";

// packages/sdk/src/bring.ts
import { readBrought } from "@nswp/core";

// packages/sdk/src/door-card.ts
import { hasEventShape as hasEventShape2 } from "@nswp/core";
var DOOR_CARD = {
  /** The title's most characters: a door's sign. */
  title: 60,
  /** The summary's most characters. */
  summary: 280,
  /** The most the card's JSON may be with its announcement in; past it the announcement is left out. */
  bytes: 12 * 1024
};

// packages/sdk/src/index.ts
var RETURN_KEY = "nswp:return-airlock";
var SIGNER_KEY = "nswp:signer";
var MAIN_KEY = "nswp:main-place";
var LOOK_KEY = "nswp:look";
var AVATAR_KEY = "nswp:avatar";
var lookWatchers = /* @__PURE__ */ new Set();
function seenAs(look, avatar) {
  let was = null;
  let wasAvatar = null;
  try {
    was = session()?.getItem(LOOK_KEY) ?? null;
    wasAvatar = session()?.getItem(AVATAR_KEY) ?? null;
    if (look) session()?.setItem(LOOK_KEY, look);
    else session()?.removeItem(LOOK_KEY);
    if (look && avatar) session()?.setItem(AVATAR_KEY, avatar);
    else session()?.removeItem(AVATAR_KEY);
  } catch {
  }
  if (was === (look || null) && wasAvatar === (look && avatar ? avatar : null)) return;
  for (const fn of [...lookWatchers]) {
    try {
      fn();
    } catch (err) {
      console.error("nswp-sdk look watcher failed", err);
    }
  }
}
function waitForClientLook(held) {
  let decided = false;
  const late = held ? setTimeout(() => {
    if (decided) return;
    decided = true;
    seenAs(held.look, held.avatar);
  }, CLIENT_WORD_MS) : void 0;
  onClientHas((word, origin) => {
    if (word.said && namedHere(origin)) {
      decided = true;
      clearTimeout(late);
      return seenAs(word.look, word.avatar);
    }
    if (!decided && held) {
      decided = true;
      clearTimeout(late);
      seenAs(held.look, held.avatar);
    }
  });
}
var PASS_KEY = "nswp:pass";
var HOME_KEY = "nswp:at-home";
var defaultAirlock;
var defaultSigner;
var defaultMain;
var trustedClients = [];
var cached;
var signerRetry = "reload";
function namedHere(address) {
  if (!address) return false;
  let site;
  try {
    site = new URL(address).origin;
  } catch {
    return false;
  }
  const own2 = [defaultSigner, defaultAirlock].flatMap((a) => {
    try {
      return a ? [new URL(a).origin] : [];
    } catch {
      return [];
    }
  });
  return [...own2, ...trustedClients].includes(site);
}
function session() {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}
var arrival = {
  /**
   * Read the arrival context once, then remove it from the URL so it doesn't
   * linger in history or reach third-party scripts. Call this before loading
   * any third-party code. Later calls return the same result.
   */
  read() {
    if (cached) return cached;
    try {
      document.documentElement.dataset.nswpKit = KIT_VERSION;
    } catch {
    }
    void localMap();
    const raw = arrivalParam(location.hash);
    if (!raw) {
      cached = { context: null, warnings: [] };
      arriveAs(void 0);
      if (framed()) waitForClientLook(null);
      return cached;
    }
    history.replaceState(history.state, "", `${location.pathname}${location.search}${stripArrivalParam(location.hash)}`);
    const r = decodeArrival(raw);
    cached = r.ok ? { context: r.value, warnings: r.warnings } : { context: null, warnings: [...r.errors, ...r.warnings] };
    arriveAs(cached.context?.form);
    arriveWith(cached.context?.settings);
    resumeFullscreen();
    try {
      if (cached.context?.home) session()?.setItem(HOME_KEY, "1");
      else if (cached.context) session()?.removeItem(HOME_KEY);
    } catch {
    }
    if (cached.context?.airlock) {
      try {
        session()?.setItem(RETURN_KEY, cached.context.airlock);
      } catch {
      }
    }
    if (cached.context) {
      try {
        if (cached.context.main) session()?.setItem(MAIN_KEY, JSON.stringify(cached.context.main));
        else session()?.removeItem(MAIN_KEY);
        if (cached.context.signer) session()?.setItem(SIGNER_KEY, cached.context.signer);
        else session()?.removeItem(SIGNER_KEY);
      } catch {
      }
    }
    const viaAirlock = cached.context?.airlock ? { look: cached.context.look, avatar: cached.context.avatar } : null;
    if (framed()) waitForClientLook(viaAirlock);
    else if (viaAirlock) seenAs(viaAirlock.look, viaAirlock.avatar);
    if (cached.context) {
      try {
        const { pass, sessionKey, device } = cached.context;
        if (pass && sessionKey && verifyRoomPass2(pass, { origin: location.origin, ...device ? { device } : {} }).ok) session()?.setItem(PASS_KEY, JSON.stringify({ pass, sessionKey, ...device ? { device } : {} }));
        else session()?.removeItem(PASS_KEY);
      } catch {
      }
    }
    return cached;
  },
  /**
   * The look this visitor arrived wearing, in its inline form (spec §4.2), or
   * undefined if they came plain. Hand it to a room so others see them as
   * they chose to be seen. Kept for this tab's session only.
   */
  look() {
    try {
      return session()?.getItem(LOOK_KEY) ?? void 0;
    } catch {
      return void 0;
    }
  },
  /**
   * Be told when how this visitor is seen changes after the page came up (`look`, `avatar`): their client's first word,
   * under a client, said after the page had begun (protocol/05-looks.md, "Your look goes with you"). Returns how to
   * stop. Whoever draws them, or told a room how they look, says it again.
   */
  onLook(fn) {
    lookWatchers.add(fn);
    return () => void lookWatchers.delete(fn);
  },
  /**
   * Their look note (kind 37301), as the arrival named it (an `naddr`), where they came as themselves with one: it
   * may name a model of their own (protocol/05-looks.md). Undefined if they came plain or have none. Kept for this
   * tab's session only. It counts only if its author is the key their pass names: `ownLookNote` checks that.
   */
  avatar() {
    try {
      return session()?.getItem(AVATAR_KEY) ?? void 0;
    } catch {
      return void 0;
    }
  },
  /**
   * Who this visitor chose to be here, if they came by name
   * (protocol/10-identity.md): their public key, the name on their pass, and
   * the pass and session key to hand to a room. Checked against this site and
   * the clock each time; undefined for a guest, and once the pass has run out.
   * The world never sees their own key, only this throwaway one. Where a headset's own key made the pass,
   * `device` is the grant behind it (protocol/10-identity.md, "A device's own key"), to hand to a room with it,
   * and `pubkey` is still the identity's.
   */
  identity() {
    try {
      const kept = JSON.parse(session()?.getItem(PASS_KEY) ?? "null");
      if (!kept?.pass || typeof kept.sessionKey !== "string") return void 0;
      const out = kept.device ? devicesOut().known(kept.device.pubkey) : void 0;
      const checked = verifyRoomPass2(kept.pass, { origin: location.origin, ...kept.device ? { device: kept.device } : {}, ...out ? { devicesOut: out } : {} });
      if (!checked.ok) {
        session()?.removeItem(PASS_KEY);
        return void 0;
      }
      const { pubkey, name, picture, about } = checked.value;
      return { pubkey, name, ...picture ? { picture } : {}, ...about ? { about } : {}, pass: kept.pass, sessionKey: kept.sessionKey, ...kept.device && checked.value.device ? { device: kept.device } : {} };
    } catch {
      return void 0;
    }
  },
  /**
   * Keep a pass made for this site after arriving: the one the visitor's signer made when they signed in here
   * (protocol/10-identity.md, "A pass from the signer"), with the grant behind it where a headset's own key made it.
   * It is checked as an arrival's is, and kept the same way, for this tab. False if it doesn't check out.
   */
  keepIdentity(pass, sessionKey, device) {
    try {
      if (!/^[0-9a-f]{64}$/.test(sessionKey) || !verifyRoomPass2(pass, { origin: location.origin, ...device ? { device } : {} }).ok) return false;
      session()?.setItem(PASS_KEY, JSON.stringify({ pass, sessionKey, ...device ? { device } : {} }));
      return true;
    } catch {
      return false;
    }
  },
  /** The Airlock this visitor came from, for this tab's session only. */
  /**
   * Whether this world is where the visitor starts: their own client brought
   * them home (NSWP-07). Remembered for the tab, so a refresh at home is
   * still at home. From here the way home leads nowhere new.
   */
  atHome() {
    try {
      return session()?.getItem(HOME_KEY) === "1";
    } catch {
      return false;
    }
  },
  /**
   * Where the visitor's signer is. Their client's word first. A client that
   * brought them and named none keeps its own beside its Airlock
   * (protocol/10-identity.md, "Signing from a world"): undefined. And for
   * someone no client brought, who opened this world's address themselves,
   * the one this world offers (`configure({ defaultSigner })`), so that
   * signing in is the same however they came ("One sign-in").
   */
  signer() {
    try {
      const named = session()?.getItem(SIGNER_KEY);
      if (named && namedHere(named)) return named;
      const back = session()?.getItem(RETURN_KEY);
      if (!named && back && namedHere(back)) return void 0;
    } catch {
    }
    return defaultSigner;
  },
  /**
   * The visitor's client's main place, the first row of the Travel tab: as their client's arrival said it, kept for
   * this tab. A client that brought them and named none has none here. Someone no client brought is offered this
   * world's home client's (`configure({ defaultMain })`).
   */
  mainPlace() {
    try {
      const kept = session()?.getItem(MAIN_KEY);
      const back = session()?.getItem(RETURN_KEY) ?? void 0;
      if (kept && back && namedHere(back)) {
        const main = readMainPlace(JSON.parse(kept), back);
        if (main) return main;
      }
      if (back) return void 0;
    } catch {
    }
    return defaultMain;
  },
  returnAirlock() {
    try {
      return session()?.getItem(RETURN_KEY) ?? void 0;
    } catch {
      return void 0;
    }
  }
};
var carried = (opts, immersive) => ({
  ...opts.ask ? { ask: true } : {},
  immersive,
  ...opts.joined ? { joined: true, ...opts.mic ? { mic: true } : {} } : {},
  ...opts.blocked?.length ? { blocked: opts.blocked } : {},
  ...opts.moving === "intense" ? { moving: "intense" } : {},
  form: opts.form ?? currentForm(),
  // Their settings as they are now, so the next place needn't be set up again.
  settings: currentSettings()
});
var GO_UNANSWERED_S = 10;
var noteDoor = (how) => {
  const began = performance.now();
  let told = false;
  return (result) => {
    if (told) return;
    told = true;
    const word = result === "dealt" ? "stayed" : result === "refused" ? "failed" : result;
    noteWorld("door", { ...how ? { how } : {}, result: word, ms: performance.now() - began });
  };
};
var listenForStaying = (answer, stayed, session2, saysWhy, went) => {
  let over = false;
  let timer;
  const stop = () => {
    over = true;
    if (timer !== void 0) clearInterval(timer);
    removeEventListener("pagehide", gone);
  };
  const no = saysWhy ? "dealt" : "refused";
  const once = (why) => {
    if (over) return;
    stop();
    stayed(why);
  };
  const gone = () => {
    if (!over) went();
    stop();
  };
  addEventListener("pagehide", gone);
  if (answer === false) {
    once(no);
    return;
  }
  if (answer && typeof answer.then === "function") {
    answer.then(
      (opened) => opened === false && once(no),
      (error) => once(whyStayed(error))
    );
    return;
  }
  let inSession = session2;
  inSession?.addEventListener("end", () => inSession = null, { once: true });
  let seen = 0;
  const STEP = 250;
  timer = setInterval(() => {
    if (document.visibilityState === "visible" && (!inSession || inSession.visibilityState === "visible")) seen += STEP;
    if (seen >= GO_UNANSWERED_S * 1e3) once("unanswered");
  }, STEP);
};
var lastWayOut = null;
var leaveFor = (to, stayed, went = () => {
}) => {
  lastWayOut?.();
  if (typeof addEventListener !== "function" || typeof document === "undefined") return leavingOnPurpose(), location.assign(to);
  let over = false;
  let seen = 0;
  const STEP = 250;
  const navigation = globalThis.navigation;
  const stop = () => {
    over = true;
    if (lastWayOut === stop) lastWayOut = null;
    clearInterval(timer);
    removeEventListener("pagehide", gone);
    navigation?.removeEventListener?.("navigate", hear);
  };
  const still = () => {
    if (over) return;
    stop();
    stayed("unanswered");
  };
  const gone = () => {
    if (over) return;
    stop();
    went();
  };
  const hear = (e) => {
    const { destination, signal } = e;
    if (destination?.url !== new URL(to, location.href).href) return;
    navigation?.removeEventListener("navigate", hear);
    signal?.addEventListener("abort", () => setTimeout(still, STEP), { once: true });
  };
  const timer = setInterval(() => {
    if (document.visibilityState === "visible") seen += STEP;
    if (seen >= GO_UNANSWERED_S * 1e3) still();
  }, STEP);
  lastWayOut = stop;
  addEventListener("pagehide", gone);
  navigation?.addEventListener?.("navigate", hear);
  leavingOnPurpose();
  location.assign(to);
};
var leaveNoted = (how, way, opts) => {
  const note = noteDoor(how);
  leaveFor(way, (why) => (note(why), opts.stayed?.(why)), () => note("went"));
};
var portal = {
  /** Which Airlock `go()` would use right now, or null for the built-in screen. */
  airlockFor(opts = {}) {
    return opts.airlock ?? arrival.returnAirlock() ?? defaultAirlock ?? null;
  },
  async go(dest, opts = {}) {
    if (!dest.naddr && !dest.url) throw new Error("nswp-sdk: portal destination needs an naddr or a url");
    if (dest.url) {
      const chk = checkDestination(dest.url);
      if (!chk.ok) throw new Error(`nswp-sdk: refusing portal destination (${chk.error.code})`);
    }
    const immersive = opts.immersive ?? !!opts.xrSession;
    const lastWords = sendLastWords();
    const browser = window.nswp;
    const note = noteDoor(opts.ask ? "link" : void 0);
    const stay = (why) => {
      note(why);
      opts.stayed?.(why);
    };
    if (typeof browser?.navigate === "function") {
      const handed = carried(opts, immersive);
      await new Promise((done) => setTimeout(done, 0));
      let answer;
      try {
        answer = opts.card ? browser.navigate(dest, handed, opts.card) : browser.navigate(dest, handed);
      } catch (error) {
        answer = Promise.reject(error);
        answer.catch(() => {
        });
      }
      let saysWhy = false;
      try {
        saysWhy = browser.can?.("navigateReason") === true;
      } catch {
      }
      listenForStaying(answer, stay, opts.xrSession ?? null, saysWhy, () => note("went"));
      if (answer === void 0) opts.unanswered?.();
      return;
    }
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const airlock = portal.airlockFor(opts);
    if (airlock) {
      const to = await toLocal(buildAirlockUrl(airlock, dest, carried(opts, immersive)));
      if (lastWords) await lastWords;
      leaveFor(to, stay, () => note("went"));
      return;
    }
    showFallback(dest, stay);
  },
  /**
   * Take the visitor back to their own client's start place (spec §6.3): the
   * Airlock they came through, opened with no destination. Returns false, and
   * does nothing, when there is no Airlock to go back to.
   */
  async home(opts = {}) {
    const airlock = portal.airlockFor(opts);
    if (!airlock) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const way = await toLocal(buildWayUrl(airlock, carried(opts, immersive)));
    await sendLastWords();
    leaveNoted("home", way, opts);
    return true;
  },
  /**
   * To the visitor's client's main place (`arrival.mainPlace()`), the same way as `home`: a headset session ended
   * first, and what they carry (their settings, that they were in a headset) said to it. False where there is none.
   */
  async main(opts = {}) {
    const main = arrival.mainPlace();
    if (!main) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const way = await toLocal(buildWayUrl(main.url, carried(opts, immersive)));
    await sendLastWords();
    leaveNoted("main", way, opts);
    return true;
  },
  /**
   * This world's own door: the announcement its manifest lists for this page,
   * and its address. It is what sends a visitor back here through their own
   * client, which checks it like any other door. With no manifest, or none
   * that names this page, the door is the address alone.
   */
  async here() {
    const url = await fromLocal(new URL(location.pathname, location.origin).href);
    try {
      const res = await fetch(WELL_KNOWN_PATH, { signal: AbortSignal.timeout(2500), credentials: "omit" });
      const parsed = res.ok ? parseManifest(await res.json()) : null;
      if (parsed?.ok) return doorFor(parsed.value, url);
    } catch {
    }
    return { url };
  },
  /**
   * The visitor asked to say who they are: to sign in, switch to another
   * profile, or go on as a guest. A world never asks that itself
   * (protocol/09-what-a-world-owes.md), so this leaves for their own client
   * with a door back here and the request (`who=1`). Their client asks them
   * in its own way and brings them back, by name if they chose that
   * (protocol/10-identity.md, "Signing in from inside a world"). Returns
   * false, and does nothing, when they came through no client.
   */
  async signIn(opts = {}) {
    return portal.ask("identity", opts);
  },
  /**
   * The visitor asked to change how they look. A look is theirs, kept by
   * their own client, and a world never edits one or sends one back: a look
   * a world could write would be a mark it could follow them by
   * (protocol/05-looks.md). So, like signing in, this leaves for their own
   * client with a door back here (`who=look`). Returns false, and does
   * nothing, when they came through no client.
   */
  async changeLook(opts = {}) {
    return portal.ask("look", opts);
  },
  /**
   * To the visitor's own client for something that is theirs, and back here: only a client on a site this page names
   * (`namedHere`), since who they are and how they look are offered only where the page names it
   * (protocol/03-arrival.md, "What a page believes of an arrival"). False, and nothing done, for any other. Any Airlock
   * may still be their way home.
   */
  async ask(what, opts = {}) {
    const airlock = portal.airlockFor(opts);
    if (!airlock || !opts.airlock && !namedHere(airlock)) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    const item = cached?.context?.item;
    const here = { ...await portal.here(), ...item ? { item } : {} };
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const to = await toLocal(buildAirlockUrl(airlock, here, { ...carried(opts, immersive), who: what === "identity" ? true : what }));
    await sendLastWords();
    leaveFor(to, (why) => opts.stayed?.(why));
    return true;
  },
  /**
   * Take the visitor to their doors: their client's own place for them. For
   * most visitors that is where home is too. It is a different place for one
   * whose home is a world of their own, and a world that can be a home
   * offers this wherever it offers the way home (protocol/07-homes.md).
   */
  async doors(opts = {}) {
    const airlock = portal.airlockFor(opts);
    if (!airlock) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const doors = await toLocal(buildWayUrl(airlock, { ...carried(opts, immersive), doors: true }));
    await sendLastWords();
    leaveFor(doors, (why) => opts.stayed?.(why));
    return true;
  }
};
function showFallback(dest, stayed) {
  const chk = dest.url ? checkDestination(dest.url) : null;
  const host = document.createElement("div");
  host.setAttribute("role", "dialog");
  host.setAttribute("aria-modal", "true");
  host.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(0,0,0,.72);font:16px/1.4 system-ui,sans-serif;color:#fff";
  const card = document.createElement("div");
  card.style.cssText = "background:#16181d;border:1px solid #333;border-radius:12px;padding:24px;max-width:min(92vw,480px)";
  const h = document.createElement("p");
  h.textContent = "This portal leads to:";
  h.style.margin = "0 0 8px";
  const where = document.createElement("p");
  where.style.cssText = "margin:0 0 16px;font-size:1.6em;word-break:break-all";
  if (chk?.ok) {
    const pre = document.createElement("span");
    pre.textContent = chk.value.hostPrefix;
    pre.style.opacity = "0.6";
    const dom = document.createElement("strong");
    dom.textContent = chk.value.registrableDomain ?? chk.value.hostname;
    where.append(pre, dom);
  } else where.textContent = "A world this page can't look up without an Airlock.";
  const row = document.createElement("div");
  row.style.cssText = "display:flex;gap:12px;justify-content:flex-end";
  const cancel = document.createElement("button");
  cancel.textContent = "Stay here";
  const go = document.createElement("button");
  go.textContent = "Continue";
  for (const b of [cancel, go]) b.style.cssText = "font:inherit;padding:10px 18px;border-radius:8px;border:1px solid #555;background:#23262d;color:#fff;cursor:pointer";
  go.style.background = "#2f6df6";
  go.disabled = !chk?.ok;
  let cancelled = false;
  cancel.onclick = () => {
    cancelled = true;
    cancel.onclick = null;
    host.remove();
    stayed?.("dealt");
  };
  go.onclick = () => {
    if (!chk?.ok || go.disabled || cancelled) return;
    go.disabled = true;
    void toLocal(buildArrivalUrl(chk.value.url, { ...dest.entryPoint ? { entry: dest.entryPoint } : {}, ...dest.item ? { item: dest.item } : {} })).then((to) => {
      if (cancelled) return;
      leaveFor(to, () => go.disabled = false);
    }).catch(() => {
      go.disabled = false;
    });
  };
  row.append(cancel, go);
  card.append(h, where, row);
  host.append(card);
  document.body.append(host);
  go.focus();
}

// packages/sdk/src/refused.ts
var FROM_YOUR_PHONE = "Do this from your phone.";
var ONE_MOMENT = "One moment, then try again.";
var PAYMENT_FIRST = "Finish the payment that's open first.";
var onDevice = false;
var askedToWait = false;
var paymentOpen = false;
var wordsFromSigner = "";
function tellRefused(o) {
  onDevice = o.device;
  if (o.words !== void 0) wordsFromSigner = o.words;
  if (!onDevice) wordsFromSigner = "";
}
function tellSlow(slow) {
  askedToWait = slow;
}
function tellPaymentFirst(open) {
  paymentOpen = open;
}
var refusedForNow = () => askedToWait;
function refusedWords(otherwise) {
  if (paymentOpen) return PAYMENT_FIRST;
  if (askedToWait) return ONE_MOMENT;
  return onDevice ? wordsFromSigner || FROM_YOUR_PHONE : otherwise;
}

// packages/sdk/src/item-keep.ts
import { ITEM_KIND, parseItem, verifyEvent as verifyEvent2 } from "@nswp/core";
var ITEM_KEEP_LIMITS = { notes: 600, stills: 400, files: 32e6 };
function noteFor(coordinate, note) {
  if (!note || typeof note !== "object" || !verifyEvent2(note)) return false;
  const e = note;
  const [, maker, ...rest] = coordinate.split(":");
  if (e.kind !== ITEM_KIND || e.pubkey !== maker) return false;
  return parseItem(e)?.id === coordinate && e.tags.some((t) => t[0] === "d" && t[1] === rest.join(":"));
}
var keepInMemory = () => {
  const stores = { notes: /* @__PURE__ */ new Map(), stills: /* @__PURE__ */ new Map(), files: /* @__PURE__ */ new Map() };
  return {
    get: async (store, key) => stores[store].get(key) ?? null,
    put: async (store, entry) => void stores[store].set(entry.key, entry),
    remove: async (store, keys) => keys.forEach((k) => stores[store].delete(k)),
    list: async (store) => [...stores[store].values()].map(({ key, used, size }) => ({ key, used, size })),
    count: async (store) => stores[store].size,
    clear: async () => Object.values(stores).forEach((m) => m.clear())
  };
};
var ITEM_KEEP_DB = "nswp-items";
var ITEM_KEEP_FLAGS = { stills: "nswp-items:stills", files: "nswp-items:files" };
var ITEM_KEEP_USE = "use";
var ITEM_KEEP_FILE_TOUCH_MS = 10 * 6e4;
var ITEM_KEEP_STORES = ["notes", "stills", "files"];
var keepAsked = (req) => new Promise((ok, no) => (req.onsuccess = () => ok(req.result), req.onerror = () => no(req.error)));
async function keepInIndexedDb(factory) {
  if (!factory) return null;
  let db;
  try {
    db = await new Promise((ok, no) => {
      const req = factory.open(ITEM_KEEP_DB, 2);
      req.onupgradeneeded = () => {
        for (const name of ITEM_KEEP_STORES) {
          const store = req.result.objectStoreNames.contains(name) ? req.transaction.objectStore(name) : req.result.createObjectStore(name, { keyPath: "key" });
          if (!store.indexNames.contains(ITEM_KEEP_USE)) store.createIndex(ITEM_KEEP_USE, ["used", "size"]);
        }
      };
      req.onsuccess = () => ok(req.result);
      req.onerror = () => no(req.error);
      req.onblocked = () => no(new Error("blocked"));
    });
  } catch {
    return null;
  }
  const tx = (store, mode) => db.transaction(store, mode);
  return {
    get: async (store, key) => await keepAsked(tx(store, "readonly").objectStore(store).get(key)) ?? null,
    put: async (store, entry) => void await keepAsked(tx(store, "readwrite").objectStore(store).put(entry)),
    remove: async (store, keys) => {
      const t = tx(store, "readwrite");
      await Promise.all(keys.map((k) => keepAsked(t.objectStore(store).delete(k))));
    },
    // By the index's keys alone: no picture or file is read to be listed.
    list: (store) => new Promise((ok, no) => {
      const all = [];
      const req = tx(store, "readonly").objectStore(store).index(ITEM_KEEP_USE).openKeyCursor();
      req.onerror = () => no(req.error);
      req.onsuccess = () => {
        const at = req.result;
        if (!at) return ok(all);
        const [used, size] = at.key;
        all.push({ key: at.primaryKey, used, size });
        at.continue();
      };
    }),
    count: async (store) => await keepAsked(tx(store, "readonly").objectStore(store).count()),
    clear: async () => {
      const t = tx(ITEM_KEEP_STORES, "readwrite");
      await Promise.all(ITEM_KEEP_STORES.map((s) => keepAsked(t.objectStore(s).clear())));
    }
  };
}
function createItemKeep(o = {}) {
  const allowed = o.allowed ?? (() => true);
  const now = o.now ?? (() => Date.now());
  const ready = o.memory ? Promise.resolve(keepInMemory()) : keepInIndexedDb(globalThis.indexedDB).catch(() => null);
  const use = async (fn, otherwise) => {
    if (!allowed()) return otherwise;
    const b = await ready;
    if (!b) return otherwise;
    try {
      return await fn(b);
    } catch {
      return otherwise;
    }
  };
  const trim = async (b, store) => {
    if (store !== "files" && await b.count(store) <= ITEM_KEEP_LIMITS[store]) return;
    const all = (await b.list(store)).sort((x, y) => x.used - y.used);
    const most = ITEM_KEEP_LIMITS[store];
    const gone = [];
    if (store === "files") {
      let total = all.reduce((n, e) => n + e.size, 0);
      for (const e of all) {
        if (total <= most) break;
        gone.push(e.key);
        total -= e.size;
      }
    } else for (const e of all.slice(0, Math.max(0, all.length - most))) gone.push(e.key);
    if (gone.length) await b.remove(store, gone);
  };
  const read = (store, key) => use(async (b) => {
    const e = await b.get(store, key);
    if (!e) return null;
    if (store !== "files" || now() - e.used > ITEM_KEEP_FILE_TOUCH_MS) void b.put(store, { ...e, used: now() }).catch(() => {
    });
    return e.value;
  }, null);
  const write = (store, key, value, size) => use(async (b) => {
    await b.put(store, { key, value, used: now(), size });
    await trim(b, store);
    return true;
  }, false);
  const flags = { stills: o.memory ? false : null, files: o.memory ? false : null };
  const keptFlag = (store, to) => {
    if (to !== void 0) flags[store] = to;
    if (o.memory) return flags[store] === true;
    const key = ITEM_KEEP_FLAGS[store];
    try {
      if (to === true) globalThis.localStorage?.setItem(key, "1");
      else if (to === false) globalThis.localStorage?.removeItem(key);
      else flags[store] ??= globalThis.localStorage ? globalThis.localStorage.getItem(key) === "1" : true;
    } catch {
      flags[store] ??= true;
    }
    return flags[store] !== false;
  };
  const stillKey = (model, tints) => `${model}|${Object.entries(tints ?? {}).sort(([a], [b]) => a < b ? -1 : 1).map(([slot, color]) => `${slot}=${color}`).join(",")}`;
  return {
    async note(coordinate) {
      const kept = await read("notes", coordinate);
      return noteFor(coordinate, kept) ? kept : null;
    },
    async keepNote(coordinate, note) {
      if (note === null) return void await use((b) => b.remove("notes", [coordinate]), void 0);
      if (!noteFor(coordinate, note)) return;
      await write("notes", coordinate, note, 1);
    },
    async still(model, tints) {
      const kept = await read("stills", stillKey(model, tints));
      return typeof Blob !== "undefined" && kept instanceof Blob ? kept : null;
    },
    async keepStill(model, tints, picture) {
      if (await write("stills", stillKey(model, tints), picture, 1)) keptFlag("stills", true);
    },
    mayHaveStills: () => allowed() && keptFlag("stills"),
    async file(sha2562) {
      const kept = await read("files", sha2562);
      return kept instanceof Uint8Array ? kept : kept instanceof ArrayBuffer ? new Uint8Array(kept) : null;
    },
    async keepFile(sha2562, bytes) {
      if (bytes.length > ITEM_KEEP_LIMITS.files) return;
      if (await write("files", sha2562, bytes, bytes.length)) keptFlag("files", true);
    },
    mayHaveFiles: () => allowed() && keptFlag("files"),
    async clear() {
      keptFlag("stills", false);
      keptFlag("files", false);
      const b = await ready;
      await b?.clear().catch(() => {
      });
    }
  };
}

// packages/sdk/src/item-store.ts
import { checkItemPicture, DEFAULT_RELAYS as DEFAULT_RELAYS3, ITEM_KIND as ITEM_KIND2, ITEM_THUMB_MOST, isTryingHost as isTryingHost2, isTryingItem as isTryingItem2, itemCoordinate as itemCoordinate2, MODEL_BUDGET, parseItem as parseItem2, queryRelays as queryRelays3, readGlb, SCRIPT_LIMITS, tryingItem, verifyEvent as verifyEvent3 } from "@nswp/core";
var ITEM_BUDGET = {
  ...MODEL_BUDGET,
  /** The most one of an item's sounds may weigh, in bytes. */
  sound: 15e4,
  /** The most an item's own small picture (`thumb`) may weigh, in bytes: shown only until its model is drawn. */
  thumb: ITEM_THUMB_MOST
};
var ITEMS_KEY = "nswp:items";
var watchers2 = /* @__PURE__ */ new Set();
var shown = null;
var keep2 = (on) => {
  try {
    if (on) globalThis.localStorage?.removeItem(ITEMS_KEY);
    else globalThis.localStorage?.setItem(ITEMS_KEY, "off");
  } catch {
  }
};
function showsItems() {
  if (shown !== null) return shown;
  const came = arrivedSettings().items;
  let kept = null;
  try {
    kept = globalThis.localStorage?.getItem(ITEMS_KEY) ?? null;
  } catch {
  }
  shown = came ?? kept !== "off";
  if (came !== void 0) keep2(shown);
  reportSettings("items", () => ({ items: showsItems() }), (now) => void (now.items !== void 0 && now.items !== shown && setShowsItems(now.items)));
  return shown;
}
function setShowsItems(on) {
  showsItems();
  shown = on;
  keep2(on);
  for (const fn of watchers2) fn();
}
function onItemsChange(fn) {
  watchers2.add(fn);
  return () => void watchers2.delete(fn);
}
var pageKeep = null;
function pageItemKeep() {
  if (!pageKeep) {
    pageKeep = createItemKeep({ allowed: () => showsItems() });
    onItemsChange(() => void (!showsItems() && pageKeep?.clear()));
    if (!showsItems()) void pageKeep.clear();
  }
  return pageKeep;
}
var ITEM_ASK_AGAIN = { ms: 5e3, times: 2, hold: NO_ANSWER_HOLD };
var AGAIN_MS = 4e3;
var ITEM_ASK_TOGETHER = 8;
var ITEM_ASK_WAIT_MS = 16;
var KEPT_FILE_GRACE_MS = 1500;
async function keptFileHash(bytes) {
  try {
    const subtle = globalThis.crypto?.subtle;
    if (subtle) return bytesToHex(new Uint8Array(await subtle.digest("SHA-256", bytes)));
  } catch {
  }
  return bytesToHex(sha256(bytes));
}
function createItemStore(opts = {}) {
  const query = opts.query ?? queryRelays3;
  const now = opts.now ?? (() => Date.now());
  const viewer = opts.viewer ?? (() => arrival.identity()?.pubkey ?? null);
  const hosts = { ...opts.relays ? { relays: opts.relays } : {}, query, now };
  const refused = /* @__PURE__ */ new Set();
  const faults = /* @__PURE__ */ new Map();
  const askedBy = /* @__PURE__ */ new Map();
  const askedFor = (sha, coordinate) => {
    if (!coordinate) return;
    let by = askedBy.get(sha);
    if (!by) askedBy.set(sha, by = /* @__PURE__ */ new Set());
    by.add(coordinate);
  };
  const described = /* @__PURE__ */ new Map();
  const settled = /* @__PURE__ */ new Map();
  const usual = opts.relays ?? DEFAULT_RELAYS3;
  const isFor = (a, e) => e.kind === ITEM_KIND2 && e.pubkey === a.maker && e.tags.some((t) => t[0] === "d" && t[1] === a.d);
  let asks = [];
  const askTogether = () => {
    const all = asks;
    asks = [];
    for (let i = 0; i < all.length; i += ITEM_ASK_TOGETHER) {
      const group = all.slice(i, i + ITEM_ASK_TOGETHER);
      const filters = group.map((a) => ({ kinds: [ITEM_KIND2], authors: [a.maker], "#d": [a.d], limit: 4 }));
      askWell(filters.length === 1 ? filters[0] : filters, {
        own: [],
        usual,
        query,
        timeoutMs: 4e3,
        now,
        onEvent: (e) => {
          for (const a of group) if (isFor(a, e)) a.heard(e);
        }
      }).then(
        (got) => {
          for (const a of group) a.ok({ events: got.events.filter((e) => isFor(a, e)), relays: got.relays });
        },
        (err) => {
          for (const a of group) a.no(err);
        }
      );
    }
  };
  const askItem = (maker, d, heard) => new Promise((ok, no) => {
    asks.push({ maker, d, heard, ok, no });
    if (asks.length === 1) setTimeout(askTogether, ITEM_ASK_WAIT_MS);
  });
  const keep3 = opts.keep === void 0 ? pageItemKeep() : opts.keep;
  const host = opts.host ?? (() => typeof location === "undefined" ? "" : location.hostname);
  const tried = /* @__PURE__ */ new Map();
  if (opts.trying?.length && isTryingHost2(host())) {
    for (const input of opts.trying) {
      const item = tryingItem(input);
      if (item && !tried.has(item.id)) tried.set(item.id, item);
    }
  }
  const ownFiles = /* @__PURE__ */ new Map();
  for (const item of tried.values()) {
    const named = [item.model, item.thumb, item.script, ...Object.values(item.sounds), ...item.sends.map((x) => x.model)];
    for (const f of named) {
      try {
        const u = f && new URL(f.url);
        if (f && u && u.hostname === host()) ownFiles.set(`${f.sha256} ${f.url}`, `${u.pathname}${u.search}`);
      } catch {
      }
    }
  }
  const newest = /* @__PURE__ */ new Map();
  const changes = /* @__PURE__ */ new Set();
  const changed = (coordinate) => {
    for (const fn of [...changes]) {
      try {
        fn(coordinate);
      } catch {
      }
    }
  };
  const take = (coordinate, note, fromKeep = false) => {
    if (!noteFor(coordinate, note)) return false;
    const had = newest.get(coordinate);
    if (had && (note.created_at < had.created_at || note.created_at === had.created_at && note.id >= had.id)) return false;
    const item = parseItem2(note);
    if (!item || item.id !== coordinate) return false;
    newest.set(coordinate, note);
    settled.set(coordinate, item);
    if (!fromKeep) void keep3?.keepNote(coordinate, note);
    return true;
  };
  const files = /* @__PURE__ */ new Map();
  const models = /* @__PURE__ */ new Map();
  const forgetSoon = (kept, key, asked) => {
    setTimeout(() => {
      if (kept.get(key) === asked) kept.delete(key);
    }, AGAIN_MS);
  };
  const keptFile = async (sha, most) => {
    if (!keep3 || !showsItems() || !keep3.mayHaveFiles()) return null;
    let late;
    const bytes = await Promise.race([keep3.file(sha).catch(() => null), new Promise((ok) => late = setTimeout(() => ok(null), KEPT_FILE_GRACE_MS))]);
    clearTimeout(late);
    return bytes && bytes.length <= most && await keptFileHash(bytes) === sha ? bytes : null;
  };
  const file = (named, most, coordinate) => {
    askedFor(named.sha256, coordinate);
    let got = files.get(named.sha256);
    if (!got) {
      const fetchBytes = opts.fetchBytes ? { fetchBytes: opts.fetchBytes } : {};
      const ownAt = ownFiles.get(`${named.sha256} ${named.url}`);
      const asking = (ownAt ? fetchAtByHash(named.sha256, ownAt, { most, ...fetchBytes }) : fetchByHashSaying(named.sha256, named.url, { most, viewer: viewer(), hosts, ...fetchBytes })).then(({ bytes, wrong, fault }) => {
        if (bytes) {
          refused.delete(named.sha256);
          faults.delete(named.sha256);
        } else {
          if (fault) faults.set(named.sha256, fault);
          if (fault?.cause === "elsewhere") refused.add(named.sha256);
          else if (!wrong) forgetSoon(files, named.sha256, asking);
        }
        return bytes;
      }).catch(() => (forgetSoon(files, named.sha256, asking), null));
      got = asking;
      files.set(named.sha256, got);
    }
    return got;
  };
  onFileHostsChange(() => {
    const tell = /* @__PURE__ */ new Set();
    for (const sha of refused) {
      files.delete(sha);
      models.delete(sha);
      faults.delete(sha);
      for (const c of askedBy.get(sha) ?? []) tell.add(c);
    }
    refused.clear();
    for (const c of tell) changed(c);
  });
  const again = /* @__PURE__ */ new Map();
  const notFound = createNoAnswer(now, ITEM_ASK_AGAIN.hold);
  const askAgain = (coordinate) => {
    const n = (again.get(coordinate) ?? 0) + 1;
    if (n > ITEM_ASK_AGAIN.times) return;
    again.set(coordinate, n);
    setTimeout(() => {
      if (settled.get(coordinate) || !showsItems()) return;
      if (notFound.has(coordinate) && !notFound.asking(coordinate)) {
        described.delete(coordinate);
        notFound.ask(coordinate);
      }
      void self.describe(coordinate).then((found) => found && changed(coordinate));
    }, ITEM_ASK_AGAIN.ms * n);
  };
  let self;
  return self = {
    describe(coordinateIn) {
      const coordinate = itemCoordinate2(coordinateIn);
      if (!coordinate) return Promise.resolve(null);
      if (isTryingItem2(coordinate)) return Promise.resolve(tried.get(coordinate) ?? null);
      if (notFound.due(coordinate)) {
        described.delete(coordinate);
        notFound.ask(coordinate);
      }
      let found = described.get(coordinate);
      if (!found) {
        const [, maker, ...rest] = coordinate.split(":");
        found = (async () => {
          let answered = false;
          let first = () => {
          };
          const firstCame = new Promise((ok) => first = ok);
          const heard = (e, fromKeep = false) => {
            if (!take(coordinate, e, fromKeep)) return;
            if (answered) changed(coordinate);
            answered = true;
            first(settled.get(coordinate) ?? null);
          };
          const kept = keep3 && showsItems() ? keep3.note(coordinate).then((note) => !!note && (heard(note, true), true), () => false) : Promise.resolve(false);
          const asking = Promise.all([
            // The first valid note is taken the moment it comes; the rest are heard out for a newer one.
            askItem(maker, rest.join(":"), (e) => heard(e)),
            // A kept note its maker has since deleted (kind 5 naming it) is dropped: asked only where one was kept.
            kept.then((was) => was ? askWell({ kinds: [5], authors: [maker], "#a": [coordinate], limit: 4 }, { own: [], usual, query, timeoutMs: 4e3, now }).catch(() => null) : null)
          ]).then(([got, deletions]) => {
            for (const e of got.events) heard(e);
            const note = newest.get(coordinate);
            const gone = note && (deletions?.events ?? []).some((d) => d.kind === 5 && d.pubkey === maker && verifyEvent3(d) && d.created_at >= note.created_at && d.tags.some((t) => t[0] === "a" && t[1] === coordinate));
            if (gone) {
              newest.delete(coordinate);
              settled.set(coordinate, null);
              void keep3?.keepNote(coordinate, null);
              changed(coordinate);
            }
            return settled.get(coordinate) ?? null;
          }).catch(() => settled.get(coordinate) ?? null);
          const item = await Promise.race([firstCame, asking]);
          answered = true;
          return item;
        })().then((item) => {
          if (!settled.has(coordinate)) settled.set(coordinate, item);
          if (!item) {
            notFound.noAnswer(coordinate);
            askAgain(coordinate);
          } else {
            again.delete(coordinate);
            notFound.forget(coordinate);
          }
          return item;
        });
        described.set(coordinate, found);
      }
      return found;
    },
    known: (coordinateIn) => {
      const coordinate = itemCoordinate2(coordinateIn);
      return isTryingItem2(coordinate) ? tried.get(coordinate) ?? null : settled.get(coordinate) ?? null;
    },
    note: (coordinateIn) => {
      const coordinate = itemCoordinate2(coordinateIn);
      return isTryingItem2(coordinate) ? null : newest.get(coordinate) ?? null;
    },
    trying: () => [...tried.values()],
    lookAgain(coordinates) {
      for (const c of coordinates) {
        const coordinate = itemCoordinate2(c);
        if (!coordinate || !notFound.has(coordinate) || notFound.asking(coordinate)) continue;
        if (!settled.get(coordinate)) described.delete(coordinate);
        notFound.forget(coordinate);
        again.delete(coordinate);
        void self.describe(coordinate).then((found) => found && changed(coordinate));
      }
    },
    onChange(fn) {
      changes.add(fn);
      return () => void changes.delete(fn);
    },
    modelBytes(named) {
      if (!showsItems()) return Promise.resolve(null);
      askedFor(named.model.sha256, named.id);
      let got = models.get(named.model.sha256);
      if (!got) {
        const sha = named.model.sha256;
        const coordinate = named.id;
        const asking = keptFile(sha, ITEM_BUDGET.bytes).then(async (kept) => {
          const bytes = kept ?? await file(named.model, ITEM_BUDGET.bytes, coordinate);
          const read = bytes ? readGlb(bytes) : null;
          if (!bytes && !refused.has(sha)) forgetSoon(models, sha, asking);
          if (!bytes || !read?.ok) return null;
          if (!kept) void keep3?.keepFile(sha, bytes).catch(() => {
          });
          return { bytes, count: read.count };
        });
        got = asking;
        models.set(named.model.sha256, got);
      }
      return got;
    },
    async sound(item, name) {
      const named = item.sounds[name];
      return named && showsItems() ? file(named, ITEM_BUDGET.sound, item.id) : null;
    },
    async thumb(item) {
      if (!item.thumb || !showsItems()) return null;
      const bytes = await file(item.thumb, ITEM_BUDGET.thumb, item.id);
      return bytes && checkItemPicture(bytes, item.thumb.sha256).ok ? bytes : null;
    },
    elsewhere: (item) => [item.model, item.script].some((f) => !!f && refused.has(f.sha256)),
    fault: (item) => [item.model, item.script].map((f) => f ? faults.get(f.sha256) : void 0).find((f) => !!f) ?? null,
    async script(item) {
      if (!item.script || !showsItems()) return null;
      const bytes = await file(item.script, SCRIPT_LIMITS.bytes, item.id);
      try {
        return bytes ? new TextDecoder("utf-8", { fatal: true }).decode(bytes) : null;
      } catch {
        return null;
      }
    }
  };
}

// packages/sdk/src/hold.ts
import { canBeWorn, cleanItemsRule, itemAllowed, ITEM_REFUSED_WORDS } from "@nswp/core";
var SCRIPT_KEPT = "nswp:item-scripts";
function scriptAllowed(sha2562) {
  try {
    return JSON.parse(globalThis.localStorage?.getItem(SCRIPT_KEPT) ?? "[]").includes(sha2562);
  } catch {
    return false;
  }
}
function allowScript(sha2562) {
  try {
    const kept = JSON.parse(globalThis.localStorage?.getItem(SCRIPT_KEPT) ?? "[]").filter((x) => typeof x === "string" && x !== sha2562);
    globalThis.localStorage?.setItem(SCRIPT_KEPT, JSON.stringify([...kept, sha2562].slice(-64)));
  } catch {
  }
}
function mayHold(described, o) {
  if (cleanItemsRule(o.rule) === "none") return { ok: false, said: "Nothing carried is drawn or works in this place." };
  if (!showsItems()) return { ok: false, said: "You have items turned off. Turn them on to hold one." };
  if (!described) return { ok: false, said: "That item's description couldn't be found." };
  if (!itemAllowed({ items: o.rule, ...o.lists }, described)) return { ok: false, said: `${described.title}: ${ITEM_REFUSED_WORDS}.` };
  if (!(described.behaviors.includes("holdable") || described.fits.includes("hand-right") || described.fits.includes("hand-left"))) return { ok: false, said: `${described.title} isn't something to hold.` };
  if (o.guest && o.guestItems === false) return { ok: false, said: "Guests can't use items in this world. Secure your account to use them here." };
  if (o.guest && !described.guests) return { ok: false, said: `${described.title} isn't for guests. Secure your account to use it.` };
  if (described.use === "granted") return { ok: false, said: `${described.title} has to be granted by its maker, which can't be checked here yet.` };
  if (described.script && o.scripts && !scriptAllowed(described.script.sha256)) {
    if (o.asked.sha !== described.script.sha256) {
      o.asked.sha = described.script.sha256;
      return { ok: false, said: `${described.title} does things of its own, with code written by its maker (${described.maker.slice(0, 8)}\u2026). It runs shut away on your device: it can't reach the network, your account or anything of this world. Press Hold again to let it.` };
    }
    allowScript(described.script.sha256);
  }
  return { ok: true };
}
function mayWear(described, o) {
  if (cleanItemsRule(o.rule) === "none") return { ok: false, said: "Nothing carried is drawn or worn in this place." };
  if (!showsItems()) return { ok: false, said: "You have items turned off. Turn them on to wear one." };
  if (!described) return { ok: false, said: "That item's description couldn't be found." };
  if (!itemAllowed({ items: o.rule, ...o.lists }, described)) return { ok: false, said: `${described.title}: ${ITEM_REFUSED_WORDS}.` };
  if (!canBeWorn(described)) return { ok: false, said: `${described.title} isn't something to wear.` };
  if (o.guest && o.guestItems === false) return { ok: false, said: "Guests can't use items in this world. Secure your account to use them here." };
  if (o.guest && !described.guests) return { ok: false, said: `${described.title} isn't for guests. Secure your account to use it.` };
  if (described.use === "granted") return { ok: false, said: `${described.title} has to be granted by its maker, which can't be checked here yet.` };
  return { ok: true };
}

// packages/sdk/src/bag.ts
import { BAG_KIND, BAG_LIMITS, bagIn, bagTints, changeBag, tintBag, DEFAULT_RELAYS as DEFAULT_RELAYS4, itemCoordinate as itemCoordinate3, newestBag, publishEvent, queryRelays as queryRelays4, RELAY_PICK, SITE_MARKS, verifyEvent as verifyEvent4 } from "@nswp/core";
var FRESH_MS = 6e4;
var ADD_REFUSED = {
  item: "This can't be added.",
  unread: "Your bag couldn't be read. Try again.",
  full: "Your bag is full.",
  slow: "Try again later."
};
function createBag(opts) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays4;
  const publish = opts.publish ?? publishEvent;
  const usual = () => opts.relays ?? DEFAULT_RELAYS4;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers4 = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers4) fn();
  };
  const keyFor = (who) => `nswp:bag:${who}`;
  const readKept = (who) => {
    try {
      const kept = JSON.parse(store?.getItem(keyFor(who)) ?? "null");
      return verifyEvent4(kept) && kept.kind === BAG_KIND && kept.pubkey === who ? kept : null;
    } catch {
      return null;
    }
  };
  const keep3 = (bag) => {
    try {
      store?.setItem(keyFor(bag.pubkey), JSON.stringify(bag));
    } catch {
    }
  };
  const unsentKey = (who) => `nswp:bag:${who}:unsent`;
  const unsent = (who) => {
    try {
      return store?.getItem(unsentKey(who)) ?? null;
    } catch {
      return null;
    }
  };
  const markSent = (bag, took) => {
    try {
      if (took >= RELAY_PICK.took) store?.removeItem(unsentKey(bag.pubkey));
      else store?.setItem(unsentKey(bag.pubkey), bag.id);
    } catch {
    }
  };
  let known = null;
  let looking = null;
  let progress = null;
  const look = async (who) => {
    const kept = readKept(who);
    const onNewer = (later) => {
      const newer = newestBag(later.events.filter((e) => verifyEvent4(e)), who);
      if (!newer || !known || known.who !== who || known.bag && newer.created_at <= known.bag.created_at) return;
      keep3(newer);
      known = { ...known, bag: newer, answered: true };
      changed();
    };
    const onWave = (_wave, asked, of) => {
      if (opts.me() !== who) return;
      progress = { asked, of };
      changed();
    };
    const got = await askOwn({ kinds: [BAG_KIND], authors: [who], limit: 4 }, who, { usual: usual(), mine: { kept }, query, publish, timeoutMs: 4e3, now, onNewer, onWave }).catch(() => null).finally(() => progress = null);
    const answered = !!got && got.state !== "unreached";
    const own2 = got?.own ?? [];
    const found = newestBag((got?.events ?? []).filter((e) => verifyEvent4(e)), who);
    const bag = found && kept ? kept.created_at > found.created_at ? kept : found : found ?? kept;
    if (kept && bag === kept && (unsent(who) === kept.id || answered && (!found || found.id !== kept.id)))
      void sendWell(kept, { own: own2, usual: usual(), publish, query, now }).then((sent) => markSent(kept, sent.took)).catch(() => null);
    if (bag && bag !== kept) keep3(bag);
    if (opts.me() !== who) return;
    known = { who, bag, answered, own: own2, at: now(), none: !bag && got?.state === "none" };
    changed();
  };
  const inBag = (at) => at.bag || at.answered ? bagIn(at.bag) : null;
  const load = async (fresh = false) => {
    const who = opts.me();
    if (!who) {
      if (known) {
        known = null;
        changed();
      }
      return null;
    }
    if (known && known.who !== who) known = null;
    if (!fresh && known && now() - known.at < FRESH_MS) return inBag(known);
    looking ??= look(who).finally(() => {
      looking = null;
    });
    await looking;
    return known && known.who === who ? inBag(known) : null;
  };
  const change = async (itemIn2, adding, title) => {
    const who = opts.me();
    const it = title || "It";
    const item = itemCoordinate3(itemIn2);
    if (!who) return { ok: false, why: "signed-out", said: "No bag is kept on this visit: nothing here holds a key of yours." };
    if (!opts.hand && adding && opts.addOne && (opts.mayAdd?.() ?? true) && item) return addOffered(who, item, it);
    if (!opts.hand) return { ok: false, why: "read-only", said: "Your bag is changed at your home, not from here." };
    if (!item) return { ok: false, why: "refused", said: "That isn't an item." };
    if (!opts.hand.ready()) return { ok: false, why: "not-allowed", said: "This place hasn't been let change your bag." };
    await load(true);
    const at = known && known.who === who ? known : null;
    if (!at) return { ok: false, why: "unreachable", said: "Your bag couldn't be looked for. Nothing was changed." };
    if (!at.bag) {
      if (!at.answered) return { ok: false, why: "unreachable", said: "No relay could be reached to find your bag, so nothing was changed. Try again in a moment." };
      if (!adding) return { ok: false, why: "already", said: `${it} isn't in your bag.` };
      if (!at.none) return { ok: false, why: "unreachable", said: "Too few of your relays answered to be sure you have no bag yet, so nothing was changed. Try again in a moment." };
    }
    const has = bagIn(at.bag).includes(item);
    if (adding === has) return { ok: true, why: "already", said: adding ? `${it} is already in your bag.` : `${it} isn't in your bag.` };
    const made = changeBag(at.bag, { ...adding ? { add: item } : { remove: item }, now: now() / 1e3, fromNothing: at.bag === null });
    const signed = made ? await opts.hand.sign(made).catch(() => null) : null;
    const same = signed && verifyEvent4(signed) && signed.pubkey === who && signed.kind === BAG_KIND && JSON.stringify(signed.tags.filter((t) => !SITE_MARKS.includes(t[0] ?? ""))) === JSON.stringify(made.tags);
    if (!signed || !same) return { ok: false, why: "refused", said: signed ? "It couldn't be signed. Your bag is as it was." : refusedWords("It couldn't be signed. Your bag is as it was.") };
    keep3(signed);
    known = { who, bag: signed, answered: true, own: at.own, at: now() };
    changed();
    const sent = await sendWell(signed, { own: at.own, usual: usual(), publish, query, now }).catch(() => null);
    markSent(signed, sent?.took ?? 0);
    if (!sent || sent.took === 0) return { ok: false, why: "not-sent", said: "Signed, but no relay took it. It is kept on this device and will be sent again." };
    const done = adding ? `${it} is in your bag. Anyone can see what is in it.` : `${it} is out of your bag.`;
    if (sent.took < RELAY_PICK.took) return { ok: true, said: `${done} Only ${sent.took === 1 ? "1 relay has" : `${sent.took} relays have`} it so far; it is sent again the next time your bag is looked at.` };
    return { ok: true, said: done };
  };
  const addOffered = async (who, item, it) => {
    await load().catch(() => null);
    const found = known && known.who === who ? known.bag : null;
    const got = await opts.addOne(item, found).catch(() => ({ refused: null }));
    if ("refused" in got) return { ok: false, why: "refused", said: got.refused ? ADD_REFUSED[got.refused] : "It wasn't put in your bag. Your bag is as it was." };
    if (got.event.pubkey !== who) return { ok: false, why: "refused", said: "It wasn't put in your bag. Your bag is as it was." };
    keep3(got.event);
    known = { who, bag: got.event, answered: true, own: known?.own ?? [], at: now() };
    changed();
    if (got.had) return { ok: true, why: "already", said: `${it} is already in your bag.` };
    const sent = await sendWell(got.event, { own: known.own, usual: usual(), publish, query, now }).catch(() => null);
    markSent(got.event, sent?.took ?? 0);
    if (!sent || sent.took === 0) return { ok: false, why: "not-sent", said: "Signed, but no relay took it. It is kept on this device and will be sent again." };
    const done = `${it} is in your bag. Anyone can see what is in it.`;
    if (sent.took < RELAY_PICK.took) return { ok: true, said: `${done} Only ${sent.took === 1 ? "1 relay has" : `${sent.took} relays have`} it so far; it is sent again the next time your bag is looked at.` };
    return { ok: true, said: done };
  };
  let starting = null;
  const start = async (itemsIn) => {
    const who = opts.me();
    if (!who) return { ok: false, why: "signed-out", said: "No bag is kept on this visit: nothing here holds a key of yours." };
    if (!opts.hand) return { ok: false, why: "read-only", said: "Your bag is changed at your home, not from here." };
    if (!opts.hand.ready()) return { ok: false, why: "not-allowed", said: "This place hasn't been let change your bag." };
    const items = [...new Set(itemsIn.map((i) => itemCoordinate3(i)).filter(Boolean))].slice(0, BAG_LIMITS.items);
    if (!items.length) return { ok: false, why: "refused", said: "There was nothing to put in your bag." };
    await load(true);
    const at = known && known.who === who ? known : null;
    if (!at) return { ok: false, why: "unreachable", said: "Your bag couldn't be looked for, so none was started." };
    if (at.bag) return { ok: false, why: "already", said: "You have a bag already. Nothing was put in it." };
    if (!at.none) return { ok: false, why: "unreachable", said: "Too few of your relays answered to be sure you have no bag, so none was started." };
    let made = null;
    for (const item of items) made = changeBag(made, { add: item, now: now() / 1e3, fromNothing: made === null }) ?? made;
    if (!made) return { ok: false, why: "refused", said: "There was nothing to put in your bag." };
    made = { ...made, created_at: Math.floor(now() / 1e3) };
    const signed = await opts.hand.sign(made).catch(() => null);
    const same = signed && verifyEvent4(signed) && signed.pubkey === who && signed.kind === BAG_KIND && JSON.stringify(signed.tags.filter((t) => !SITE_MARKS.includes(t[0] ?? ""))) === JSON.stringify(made.tags);
    if (!signed || !same) return { ok: false, why: "refused", said: signed ? "It couldn't be signed. No bag was started." : refusedWords("It couldn't be signed. No bag was started.") };
    keep3(signed);
    known = { who, bag: signed, answered: true, own: at.own, at: now() };
    changed();
    const sent = await sendWell(signed, { own: at.own, usual: usual(), publish, query, now }).catch(() => null);
    markSent(signed, sent?.took ?? 0);
    const many = items.length === 1 ? "1 thing" : `${items.length} things`;
    if (!sent || sent.took === 0) return { ok: false, why: "not-sent", said: `Your bag was started with ${many}, but no relay took it yet. It is kept on this device and will be sent again.` };
    return { ok: true, said: `Your bag is started, with ${many} in it. Anyone can see what is in it.` };
  };
  const TINTS_KEY = "nswp:tints";
  const keptTints = () => {
    try {
      const kept = JSON.parse(store?.getItem(TINTS_KEY) ?? "{}");
      return kept && typeof kept === "object" && !Array.isArray(kept) ? kept : {};
    } catch {
      return {};
    }
  };
  const tintTimers = /* @__PURE__ */ new Map();
  const writeTints = async (item) => {
    const who = opts.me();
    if (!who || !opts.hand?.ready()) return;
    await load(true);
    const at = known && known.who === who ? known : null;
    const made = at?.bag ? tintBag(at.bag, { item, tints: keptTints()[item] ?? {}, now: now() / 1e3 }) : null;
    const signed = made ? await opts.hand.sign(made).catch(() => null) : null;
    const same = signed && verifyEvent4(signed) && signed.pubkey === who && signed.kind === BAG_KIND && JSON.stringify(signed.tags.filter((t) => !SITE_MARKS.includes(t[0] ?? ""))) === JSON.stringify(made.tags);
    if (!signed || !same) return;
    keep3(signed);
    known = { who, bag: signed, answered: true, own: at?.own ?? [], at: now() };
    changed();
    const sent = await sendWell(signed, { own: at?.own ?? [], usual: usual(), publish, query, now }).catch(() => null);
    markSent(signed, sent?.took ?? 0);
  };
  return {
    tints(itemIn2) {
      const item = itemCoordinate3(itemIn2);
      const fromBag = known && known.who === opts.me() ? bagTints(known.bag)[item] ?? {} : {};
      const here = keptTints()[item];
      const clean2 = (o) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter((e) => typeof e[1] === "string" && /^#[0-9a-f]{6}$/.test(e[1])));
      return { ...fromBag, ...clean2(here) };
    },
    setTints(itemIn2, tints) {
      const item = itemCoordinate3(itemIn2);
      if (!item) return;
      try {
        store?.setItem(TINTS_KEY, JSON.stringify({ ...keptTints(), [item]: tints }));
      } catch {
      }
      changed();
      if (!opts.hand) return;
      clearTimeout(tintTimers.get(item));
      tintTimers.set(item, setTimeout(() => void writeTints(item).catch(() => null), 2500));
    },
    items: () => known && known.who === opts.me() ? inBag(known) : null,
    looking: () => progress,
    load,
    canChange: () => !!opts.hand,
    canAdd: () => !!opts.hand || !!opts.addOne && (opts.mayAdd?.() ?? true),
    add: (item, title = "") => change(item, true, title),
    remove: (item, title = "") => change(item, false, title),
    start(items) {
      const before = starting;
      const run = (async () => {
        if (before) await before.catch(() => null);
        return start(items);
      })();
      starting = run;
      void run.finally(() => {
        if (starting === run) starting = null;
      });
      return run;
    },
    onChange(fn) {
      watchers4.add(fn);
      return () => void watchers4.delete(fn);
    }
  };
}

// packages/sdk/src/kept-stills.ts
var KEPT_STILL_GRACE_MS = 1500;
var KEPT_THUMB_MS = 2e4;
var KEPT_STILL_WRITE_MS = 300;
var keptStillIdle = (fn) => {
  const g = globalThis;
  if (g.requestIdleCallback) g.requestIdleCallback(fn, { timeout: KEPT_STILL_WRITE_MS });
  else setTimeout(fn, KEPT_STILL_WRITE_MS);
};
var keptStillDecode = (size) => async (picture) => {
  if (typeof document === "undefined" || typeof createImageBitmap === "undefined") return null;
  try {
    const bitmap = await createImageBitmap(picture);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const scale = Math.min(size / bitmap.width, size / bitmap.height);
    const w = bitmap.width * scale;
    const h = bitmap.height * scale;
    canvas.getContext("2d")?.drawImage(bitmap, (size - w) / 2, (size - h) / 2, w, h);
    bitmap.close();
    return canvas;
  } catch {
    return null;
  }
};
var keptStillEncode = (still) => new Promise((done) => {
  try {
    still.toBlob((blob) => done(blob), "image/webp", 0.9);
  } catch {
    done(null);
  }
});
function keptStills(inner, o = {}) {
  const keep3 = o.keep === void 0 ? pageItemKeep() : o.keep;
  const grace = o.graceMs ?? KEPT_STILL_GRACE_MS;
  const now = () => typeof performance === "undefined" ? Date.now() : performance.now();
  const idle = o.idle ?? keptStillIdle;
  const decode = o.decode ?? keptStillDecode(o.size ?? 256);
  const encode = o.encode ?? keptStillEncode;
  const watchers4 = /* @__PURE__ */ new Set();
  const tell = () => {
    for (const fn of [...watchers4]) fn();
  };
  const kept = /* @__PURE__ */ new Map();
  const looking = /* @__PURE__ */ new Map();
  const keeping = /* @__PURE__ */ new Set();
  const thumbs = /* @__PURE__ */ new Map();
  const thumbSince = /* @__PURE__ */ new Map();
  const thumbMs = o.thumbMs ?? KEPT_THUMB_MS;
  const keyOf = (item, tints) => `${item.model.sha256}|${Object.entries(tints ?? {}).sort(([a], [b]) => a < b ? -1 : 1).map(([slot, color]) => `${slot}=${color}`).join(",")}`;
  const thumbOf = (item, tints, key) => {
    const named = item.thumb;
    if (!named || !o.thumb) return null;
    if (o.refused?.(item) || inner.gaveUp?.(item, tints)) return null;
    let since = thumbSince.get(key);
    if (since === void 0) {
      thumbSince.set(key, since = now());
      setTimeout(tell, thumbMs + 1);
    }
    if (now() - since > thumbMs) return null;
    if (thumbs.has(named.sha256)) return thumbs.get(named.sha256) ?? null;
    thumbs.set(named.sha256, null);
    void o.thumb(item).then((bytes) => bytes ? decode(new Blob([bytes])) : null).then((canvas) => {
      if (!canvas) return;
      thumbs.set(named.sha256, canvas);
      tell();
    }).catch(() => {
    });
    return null;
  };
  const keepDrawn = (key, item, tints, picture) => {
    if (!keep3 || keeping.has(key)) return;
    keeping.add(key);
    kept.set(key, picture);
    idle(
      () => void encode(picture).then((blob) => blob ? keep3.keepStill(item.model.sha256, tints ?? {}, blob) : void 0).catch(() => {
      })
    );
  };
  const still = (item, tints) => {
    if (!showsItems()) return null;
    const key = keyOf(item, tints);
    const had = kept.get(key);
    if (had) return had;
    if (keep3 && had === void 0 && keep3.mayHaveStills() && !(looking.has(key) && now() - looking.get(key) > grace)) {
      if (!looking.has(key)) {
        looking.set(key, now());
        if (grace > 0) setTimeout(() => looking.has(key) && tell(), grace + 1);
        void keep3.still(item.model.sha256, tints ?? {}).then((blob) => blob ? decode(blob) : null).catch(() => null).then((canvas) => {
          looking.delete(key);
          if (kept.get(key)) return;
          kept.set(key, canvas);
          if (canvas || !keeping.has(key)) tell();
        });
      }
      return thumbOf(item, tints, key);
    }
    const drawn = inner.still(item, tints);
    if (drawn) {
      keepDrawn(key, item, tints, drawn);
      return drawn;
    }
    return thumbOf(item, tints, key);
  };
  return {
    still,
    // The chosen thing turns, drawn from its model; until it can be, it is shown still, as kept.
    turning: (item, tints, moving) => showsItems() ? inner.turning(item, tints, moving) ?? still(item, tints) : null,
    onChange(fn) {
      watchers4.add(fn);
      inner.onChange(fn);
    }
  };
}

// packages/sdk/src/selling.ts
import { readReceipt, readThingForSale, SELLING_OPEN } from "@nswp/core";
var LOOK_AGAIN_MS = [4e3, 1e4, 2e4, 4e4, 9e4];
var UNSURE = "That didn't finish. If you did pay, press Buy again: what you paid is looked for first, and you see what is left to pay before anything goes.";
function salePrice(thing) {
  const sats = `${thing.sats.toLocaleString("en-US")} sat${thing.sats === 1 ? "" : "s"}`;
  if (thing.term === null) return sats;
  const days = thing.term / 86400;
  return Number.isInteger(days) ? `${sats} for ${days} day${days === 1 ? "" : "s"}` : `${sats} for ${Math.round(thing.term / 3600)} hours`;
}
var buyFrom = async (signer, thing) => {
  if (signer.buyAnswer) return signer.buyAnswer(thing);
  const got = await signer.buy(thing);
  return got ? { is: "bought", delivery: null, ...got, proof: got.proof ?? null } : { is: "unanswered" };
};
function createSelling(o) {
  const open = o.open ?? SELLING_OPEN;
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  const answered = /* @__PURE__ */ new Map();
  const asking = /* @__PURE__ */ new Set();
  const unfinished = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of [...listeners]) {
      try {
        fn();
      } catch {
      }
    }
  };
  const forSale = (thing) => {
    if (!open) return null;
    const note = o.note(thing);
    if (!note) return null;
    const read = readThingForSale(note, thing, { ...o.issuers ? { issuers: o.issuers } : {}, ...o.platform ? { platform: o.platform } : {} });
    return read.ok ? read.thing : null;
  };
  const check = (thing, event) => {
    const me = o.me();
    if (!event || !me) return null;
    const r = readReceipt(event, { listing: thing, buyer: me, now: now(), ...o.issuers ? { issuers: o.issuers } : {} });
    return r.ok ? { until: r.receipt.expiresAt } : null;
  };
  const key = (thing) => `${o.me() ?? ""} ${thing}`;
  const ask = (thing) => {
    const signer = o.signer();
    const k = key(thing);
    if (!signer || !o.me() || answered.has(k) || asking.has(k)) return;
    asking.add(k);
    void signer.have(thing).then((r) => answered.set(k, r ? { event: r.event, proof: r.proof ?? null } : null), () => answered.set(k, null)).finally(() => {
      asking.delete(k);
      changed();
    });
  };
  const lookAgain = async (thing, k, name) => {
    const mine = {};
    unfinished.set(k, mine);
    changed();
    for (const ms of LOOK_AGAIN_MS) {
      await new Promise((ok) => setTimeout(ok, ms));
      if (unfinished.get(k) !== mine || key(thing) !== k) return null;
      const got = await o.signer()?.have(thing).catch(() => null) ?? null;
      if (unfinished.get(k) !== mine || key(thing) !== k) return null;
      if (!got || !check(thing, got.event)) continue;
      keep3(k, got);
      return `The receipt came: ${name} is yours, in every world.`;
    }
    return `No receipt for ${name} yet. Press Buy again to look for it: what you paid is looked for first, and you see what is left to pay before anything goes.`;
  };
  const keep3 = (k, got) => {
    answered.set(k, { event: got.event, proof: got.proof ?? null });
    unfinished.delete(k);
    changed();
  };
  return {
    answer(thing) {
      const sale = forSale(thing);
      if (!sale) return { is: "free" };
      const k = key(thing);
      if (!answered.has(k)) {
        ask(thing);
        return { is: "not-known", thing: sale };
      }
      const got = answered.get(k) ?? null;
      const held = check(thing, got?.event ?? null);
      return held && got ? { is: "yours", thing: sale, until: held.until, receipt: got.event, proof: got.proof } : { is: "for-sale", thing: sale, ...unfinished.has(k) ? { unfinished: true } : {} };
    },
    own(thing) {
      const a = this.answer(thing);
      if (a.is === "free") return null;
      return { proof: a.is === "yours" ? a.proof : null };
    },
    async buy(thing) {
      const sale = forSale(thing);
      if (!sale) return { ok: false, said: "That isn't for sale." };
      const signer = o.signer();
      if (!signer || !o.me()) return { ok: false, said: "Sign in to buy it: what you buy goes with you to every world." };
      const k = key(thing);
      const answer = await buyFrom(signer, thing).catch(() => ({ is: "unanswered" }));
      if (answer.is === "bought" && check(thing, answer.event)) {
        keep3(k, answer);
        return { ok: true, said: `${sale.name} is yours, in every world.` };
      }
      if (answer.is === "bought" || answer.is === "unconfirmed") return { ok: false, said: "Paid, but the receipt isn't here yet. Don't pay again: it is being looked for.", later: lookAgain(thing, k, sale.name) };
      if (answer.is === "declined") return { ok: false, said: unfinished.has(k) ? `Nothing more was charged for ${sale.name}. Press Buy again when you want to finish it.` : `Not bought: nothing was charged for ${sale.name}.` };
      return { ok: false, said: answer.is === "refused" ? answer.words : UNSURE };
    },
    onChange(fn) {
      listeners.add(fn);
      return () => void listeners.delete(fn);
    }
  };
}

// packages/sdk/src/shows-bought.ts
var KEY2 = "nswp:shows-bought";
var watchers3 = /* @__PURE__ */ new Set();
var shown2 = null;
function showsBought() {
  if (shown2 !== null) return shown2;
  let kept = null;
  try {
    kept = globalThis.localStorage?.getItem(KEY2) ?? null;
  } catch {
  }
  shown2 = kept !== "off";
  return shown2;
}
function setShowsBought(on) {
  showsBought();
  if (shown2 === on) return;
  shown2 = on;
  try {
    if (on) globalThis.localStorage?.removeItem(KEY2);
    else globalThis.localStorage?.setItem(KEY2, "off");
  } catch {
  }
  for (const fn of [...watchers3]) {
    try {
      fn();
    } catch {
    }
  }
}
function onBoughtChange(fn) {
  watchers3.add(fn);
  return () => void watchers3.delete(fn);
}

// packages/sdk/src/bagging.ts
import { canBeWorn as canBeWorn2, cleanSettings, decodeNaddr, ITEM_KIND as ITEM_KIND3, isTryingItem as isTryingItem3, itemAllowed as itemAllowed2, itemCoordinate as itemCoordinate4, ITEM_REFUSED_WORDS as ITEM_REFUSED_WORDS2, PINNED_ITEMS_MOST, TINT_PALETTE } from "@nswp/core";
var HELD_KEY = "nswp:holding";
function keptHolding() {
  try {
    const kept = globalThis.localStorage?.getItem(HELD_KEY);
    return kept ? cleanSettings({ holding: JSON.parse(kept) }).holding : void 0;
  } catch {
    return void 0;
  }
}
var WORN_KEY = "nswp:wearing";
function keptWearing() {
  try {
    const kept = globalThis.localStorage?.getItem(WORN_KEY);
    return kept ? cleanSettings({ wearing: JSON.parse(kept) }).wearing : void 0;
  } catch {
    return void 0;
  }
}
function keepWearing(worn) {
  try {
    globalThis.localStorage?.setItem(WORN_KEY, JSON.stringify(worn));
  } catch {
  }
}
var PINNED_KEY = "nswp:bag:pinned";
function keptPinned() {
  try {
    const kept = globalThis.localStorage?.getItem(PINNED_KEY);
    return kept ? cleanSettings({ pinnedItems: JSON.parse(kept) }).pinnedItems ?? null : null;
  } catch {
    return null;
  }
}
function keepPinned(list) {
  try {
    globalThis.localStorage?.setItem(PINNED_KEY, JSON.stringify(list));
  } catch {
  }
}
function keepHolding(held) {
  try {
    globalThis.localStorage?.setItem(HELD_KEY, JSON.stringify(held));
  } catch {
  }
}
var PAGE = 24;
var TRYING_WORDS = "Not published: seen only by you, on this machine.";
function itemIn(text) {
  if (typeof text !== "string") return "";
  const plain = itemCoordinate4(/37303:[0-9a-f]{64}:[a-z0-9][a-z0-9-]{0,63}/.exec(text)?.[0]);
  if (plain) return plain;
  const address = /naddr1[02-9ac-hj-np-z]{20,400}/.exec(text)?.[0];
  if (!address) return "";
  try {
    const to = decodeNaddr(address);
    return to.kind === ITEM_KIND3 ? itemCoordinate4(`${ITEM_KIND3}:${to.pubkey}:${to.identifier}`) : "";
  } catch {
    return "";
  }
}
var forSaleWords = (sale) => sale.is === "for-sale" || sale.is === "not-known" ? `: for sale, ${salePrice(sale.thing)}` : sale.is === "yours" ? showsBought() ? ", yours" : ", yours, only you see it" : "";
function addBagControls(controls, opts) {
  const allowedHere = (item) => opts.rule() === "none" || itemAllowed2({ items: opts.rule(), ...opts.itemLists?.() }, item);
  const refusedHere = (item) => allowedHere(item) ? "" : `: ${ITEM_REFUSED_WORDS2}`;
  const { bag, items } = opts;
  let shown3 = [];
  let chosen = null;
  let pages = 1;
  let wasMe = null;
  let looked = false;
  let lookingNow = false;
  let asking = "";
  let taking = "";
  const say = (text) => controls.say(text);
  const wanted = /* @__PURE__ */ new Set();
  let wantQueued = false;
  const want = (item) => {
    if (items.known(item)) return;
    wanted.add(item);
    if (wantQueued) return;
    wantQueued = true;
    queueMicrotask(() => {
      wantQueued = false;
      const now = [...wanted];
      wanted.clear();
      for (const thing of now) void items.describe(thing).then((found) => found && soon());
    });
  };
  const previews = opts.previews ? keptStills(opts.previews, { ...opts.keep !== void 0 ? { keep: opts.keep } : {}, ...items.thumb ? { thumb: (item) => items.thumb(item) } : {}, ...items.elsewhere ? { refused: (item) => items.elsewhere({ model: item.model, script: null }) } : {} }) : null;
  const still = (item) => () => {
    const described = items.known(item);
    return described && previews && showsItems() ? previews.still(described, bag.tints(item)) : null;
  };
  const titleOf = (item) => items.known(item)?.title ?? item.split(":")[2] ?? "an item";
  const wearing = () => opts.wearing?.() ?? "";
  const isHat = (item) => {
    const described = items.known(item);
    return !!opts.wear && !!described && canBeWorn2(described);
  };
  const inUse = (item) => opts.holding() === item || !!item && wearing() === item;
  const change = (item, adding) => {
    const now = async () => {
      const done = await (adding ? bag.add(item, titleOf(item)) : bag.remove(item, titleOf(item)));
      say(done.said);
      refresh();
    };
    if (!(adding ? bag.canAdd() : bag.canChange())) return say("Your bag is changed at your home, not from here.");
    if (opts.allowed && !opts.allowed() && opts.ask) return say(opts.ask(() => void now()));
    void now();
  };
  const buyIt = async (item) => {
    const done = await opts.selling.buy(item);
    refresh();
    void done.later?.then((words) => {
      if (words) say(words);
      refresh();
    });
    return done;
  };
  const saleOf = (item) => opts.selling?.answer(item) ?? { is: "free" };
  const priced = (item) => {
    const sale = saleOf(item);
    if (sale.is === "yours") return { bought: true };
    return sale.is === "for-sale" || sale.is === "not-known" ? { price: salePrice(sale.thing) } : {};
  };
  const notTheirs = (item) => {
    const sale = saleOf(item);
    return sale.is === "for-sale" || sale.is === "not-known" ? `${sale.thing.name} is for sale, ${salePrice(sale.thing)}. Buy it to hold it or wear it: then it's yours, in every world.` : null;
  };
  const holdIt = async (item) => {
    const locked = notTheirs(item);
    if (locked) return { ok: false, said: locked };
    const wasOff = !showsItems();
    if (wasOff) setShowsItems(true);
    taking = item;
    putAway = false;
    refresh();
    let done;
    try {
      done = await opts.hold(item, bag.tints(item));
    } catch {
      done = { ok: false, said: "That couldn't be taken in hand just now." };
    }
    taking = "";
    asking = !done.ok && /Press Hold again/.test(done.said) ? item : "";
    return { ok: done.ok, said: wasOff ? `Items are on for you again, here and in the next world. ${done.said}` : done.said };
  };
  const wearIt = async (item) => {
    const locked = notTheirs(item);
    if (locked) return { ok: false, said: locked };
    const wasOff = !showsItems();
    if (wasOff) setShowsItems(true);
    puttingOn = item;
    tookOff = false;
    refresh();
    let done;
    try {
      done = await opts.wear(item, bag.tints(item));
    } catch {
      done = { ok: false, said: "That couldn't be put on just now." };
    }
    puttingOn = "";
    return { ok: done.ok, said: wasOff ? `Items are on for you again, here and in the next world. ${done.said}` : done.said };
  };
  const takeOffNow = async () => {
    tookOff = true;
    say((await opts.wear("")).said);
    refresh();
  };
  const bagIt = async (item, me) => {
    if (!me) return "It isn't kept: no bag is kept on this visit.";
    if (!bag.canAdd()) return "Your bag isn't changed from here: it is kept by your own client.";
    if (opts.allowed && !opts.allowed() && opts.ask) {
      say(opts.ask(() => void bag.add(item, titleOf(item)).then((done) => (say(done.said), refresh()))));
      return null;
    }
    return (await bag.add(item, titleOf(item))).said;
  };
  const pressThing = (item) => async () => {
    chosen = item;
    if (taking === item || puttingOn === item) return say("It is on its way: its files are being fetched and checked.");
    if (opts.wear && wearing() === item) return takeOffNow();
    if (opts.holding() === item) {
      putAway = true;
      say((await opts.hold("")).said);
      return refresh();
    }
    if (opts.rule() === "none") {
      refresh();
      return say(`Can't be held here: ${opts.place?.() || "this place"} doesn't have items.`);
    }
    if (!allowedHere(item)) {
      refresh();
      return say(`${titleOf(item)}: ${ITEM_REFUSED_WORDS2}.`);
    }
    const me = opts.me();
    const inBag = !!me && (bag.items() ?? []).includes(item);
    if (opts.wear && !items.known(item)) await items.describe(item);
    const [done, bagged] = await Promise.all([isHat(item) ? wearIt(item) : holdIt(item), inBag || isTryingItem3(item) ? Promise.resolve(null) : bagIt(item, me)]);
    say(bagged ? `${done.said} ${bagged}` : done.said);
    refresh();
  };
  const fromCopy = async () => {
    let text = "";
    const keyboard = opts.presenting?.() ? opts.keyboard?.() ?? null : null;
    if (keyboard) text = await keyboard.ask({ title: "The item's address: naddr1\u2026 Paste it, or type it.", maxLength: 420 }).catch(() => null) ?? "";
    else {
      try {
        text = await (opts.copied ? opts.copied() : navigator.clipboard.readText());
      } catch {
        return say(copiedRefused("Copy an item's address"));
      }
    }
    const item = itemIn(text);
    if (!item) return say("That isn't an item's address. Copy one from the place that keeps the item, and press again.");
    const described = await items.describe(item);
    if (!described) return say("No description of that item could be found, so it wasn't put in your bag.");
    chosen = item;
    change(item, true);
  };
  let cardActs = [];
  let pinned = (() => {
    const came = arrivedSettings().pinnedItems;
    if (came) keepPinned(came);
    return came ? [...came] : keptPinned();
  })();
  const setPinned = (list) => {
    pinned = list.slice(0, PINNED_ITEMS_MOST);
    keepPinned(pinned);
  };
  reportSettings(
    "pinnedItems",
    () => pinned ? { pinnedItems: pinned } : {},
    // Their own client says what they keep there now: taken as their own press would be.
    (said) => {
      if (!said.pinnedItems) return;
      setPinned(said.pinnedItems);
      refresh();
    }
  );
  let putAway = false;
  let tookOff = false;
  let puttingOn = "";
  let cameWearing = (() => {
    const came = arrivedSettings().wearing ?? keptWearing();
    return came && typeof came === "object" ? came : null;
  })();
  const wearOn = async (has) => {
    const came = cameWearing;
    cameWearing = null;
    if (!came || !opts.wear || wearing() || opts.rule() === "none" || !showsItems() || !has.includes(came.item)) return;
    const described = await items.describe(came.item);
    if (!described || !canBeWorn2(described) || wearing()) return;
    puttingOn = came.item;
    refresh();
    let done = { ok: false, said: "" };
    try {
      done = await opts.wear(came.item, came.tints ?? bag.tints(came.item));
    } catch {
    }
    puttingOn = "";
    if (done.ok) say(`${described.title} is still on your head.`);
    refresh();
  };
  let cameHolding = (() => {
    const came = arrivedSettings().holding ?? keptHolding();
    return came && typeof came === "object" ? came : null;
  })();
  const carryOn = async (has) => {
    const came = cameHolding;
    cameHolding = null;
    if (!came || opts.holding() || opts.rule() === "none" || !showsItems() || !has.includes(came.item)) return;
    const described = await items.describe(came.item);
    if (!described || opts.holding()) return;
    if (described.script && came.script === described.script.sha256) allowScript(described.script.sha256);
    taking = came.item;
    refresh();
    let done = { ok: false, said: "" };
    try {
      done = await opts.hold(came.item, came.tints ?? bag.tints(came.item));
    } catch {
    }
    taking = "";
    if (done.ok) say(`${items.known(came.item)?.title ?? "What you were holding"} is still in your hand.`);
    refresh();
  };
  let drawnHolding = "";
  let drawnWearing = "";
  const refresh = () => {
    drawnHolding = opts.holding();
    drawnWearing = wearing();
    const held = heldNow();
    if (held !== void 0) keepHolding(held);
    const wornThrough = wornNow();
    if (wornThrough !== void 0 && opts.wear) keepWearing(wornThrough);
    for (const id of shown3) controls.remove(id);
    shown3 = [];
    const me = opts.me();
    if (me !== wasMe) {
      wasMe = me;
      chosen = null;
      pages = 1;
      looked = false;
    }
    const has = me ? bag.items() : null;
    const rule = opts.rule();
    if (has && cameHolding) void carryOn(has);
    if (has && cameWearing) void wearOn(has);
    const offers = () => [...new Set((opts.offered?.() ?? []).map((i) => itemCoordinate4(i)).filter((i) => i && !(has ?? []).includes(i)))].slice(0, 12);
    const add = (...actions) => {
      for (const a of actions) shown3.push(a.id);
      controls.add(...actions.map((a) => ({ section: "bag", ...a })));
    };
    for (const item of pinned ?? []) {
      want(item);
      add({
        id: `bag-kept-${item.split(":")[1].slice(0, 8)}-${item.split(":")[2]}`.slice(0, 60),
        kept: true,
        icon: "save",
        picture: still(item),
        on: () => inUse(item),
        faint: () => opts.rule() === "none" || !allowedHere(item),
        label: () => `${titleOf(item)}${opts.holding() === item ? ", in your hand: press to put it away" : wearing() === item ? ", on your head: press to take it off" : ""}, kept on your bar${refusedHere(item)}`,
        short: () => titleOf(item),
        act: pressThing(item)
      });
    }
    controls.addSection({
      id: "bag",
      label: "Bag",
      icon: "save",
      note: () => {
        const here = rule === "play" ? "Items are part of play here: what people hold can reach you." : rule === "allowed" ? "Items work here." : "Nothing carried is drawn or works in this place.";
        if (!me) return "No bag is kept on this visit.";
        if (has === null) {
          if (looked && !lookingNow) return "Your bag couldn't be looked for just now.";
          const far = bag.looking();
          if (far) return far.asked < far.of ? `Still looking: ${far.asked} of your ${far.of} relays asked.` : "Still looking: waiting for your slowest relays.";
          return "Looking for your bag.";
        }
        if (!showsItems()) return `Items are off for you, so nothing of anyone's is fetched, drawn or run, and each thing is shown by its first letter.${has.length ? ` ${has.length === 1 ? "1 thing" : `${has.length} things`} in your bag.` : ""}`;
        if (has.length === 0) return `Your bag is empty. ${bag.canChange() ? offers().length ? "Take one of the things offered here, or put an item in by its address." : "Put an item in by its address: copy it from the place that keeps the item." : bag.canAdd() && offers().length ? "Take one of the things offered here." : "Things are put in it at your home."} ${here}`;
        return `${has.length === 1 ? "1 thing" : `${has.length} things`} in your bag. Anyone can see what is in it. ${here}`;
      },
      card: () => {
        const item = chosen ? items.known(chosen) : null;
        if (!item) return null;
        const tints = bag.tints(item.id);
        return {
          title: item.title,
          tag: opts.holding() === item.id ? "In your hand" : wearing() === item.id ? "On your head" : !allowedHere(item.id) ? ITEM_REFUSED_WORDS2 : has?.includes(item.id) ? "In your bag" : isTryingItem3(item.id) ? "Trying" : "Offered here",
          proven: false,
          sub: isTryingItem3(item.id) ? TRYING_WORDS : `Made by ${item.maker.slice(0, 8)}\u2026`,
          copy: item.id,
          // Drawn as a plain box: why, by its cause (file-hosts.ts, `fileFaultLine`), after what its maker says of it.
          text: ((fault) => fault ? `${item.summary ? `${item.summary} ` : ""}${fileFaultLine(fault)}` : item.summary)(items.fault?.(item) ?? (items.elsewhere?.(item) ? { cause: "elsewhere", host: "" } : null)),
          picture: "",
          color: "",
          now: [],
          // What to do with it sits in the card with it: what it does while it is in their hand (the kit's own
          // rows for that, item-controls.ts), then holding it or putting it away, its colours, and keeping it.
          acts: [...opts.holding() === item.id ? ["item-use", "item-second"] : [], ...cardActs],
          // The thing itself, large and turning, in the colours they chose for it.
          ...previews && showsItems() ? { draw: () => previews.turning(item, tints, opts.motion?.() ?? controls.theme?.motion ?? true) } : {}
        };
      }
    });
    const tryTiles = () => {
      add(
        ...(items.trying?.() ?? []).map(
          (item) => ({
            id: `bag-try-${item.d}`.slice(0, 60),
            kind: "tile",
            icon: "save",
            picture: still(item.id),
            on: () => chosen === item.id,
            label: () => `Try: ${item.title}${opts.holding() === item.id ? ", in your hand" : ""}. ${TRYING_WORDS}`,
            short: () => `Try: ${item.title}`,
            act: pressThing(item.id)
          })
        )
      );
    };
    const offerTiles = (offered) => {
      for (const item of offered) want(item);
      add(
        ...offered.map(
          (item) => ({
            id: `bag-offer-${item.split(":")[1].slice(0, 8)}-${item.split(":")[2]}`.slice(0, 60),
            kind: "tile",
            icon: "save",
            picture: still(item),
            on: () => chosen === item,
            // Not theirs yet: greyed, and still theirs to take with a press.
            faint: () => !inUse(item),
            label: () => `${titleOf(item)}${opts.holding() === item ? ", in your hand" : wearing() === item ? ", on your head" : ""}, offered here, not in your bag${showsItems() ? "" : ": shown by its letter while items are off"}`,
            short: () => titleOf(item),
            act: pressThing(item)
          })
        )
      );
    };
    if (!me) {
      cardActs = [];
      offerTiles(offers());
      tryTiles();
      return;
    }
    const itemsOn = () => add({
      id: "bag-items-on",
      icon: "check",
      tone: "primary",
      label: "Turn items on",
      act: () => {
        setShowsItems(true);
        say("Items are on: drawn, and working where a place lets them, here and in the next world.");
        refresh();
      }
    });
    const housekeeping = () => {
      add({
        id: "bag-items",
        icon: "check",
        on: () => showsItems(),
        label: () => showsItems() ? "Items: on" : "Items: off. Nothing of anyone's is fetched, drawn or run",
        short: "Items",
        act: () => {
          setShowsItems(!showsItems());
          if (!showsItems() && opts.holding()) void opts.hold("");
          if (!showsItems() && wearing()) void opts.wear?.("");
          say(showsItems() ? "Items are drawn, here and in the next world that allows them." : "No item is fetched, drawn or run for you, here or in the next world.");
          refresh();
        }
      });
      if (opts.selling)
        add({
          id: "bag-shows-bought",
          icon: "check",
          on: () => showsBought(),
          label: () => showsBought() ? "Show what I bought: on. People see the paid things I hold or wear" : "Show what I bought: off. Nobody sees me holding or wearing a paid thing",
          short: "Show bought",
          act: () => {
            setShowsBought(!showsBought());
            say(showsBought() ? "People here see the paid things you hold or wear." : "Nobody sees you holding or wearing a paid thing. You still see it.");
            refresh();
          }
        });
    };
    if (has === null) {
      if (!showsItems()) itemsOn();
      housekeeping();
      if (!looked) {
        looked = true;
        lookingNow = true;
        void bag.load().finally(() => {
          lookingNow = false;
          refresh();
        });
      } else
        add({
          id: "bag-again",
          icon: "turn",
          label: "Look again",
          act: () => {
            looked = false;
            refresh();
          }
        });
      return;
    }
    if (chosen === null && opts.holding() && has.includes(opts.holding())) chosen = opts.holding();
    const holding = opts.holding();
    const away = () => ({
      id: "bag-away",
      icon: "close",
      tone: chosen === holding ? "primary" : "normal",
      label: `Put ${titleOf(holding)} away`,
      short: "Away",
      act: async () => {
        putAway = true;
        say((await opts.hold("")).said);
        refresh();
      }
    });
    const worn = wearing();
    const takeOff = () => ({
      id: "bag-off",
      icon: "close",
      tone: chosen === worn ? "primary" : "normal",
      label: `Take ${titleOf(worn)} off`,
      short: "Off",
      act: () => takeOffNow()
    });
    if (!showsItems()) itemsOn();
    const firstOfTheirs = shown3.length;
    if (chosen && has.includes(chosen)) {
      const item = chosen;
      const sale = saleOf(item);
      if (sale.is === "yours")
        add({ id: "bag-yours", kind: "line", icon: "check", label: `You have this${sale.until === null ? "" : `, until ${new Date(sale.until * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`}${showsBought() ? "" : `. Only you see it held or worn: "Show what I bought" is off`}`, act: () => {
        } });
      if (sale.is === "for-sale" || sale.is === "not-known") {
        const buying = sale.is === "not-known";
        const unfinished = sale.is === "for-sale" && !!sale.unfinished;
        add({
          id: "bag-buy",
          icon: "save",
          tone: "primary",
          label: buying ? `${sale.thing.name}: for sale, ${salePrice(sale.thing)}. Checking whether you have it\u2026` : unfinished ? `Buy ${sale.thing.name} again: what you paid is looked for first` : `Buy ${sale.thing.name} \xB7 ${salePrice(sale.thing)}`,
          short: unfinished ? "Buy again" : "Buy",
          act: async () => {
            if (buying) return say("Checking whether you have it already: a moment.");
            say(`Buying ${sale.thing.name}: your sign-in address shows the price and who gets what.`);
            say((await buyIt(item)).said);
          }
        });
      } else if (puttingOn === item) add({ id: "bag-taking", icon: "check", label: `Putting ${titleOf(item)} on\u2026`, act: () => say("It is on its way: its files are being fetched and checked.") });
      else if (worn === item) add(takeOff());
      else if (isHat(item) && rule !== "none")
        add({
          id: "bag-wear",
          icon: "check",
          tone: "primary",
          label: `Wear ${titleOf(item)}`,
          short: "Wear",
          act: async () => {
            say((await wearIt(item)).said);
            refresh();
          }
        });
      else if (taking === item)
        add({ id: "bag-taking", icon: "check", label: `Taking ${titleOf(item)} in hand\u2026`, act: () => say("It is on its way: its files are being fetched and checked.") });
      else if (holding === item) add(away());
      else if (rule === "none") {
        add({
          id: "bag-nohold",
          icon: "close",
          label: `Can't be held here: ${opts.place?.() || "this place"} doesn't have items`,
          act: () => say("Each place says whether things can be carried in it. Most let them; this one has turned them off.")
        });
      } else {
        add({
          id: "bag-hold",
          icon: "check",
          tone: "primary",
          // An item that does things of its own runs its maker's code, shut away: the second press is their yes.
          label: asking === item ? `Let it run, and hold ${titleOf(item)}` : `Hold ${titleOf(item)}`,
          act: async () => {
            say((await holdIt(item)).said);
            refresh();
          }
        });
      }
      for (const tint of items.known(item)?.tints ?? []) {
        const now = bag.tints(item)[tint.slot] ?? tint.color;
        const at = TINT_PALETTE.findIndex((c) => c.color === now);
        add({
          id: `bag-tint-${tint.slot}`,
          kind: "swatch",
          color: now,
          icon: "check",
          label: `${tint.label}: ${TINT_PALETTE[at]?.name ?? "its maker's own"}`,
          short: tint.label,
          act: () => {
            const next = TINT_PALETTE[(at + 1) % TINT_PALETTE.length];
            const chosen2 = { ...bag.tints(item), [tint.slot]: next.color };
            bag.setTints(item, chosen2);
            opts.tinted?.(item, chosen2);
            say(`${tint.label}: ${next.name}. ${bag.canChange() ? "It goes with it to every world." : "For this place. Choose it at your home to keep it everywhere."}`);
            refresh();
          }
        });
      }
      const onBar = (pinned ?? []).includes(item);
      const barFull = !onBar && (pinned ?? []).length >= PINNED_ITEMS_MOST;
      add({
        id: "bag-keep",
        icon: "check",
        on: () => onBar,
        label: onBar ? "On your bar. Take it off" : barFull ? "Your bar is full" : "Keep this on your bar",
        short: "Bar",
        act: () => {
          if (onBar) setPinned((pinned ?? []).filter((i) => i !== item));
          else if (barFull) return say(`Take a thing off your bar to keep ${titleOf(item)} on it: ${PINNED_ITEMS_MOST} at most.`);
          else setPinned([...pinned ?? [], item]);
          say(onBar ? `${titleOf(item)} is off your bar.` : `${titleOf(item)} is on your bar, in every world: one press there holds it.`);
          refresh();
        }
      });
      if (bag.canChange()) add({ id: "bag-remove", icon: "close", label: `Take ${titleOf(item)} out of my bag`, act: () => change(item, false) });
    } else if (chosen && isTryingItem3(chosen) && holding === chosen) {
      add(away());
    } else if (chosen && offers().includes(chosen)) {
      const item = chosen;
      if (holding === item) add(away());
      else if (worn === item) add(takeOff());
      else if (bag.canAdd()) add({ id: "bag-take", icon: "save", tone: "primary", label: `Put ${titleOf(item)} in my bag`, act: () => change(item, true) });
    }
    const known = chosen ? items.known(chosen) : null;
    if (known && ownHostsOnly() && items.fault?.(known)?.cause === "elsewhere") {
      add({
        id: "bag-files-makers",
        icon: "check",
        label: "Load files from where their makers keep them",
        short: "Load it",
        act: () => {
          setOwnHostsOnly(false);
          say(`Things people carry are fetched from where their makers keep them again. Each maker's site learns your address, and when you were near the thing. "Only load files from hosts I use", under People, turns it back.`);
          refresh();
        }
      });
    }
    cardActs = shown3.slice(firstOfTheirs);
    if (holding && holding !== chosen) add(away());
    if (worn && worn !== chosen) add(takeOff());
    const listed = has.slice(0, pages * PAGE);
    for (const item of listed) want(item);
    add(
      ...listed.map(
        (item) => ({
          id: `bag-${item.split(":")[1].slice(0, 8)}-${item.split(":")[2]}`.slice(0, 60),
          kind: "tile",
          icon: "save",
          picture: still(item),
          on: () => chosen === item,
          // In the bag (and in hand, which is in the bag): the bag in its corner. One this place refuses: dimmed, and said.
          mark: "bag",
          faint: () => !allowedHere(item),
          label: () => `${titleOf(item)}${opts.holding() === item ? ", in your hand" : wearing() === item ? ", on your head" : ""}${forSaleWords(saleOf(item))}${showsItems() ? "" : ": shown by its letter while items are off"}${refusedHere(item)}`,
          short: () => titleOf(item),
          act: pressThing(item)
        })
      )
    );
    offerTiles(offers());
    tryTiles();
    if (has.length > listed.length) {
      add({
        id: "bag-more",
        icon: "list",
        label: `Show more (${listed.length} of ${has.length})`,
        act: () => {
          pages++;
          refresh();
        }
      });
    }
    housekeeping();
    add({ id: "bag-look", icon: "turn", label: "Look again", short: "Look", act: () => (items.lookAgain?.(listed.filter((item) => !items.known(item))), void bag.load(true).then(refresh)) });
    if (bag.canChange()) add({ id: "bag-add", icon: "save", label: () => opts.presenting?.() && opts.keyboard?.() ? "Put in an item by its address" : "Put in the item I copied", short: "Add", act: () => void fromCopy() });
  };
  let drawing = false;
  const soon = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  bag.onChange(soon);
  opts.selling?.onChange(soon);
  onItemsChange(soon);
  items.onChange?.(() => soon());
  previews?.onChange(soon);
  const notInBag = (item) => {
    const has = opts.me() ? bag.items() : null;
    return !opts.me() || has !== null && !has.includes(item);
  };
  const heldNow = () => {
    const item = opts.holding();
    if (!item) return putAway ? "" : void 0;
    if (notInBag(item)) return void 0;
    const script = items.known(item)?.script?.sha256;
    const tints = bag.tints(item);
    return { item, ...Object.keys(tints).length ? { tints } : {}, ...script && scriptAllowed(script) ? { script } : {} };
  };
  const wornNow = () => {
    const item = wearing();
    if (!item) return tookOff ? "" : void 0;
    if (notInBag(item)) return void 0;
    const tints = bag.tints(item);
    return { item, ...Object.keys(tints).length ? { tints } : {} };
  };
  if (opts.wear)
    reportSettings(
      "wearing",
      () => {
        const worn = wornNow();
        return worn === void 0 ? {} : { wearing: worn };
      },
      // Their own client says what is on their head now: acted on exactly as a link's word is, and no further.
      (said) => {
        const next = said.wearing;
        if (next === void 0) return;
        void (async () => {
          if (next === "") {
            if (!wearing()) return;
            tookOff = true;
            await opts.wear("").catch(() => {
            });
            return refresh();
          }
          if (wearing() === next.item) return;
          tookOff = false;
          cameWearing = next;
          refresh();
        })();
      }
    );
  reportSettings(
    "holding",
    () => {
      const held = heldNow();
      return held === void 0 ? {} : { holding: held };
    },
    // Their own client says what is in their hand now: they took something up, or put it away, in the menu the
    // client draws above this world, where the Bag is the client's own tab (settings.ts, `changeSettings`). It is
    // acted on exactly as a link's word is, and no further: taken in hand only if it is in their own bag as they
    // signed it, where this place lets things be carried, and with its own logic running unasked only if it is the
    // very script named. Putting away is always done.
    (said) => {
      const next = said.holding;
      if (next === void 0) return;
      void (async () => {
        if (next === "") {
          if (!opts.holding()) return;
          putAway = true;
          await opts.hold("").catch(() => {
          });
          return refresh();
        }
        if (opts.holding() === next.item) return;
        if (opts.holding()) await opts.hold("").catch(() => {
        });
        putAway = false;
        cameHolding = next;
        refresh();
      })();
    }
  );
  refresh();
  const watch = setInterval(() => {
    if (!taking && opts.holding() !== drawnHolding || !puttingOn && wearing() !== drawnWearing) refresh();
  }, 400);
  watch.unref?.();
  return {
    refresh,
    press: (item) => pressThing(item)(),
    hats() {
      if (!opts.wear || !opts.me()) return [];
      const out = [];
      for (const item of bag.items() ?? []) {
        if (!items.known(item)) {
          want(item);
          continue;
        }
        if (isHat(item) && allowedHere(item)) out.push({ item, title: titleOf(item), ...priced(item) });
      }
      return out;
    },
    hatsOffered(offered) {
      if (!opts.wear) return [];
      const mine = new Set(opts.me() ? bag.items() ?? [] : []);
      const out = [];
      for (const item of offered) {
        if (mine.has(item) || out.some((o) => o.item === item)) continue;
        if (!items.known(item)) {
          want(item);
          continue;
        }
        if (isHat(item) && allowedHere(item)) out.push({ item, title: titleOf(item), ...priced(item) });
      }
      return out;
    },
    async buy(item) {
      if (!opts.selling) return { ok: false, said: "Nothing is sold here." };
      return buyIt(item);
    },
    async wear(item) {
      if (!opts.wear) return { ok: false, said: "Nothing is worn on the head in this place." };
      if (!item) {
        tookOff = true;
        const done2 = await opts.wear("");
        refresh();
        return done2;
      }
      const me = opts.me();
      const inBag = !!me && (bag.items() ?? []).includes(item);
      const [done, bagged] = await Promise.all([wearIt(item), inBag ? Promise.resolve(null) : bagIt(item, me)]);
      refresh();
      return { ok: done.ok, said: bagged ? `${done.said} ${bagged}` : done.said };
    },
    leftBehind() {
      const left = [opts.holding(), wearing()].filter((item) => item && notInBag(item));
      if (!left.length) return null;
      const names = left.map(titleOf).join(" and ");
      return `${names} ${left.length > 1 ? "stay" : "stays"} here: ${left.length > 1 ? "they aren't" : "it isn't"} in your bag, so ${left.length > 1 ? "they aren't" : "it isn't"} carried through a door.`;
    }
  };
}

// packages/sdk/src/cancelled.ts
import { CANCELLED_ROUTE, CANCELLED_SPLIT_CODE, cancelledAnswer, cleanMark, readCancelled, RECEIPT_ISSUERS } from "@nswp/core";
var CANCELLED_RETRY_SEC = 300;
var CANCELLED_FRESH_SECONDS = 3600;
async function fetchCancelled(issuer, part = null) {
  if (typeof fetch !== "function") return null;
  if (part !== null && !/^[0-9a-f]$/.test(part)) return null;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 6e3);
  try {
    const res = await fetch(`${issuer.service}${CANCELLED_ROUTE}${part === null ? "" : `/${part}`}`, { credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer", signal: ctl.signal });
    if (res.status === 409 && part === null) {
      const said = await res.json().catch(() => null);
      return said?.error?.code === CANCELLED_SPLIT_CODE ? CANCELLED_SPLIT_CODE : null;
    }
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
function createCancelled(o = {}) {
  const issuers = o.issuers ?? RECEIPT_ISSUERS;
  const source = o.source ?? fetchCancelled;
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  const kept = /* @__PURE__ */ new Map();
  const nextTry = /* @__PURE__ */ new Map();
  const fetching = /* @__PURE__ */ new Map();
  const split = /* @__PURE__ */ new Set();
  const listeners = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of [...listeners]) {
      try {
        fn();
      } catch {
      }
    }
  };
  const said = (mark, issuer, at) => {
    const copies = [kept.get(`${issuer} *`), kept.get(`${issuer} ${mark[0]}`)].filter((c) => !!c);
    const answers = copies.map((c) => cancelledAnswer(c, mark, at));
    const issued = copies.length ? Math.max(...copies.map((c) => c.issuedAt)) : null;
    return { said: answers.includes("cancelled") ? "cancelled" : answers.includes("clear") ? "clear" : "unknown", issued };
  };
  const take = (event) => {
    const read = readCancelled(event, { issuers });
    if (!read.ok) return false;
    const k = `${read.list.issuer.pubkey} ${read.list.part ?? "*"}`;
    const had = kept.get(k);
    if (had && had.signedAt >= read.list.signedAt) return false;
    kept.set(k, read.list);
    return true;
  };
  const fetchOne = (issuer, part) => {
    const key = `${issuer.pubkey} ${part ?? "*"}`;
    const under = fetching.get(key);
    if (under) return under;
    if (now() < (nextTry.get(key) ?? 0)) return Promise.resolve();
    nextTry.set(key, now() + CANCELLED_RETRY_SEC);
    const going = (async () => {
      let got = null;
      try {
        got = await source(issuer, part);
      } catch {
        got = null;
      }
      if (part === null && got === CANCELLED_SPLIT_CODE) return "split";
      let any = false;
      for (const copy of Array.isArray(got) ? got.slice(0, 16) : [got]) any = take(copy) || any;
      if (part !== null && !any) split.delete(issuer.pubkey);
      if (any) changed();
    })().finally(() => fetching.delete(key));
    fetching.set(key, going);
    return going;
  };
  const refresh = async (key, mark) => {
    const issuer = issuers.find((i) => i.pubkey === key);
    if (!issuer) return;
    const m = mark === void 0 ? "" : cleanMark(mark);
    if (!split.has(key)) {
      if (await fetchOne(issuer, null) !== "split") return;
      split.add(key);
    }
    if (m) await fetchOne(issuer, m[0]);
  };
  return {
    answer(mark, issuer) {
      const m = cleanMark(mark);
      if (!m || !issuers.some((i) => i.pubkey === issuer)) return "unknown";
      const at = now();
      const known = said(m, issuer, at);
      if (known.said !== "cancelled" && (known.said === "unknown" || known.issued === null || at - known.issued >= CANCELLED_FRESH_SECONDS)) void refresh(issuer, m);
      return known.said;
    },
    take(event) {
      const took = take(event);
      if (took) changed();
      return took;
    },
    refresh,
    onChange(fn) {
      listeners.add(fn);
      return () => void listeners.delete(fn);
    }
  };
}

// packages/sdk/src/paid-shown.ts
import { readProof, readThingForSale as readThingForSale2, SELLING_OPEN as SELLING_OPEN2 } from "@nswp/core";
var CHECKED_MOST = 512;
function createPaidShown(o) {
  const open = o.open ?? SELLING_OPEN2;
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  const issuers = o.issuers;
  const checked = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  let wake;
  let wakeAt = Infinity;
  const changed = () => {
    for (const fn of [...listeners]) {
      try {
        fn();
      } catch {
      }
    }
  };
  o.cancelled.onChange(changed);
  const wakeBy = (ends) => {
    if (ends >= wakeAt) return;
    wakeAt = ends;
    clearTimeout(wake);
    wake = setTimeout(() => {
      wakeAt = Infinity;
      changed();
    }, Math.max(0, Math.min(2147e6, (ends - now()) * 1e3 + 50)));
  };
  const paid = (thing) => {
    if (!open) return false;
    const note = o.note(thing);
    if (!note) return false;
    return readThingForSale2(note, thing, { ...issuers ? { issuers } : {}, ...o.platform ? { platform: o.platform } : {} }).ok;
  };
  const signed = (word, thing, holder) => {
    const k = `${holder}
${thing}
${word}`;
    if (checked.has(k)) return checked.get(k);
    const read = readProof(word, { thing, holder, now: 0, cancelled: () => "clear", ...issuers ? { issuers } : {} });
    const got = read.ok ? { ends: read.proof.ends, mark: read.proof.mark, issuer: read.proof.issuer.pubkey } : null;
    if (checked.size >= CHECKED_MOST) checked.delete(checked.keys().next().value);
    checked.set(k, got);
    return got;
  };
  return {
    paid,
    shows(member, thing) {
      if (!paid(thing)) return true;
      const holder = member.identity;
      if (!holder) return false;
      const at = now();
      for (const word of member.proofs ?? []) {
        const proof = signed(word, thing, holder);
        if (!proof || proof.ends !== null && at >= proof.ends) continue;
        if (o.cancelled.answer(proof.mark, proof.issuer) !== "clear") continue;
        if (proof.ends !== null) wakeBy(proof.ends);
        wakeBy(at + CANCELLED_FRESH_SECONDS);
        return true;
      }
      return false;
    },
    onChange(fn) {
      listeners.add(fn);
      return () => void listeners.delete(fn);
    }
  };
}

export {
  devicesOut,
  takeNotes,
  noteWorld,
  stayedLine,
  ownHostsOnly,
  setOwnHostsOnly,
  onFileHostsChange,
  fileFaultLine,
  fetchByHashSaying,
  fetchAtByHash,
  VALUE_EVERY_MS,
  VALUE_MEMBERS,
  valueName,
  valueJson,
  valueWord,
  prepareRoom,
  LEAD_HAND,
  createLeadHand,
  signerRetry,
  namedHere,
  arrival,
  portal,
  FROM_YOUR_PHONE,
  ONE_MOMENT,
  PAYMENT_FIRST,
  tellRefused,
  tellSlow,
  tellPaymentFirst,
  refusedForNow,
  refusedWords,
  ITEM_KEEP_LIMITS,
  createItemKeep,
  ITEM_BUDGET,
  showsItems,
  setShowsItems,
  onItemsChange,
  pageItemKeep,
  createItemStore,
  scriptAllowed,
  allowScript,
  mayHold,
  mayWear,
  ADD_REFUSED,
  createBag,
  keptStills,
  salePrice,
  createSelling,
  showsBought,
  setShowsBought,
  onBoughtChange,
  TRYING_WORDS,
  itemIn,
  addBagControls,
  CANCELLED_RETRY_SEC,
  CANCELLED_FRESH_SECONDS,
  fetchCancelled,
  createCancelled,
  createPaidShown
};
