import { p as ce, B as ve, R as ke, i as I, S as V, s as O, a as xe, b as Se } from "./bitlogin-shared-71WxUhTP.js";
import { V as $e, aM as M, b9 as Re, aV as Pe, t as f } from "./bitlogin-shared-B-6eWxDF.js";
import { r as Le } from "./bitlogin-shared-CKVnG0r2.js";
import { t as v, u as Ne, d as Ce, a as Ee, e as Qe, f as Ae, i as Te, j as Be, g as Ie, h as Oe, p as Me } from "./bitlogin-shared-D0lebiCw.js";
import { W as Ue, i as G } from "./bitlogin-shared-CHeGXoS3.js";
import { c as Zt } from "./bitlogin-shared-CHeGXoS3.js";
import { e as U, f as Ke } from "./bitlogin-shared-BiZSaAfF.js";
import { j as Z, S as We, w as J, d as Fe, k as De, f as He, b as qe, g as ze, s as Ye, T as _e } from "./bitlogin-shared-DnRxhnDY.js";
import { i as je } from "./bitlogin-shared-S6J2Xy3b.js";
import { readCachedSession as Ve } from "./bitlogin-session.js";
function Ge(i, e) {
  return {
    getPublicKey: () => i.getPublicKey(),
    signEvent: (t) => i.signEvent(t),
    async getRelays() {
      const t = {};
      for (const s of e()) t[s] = { read: !0, write: !0 };
      return t;
    },
    nip44: {
      encrypt: (t, s) => i.nip44Encrypt(t, s),
      decrypt: (t, s) => i.nip44Decrypt(t, s)
    },
    nip04: {
      encrypt: (t, s) => i.nip04Encrypt(t, s),
      decrypt: (t, s) => i.nip04Decrypt(t, s)
    },
    _bitlogin: !0
  };
}
const Ze = "BitLogin: no identity is unlocked yet. Add <bitlogin-auth> to the page and let the user sign in, or call it programmatically before invoking window.nostr.";
function k(i) {
  return i.catch((e) => {
    throw e.message.includes("No identity is unlocked") ? new Error(Ze) : e;
  });
}
function jt(i, e) {
  return {
    async getPublicKey() {
      const { publicKey: t } = await k(i.getPublicKey());
      return t;
    },
    async signEvent(t) {
      return k(i.signEvent(t));
    },
    async getRelays() {
      const t = {};
      for (const s of e()) t[s] = { read: !0, write: !0 };
      return t;
    },
    nip44: {
      async encrypt(t, s) {
        const { ciphertext: n } = await k(i.nip44Encrypt({ peerPublicKey: t, plaintext: s }));
        return n;
      },
      async decrypt(t, s) {
        const { plaintext: n } = await k(i.nip44Decrypt({ peerPublicKey: t, payload: s }));
        return n;
      }
    },
    nip04: {
      async encrypt(t, s) {
        const { ciphertext: n } = await k(i.nip04Encrypt({ peerPublicKey: t, plaintext: s }));
        return n;
      },
      async decrypt(t, s) {
        const { plaintext: n } = await k(i.nip04Decrypt({ peerPublicKey: t, payload: s }));
        return n;
      }
    },
    _bitlogin: !0
  };
}
function Je(i) {
  const e = i.getAttribute("vault-relays"), t = i.getAttribute("discovery-relays");
  return {
    vaultRelayUrls: e ? e.split(",").map((s) => s.trim()).filter(Boolean) : void 0,
    discoveryRelayUrls: t ? t.split(",").map((s) => s.trim()).filter(Boolean) : void 0
  };
}
const Xe = (
  /* css */
  `
:host {
  --bl-accent: #6d28d9;
  --bl-accent-hover: #5b21b6;
  --bl-accent-fg: white;
  --bl-link: var(--bl-accent);
  --bl-bg: #ffffff;
  --bl-fg: #16151a;
  --bl-muted: #6b7280;
  --bl-border: #e5e7eb;
  --bl-input-bg: #f9fafb;
  --bl-danger: #b91c1c;
  --bl-danger-bg: #fef2f2;
  --bl-warn: #92400e;
  --bl-warn-bg: #fffbeb;
  --bl-good: #166534;
  --bl-good-bg: #f0fdf4;
  --bl-radius: 14px;
  /* Caps the widget's own width; a host page that wants it to fill a wider
     container (rather than stay a fixed-width card) overrides this to a
     larger value or "none". */
  --bl-max-width: 380px;
  --bl-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  all: initial;
  display: inline-block;
  width: 100%;
  max-width: var(--bl-max-width);
  font-family: var(--bl-font-family);
  color-scheme: light dark;
}
@media (prefers-color-scheme: dark) {
  :host {
    --bl-bg: #17151f;
    --bl-fg: #f4f2f8;
    --bl-muted: #9a94ab;
    /* The accent as text on a dark card is too dark to read (2.5 to 1): lightened, whatever accent a page has set. */
    --bl-link: color-mix(in srgb, var(--bl-accent) 45%, white);
    --bl-border: #322d40;
    --bl-input-bg: #201d2b;
    --bl-danger: #fca5a5;
    --bl-danger-bg: #3a1414;
    --bl-warn: #fcd34d;
    --bl-warn-bg: #3a2a0a;
    --bl-good: #86efac;
    --bl-good-bg: #0f2a1a;
  }
}
:host([data-theme="dark"]) {
  --bl-link: color-mix(in srgb, var(--bl-accent) 45%, white);
  --bl-bg: #17151f;
  --bl-fg: #f4f2f8;
  --bl-muted: #9a94ab;
  --bl-border: #322d40;
  --bl-input-bg: #201d2b;
  --bl-danger: #fca5a5;
  --bl-danger-bg: #3a1414;
  --bl-warn: #fcd34d;
  --bl-warn-bg: #3a2a0a;
  --bl-good: #86efac;
  --bl-good-bg: #0f2a1a;
}
:host([data-theme="light"]) {
  --bl-link: var(--bl-accent);
  --bl-bg: #ffffff;
  --bl-fg: #16151a;
  --bl-muted: #6b7280;
  --bl-border: #e5e7eb;
  --bl-input-bg: #f9fafb;
  --bl-danger: #b91c1c;
  --bl-danger-bg: #fef2f2;
  --bl-warn: #92400e;
  --bl-warn-bg: #fffbeb;
  --bl-good: #166534;
  --bl-good-bg: #f0fdf4;
}
* { box-sizing: border-box; }
.card {
  position: relative;
  /* Scrolled to, it stays clear of a bar the page keeps at its top. */
  scroll-margin-top: 5rem;
  width: 100%;
  background: var(--bl-bg);
  color: var(--bl-fg);
  border: 1px solid var(--bl-border);
  border-radius: var(--bl-radius);
  padding: 24px;
  font-size: 14px;
  line-height: 1.5;
}
h2 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 4px;
}
/* One fixed SVG (icon + wordmark, same file as the marketing site's assets/lockup.svg)
   with the relative size and spacing between them baked in -- only the overall height
   is ever set here, so the lockup can never end up looking different in one place than
   another the way independently-sized icon + text elements could drift apart. */
.brand-lockup {
  display: block;
  height: 20px;
  width: auto;
  margin: 0 0 6px;
  color: var(--bl-fg);
}
/* Brief confirmation stamp shown over the destination screen right after a real
   security-relevant success (see flashSuccess() in element.ts) -- the same brass ring
   and checkmark as the brand mark, so a successful sign-in/create/recover/rotate reads
   as "sealed," not just a silent screen change. Covers the screen for 0.3 s and fades in 0.2 s,
   and takes every press until it is gone, as what is under it can't be seen; the JS timer that removes it entirely doesn't depend on the animation. */
.success-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: var(--bl-bg);
  border-radius: var(--bl-radius);
  animation: bl-overlay-fade-out 0.2s ease 0.3s both;
}
.success-stamp svg {
  width: 56px;
  height: 56px;
  animation: bl-stamp-in 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
.success-label {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: var(--bl-fg);
  opacity: 0;
  animation: bl-label-in 0.15s ease both;
}
@keyframes bl-stamp-in {
  0% { transform: scale(0.5); opacity: 0; }
  60% { transform: scale(1.15); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}
@keyframes bl-label-in {
  to { opacity: 1; }
}
@keyframes bl-overlay-fade-out {
  0% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .success-overlay { animation: none; }
  .success-stamp svg { animation: none; }
  .success-label { animation: none; opacity: 1; }
}
p.sub {
  color: var(--bl-muted);
  margin: 0 0 18px;
  font-size: 13px;
}
label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  margin: 14px 0 6px;
}
input[type="text"], input[type="password"] {
  width: 100%;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid var(--bl-border);
  background: var(--bl-input-bg);
  color: var(--bl-fg);
  font-size: 14px;
  font-family: inherit;
}
input:focus { outline: 2px solid var(--bl-accent); outline-offset: 1px; }
.credential-box {
  background: var(--bl-input-bg);
  border: 1px solid var(--bl-border);
  border-radius: 9px;
  padding: 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13.5px;
  word-break: break-word;
  margin: 6px 0 2px;
  user-select: all;
}
.phrase-grid {
  /* Three in a row, or as many as have room for "12." and the longest word (8 letters) whole: a word broken over two
     lines is easily copied wrong. Measured in the words' own letters, by the card's width and not the window's. */
  --word: max(11ch + 22px, (100% - 13px) / 3);
  font-size: 12.5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--word)), 1fr));
  gap: 6px;
  margin: 10px 0;
}
.phrase-word {
  background: var(--bl-input-bg);
  border: 1px solid var(--bl-border);
  border-radius: 7px;
  padding: 6px 8px;
  display: flex;
  gap: 4px;
  min-width: 0;
  white-space: nowrap;
}
.phrase-word span { flex: none; color: var(--bl-muted); }
button {
  font-family: inherit;
  font-size: 14px;
  font-weight: 600;
  border-radius: 9px;
  border: none;
  padding: 11px 14px;
  cursor: pointer;
  width: 100%;
  margin-top: 14px;
}
button.primary { background: var(--bl-accent); color: var(--bl-accent-fg); }
button.primary:hover { background: var(--bl-accent-hover); }
button.primary:disabled { opacity: 0.55; cursor: default; }
button.secondary { background: transparent; color: var(--bl-fg); border: 1px solid var(--bl-border); }
button.secondary:hover { background: var(--bl-input-bg); }
button.link {
  display: block;
  background: none;
  color: var(--bl-link);
  width: auto;
  padding: 0;
  margin: 12px 0 0;
  font-weight: 500;
  font-size: 13px;
}
button:focus-visible { outline: 2px solid var(--bl-accent); outline-offset: 2px; }
[hidden] { display: none !important; }
/* A headset (2026-12-10, BitLogin's window as a panel in BitBrowser, about 0.6 m wide at 1.2 m and laid out at 480 by
   760): everything a fifth larger, so it reads at that distance, and every target taken by a laser pointer, which a
   browser may count as a fine pointer. Set by BitLogin's own page, as data-headset. */
:host([data-headset]) { zoom: 1.2; --bl-max-width: none; }
:host([data-headset]) button { min-height: 44px; min-width: 44px; }
:host([data-headset]) button.link { display: flex; align-items: center; min-height: 44px; margin-top: 4px; }
:host([data-headset]) input[type="text"], :host([data-headset]) input[type="password"], :host([data-headset]) input:not([type]), :host([data-headset]) textarea { font-size: 16px; min-height: 44px; }
/* A finger (2026-12-09, docs/panel-on-phones-and-headsets.md): wherever the screen can be touched, everything pressed
   is at least 44 px, and a field's text is 16 px, under which Safari on an iPhone zooms the page into the field. A
   desktop's mouse keeps the sizes above. */
@media (any-pointer: coarse) {
  button { min-height: 44px; min-width: 44px; }
  button.link { display: flex; align-items: center; min-height: 44px; margin-top: 4px; }
  input[type="text"], input[type="password"], input:not([type]), textarea, select { font-size: 16px; min-height: 44px; }
  .checkbox-row { min-height: 44px; align-items: center; }
  .checkbox-row input { margin-top: 0; width: 22px; height: 22px; flex: none; }
}
.screen-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 4px -8px; /* negative left margin optically aligns the chevron with the content edge */
}
.screen-head h2 { margin: 0; }
.icon-back {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin: 0;
  padding: 0;
  border: none;
  border-radius: 9px;
  background: none;
  color: var(--bl-muted);
}
.icon-back:hover { background: var(--bl-input-bg); color: var(--bl-fg); }
.icon-back svg { width: 20px; height: 20px; }
/* Right-aligned helper link under an input (e.g. "Forgot password?"). */
.field-hint { display: flex; justify-content: flex-end; margin-top: 8px; }
.field-hint .link-inline {
  width: auto;
  margin: 0;
  padding: 4px 0;
  border: none;
  background: none;
  color: var(--bl-link);
  font-size: 12.5px;
  font-weight: 500;
}
/* Collapsed disclosure for every non-primary sign-in path (§LM9.1: the
   password flow stays the visual headline; alternatives are one tap away).
   Rows are full-bleed buttons with generous minimum height so the menu works
   as well under a thumb as a pointer. */
.options-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  background: none;
  border: none;
  color: var(--bl-muted);
  font-size: 13px;
  font-weight: 500;
  padding: 10px 0 8px;
  margin-top: 8px;
}
.options-toggle:hover { color: var(--bl-fg); }
.options-toggle svg { width: 14px; height: 14px; transition: transform 0.18s ease; }
.options-toggle.open svg { transform: rotate(180deg); }
.option-menu {
  border: 1px solid var(--bl-border);
  border-radius: 12px;
  margin-top: 4px;
  overflow: hidden;
}
.option-group-label {
  padding: 10px 14px 6px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--bl-muted);
}
.option-group-label + .option-row { border-top: none; }
.notice .link-inline, .small .link-inline {
  width: auto;
  margin: 0;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font-size: inherit;
  font-weight: 600;
  text-decoration: underline;
}
.option-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 12px 14px;
  min-height: 56px;
  background: none;
  border: none;
  border-radius: 0;
  text-align: left;
  font-size: 14px;
  font-weight: 500;
  color: var(--bl-fg);
}
.option-row + .option-row { border-top: 1px solid var(--bl-border); }
.option-row:hover { background: var(--bl-input-bg); }
.option-row:disabled { opacity: 0.55; cursor: default; }
.option-icon { flex: none; width: 20px; height: 20px; color: var(--bl-muted); }
.option-icon svg { display: block; width: 100%; height: 100%; }
.option-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.option-sub { font-size: 12px; font-weight: 400; color: var(--bl-muted); }
@media (prefers-reduced-motion: reduce) {
  .options-toggle svg { transition: none; }
}
.row { display: flex; gap: 8px; }
.row > * { flex: 1; }
.notice {
  border-radius: 9px;
  padding: 10px 12px;
  font-size: 13px;
  margin: 12px 0;
}
.approval-title { text-align: center; text-wrap: balance; overflow-wrap: anywhere; }
.wallet-origin { text-align: center; overflow-wrap: anywhere; margin: 0 0 14px; }
.approval-info summary { display: list-item; min-height: 44px; padding-block: 12px; color: var(--bl-link); cursor: pointer; }
.approval-title ~ button, .approval-title ~ form button, .approval-info ~ button { min-height: 48px; border-radius: 28px; }
.approval-title ~ .notice { font-size: 14px; line-height: 1.45; border-radius: 13px; overflow-wrap: anywhere; }
.notice.warn { background: var(--bl-warn-bg); color: var(--bl-warn); }
.notice.error { background: var(--bl-danger-bg); color: var(--bl-danger); }
.notice.info { background: var(--bl-input-bg); color: var(--bl-fg); border: 1px solid var(--bl-border); }
.pubkey {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  color: var(--bl-muted);
  word-break: break-all;
}
.who { display: flex; align-items: center; gap: 12px; margin: 10px 0 12px; }
.who-pic {
  flex: none; width: 44px; height: 44px; border-radius: 50%; overflow: hidden;
  display: grid; place-items: center; font-weight: 700; font-size: 18px;
  background: var(--bl-input-bg); border: 1px solid var(--bl-border); color: var(--bl-fg);
}
.who-pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.who-text { min-width: 0; }
.who-text p { margin: 0; }
.who-name { font-weight: 600; font-size: 15px; overflow-wrap: anywhere; }
.account-list { display: grid; gap: 8px; margin: 10px 0 14px; }
.account-line { display: grid; gap: 2px; }
.account-row {
  display: flex; align-items: center; gap: 12px; width: 100%; text-align: left;
  padding: 8px 10px; border-radius: 10px; border: 1px solid var(--bl-border);
  background: var(--bl-input-bg); color: var(--bl-fg); font: inherit; margin: 0;
}
button.account-row { cursor: pointer; }
button.account-row:hover { border-color: var(--bl-fg); }
.account-row.current { background: transparent; }
.account-row .who-text { display: grid; flex: 1; }
.account-row .small { flex: none; }
.divider { border-top: 1px solid var(--bl-border); margin: 18px 0; }
.small { font-size: 12px; color: var(--bl-muted); }
/* Your relays (docs/relays.md): the answer carries the only colour; the rows are quiet, and their buttons sit beside them. */
.relays-answer { display: grid; gap: 2px; margin: 12px 0 14px; padding: 12px 14px; border-radius: 13px; font-size: 14px; line-height: 1.45; background: var(--bl-input-bg); }
.relays-answer strong { font-size: 17px; line-height: 1.3; }
.relays-answer.safe { background: var(--bl-good-bg); color: var(--bl-good); }
.relays-answer.thin, .relays-answer.stale { background: var(--bl-warn-bg); color: var(--bl-warn); }
.relays-answer.danger, .relays-answer.gone { background: var(--bl-danger-bg); color: var(--bl-danger); }
.relays-said { margin: 10px 0; font-size: 14px; }
.relay-group { margin: 18px 0; }
.relay-group h3 { margin: 0 0 2px; font-size: 14px; }
.relay-list { list-style: none; margin: 0; padding: 0; }
.relay-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0 12px; }
.relay-row + .relay-row { border-top: 1px solid var(--bl-border); }
.relay-line { flex: 1 1 160px; min-width: 0; font-size: 14px; line-height: 1.4; }
.relay-name, .relay-says { display: block; overflow-wrap: anywhere; }
.relay-name { font-weight: 600; }
.relay-says { color: var(--bl-muted); font-size: 13px; }
button.relay-act { flex: none; width: auto; min-height: 44px; margin: 0; padding: 0 14px; border: 1px solid var(--bl-border); border-radius: 22px; background: transparent; color: var(--bl-fg); font: inherit; font-size: 13px; cursor: pointer; }
button.relay-act:hover { background: var(--bl-input-bg); }
button.relay-act:disabled { opacity: 0.55; cursor: default; }
.relay-more { flex: 1 1 160px; min-width: 0; font-size: 14px; line-height: 1.4; }
.relay-more summary, .relay-fold > summary { cursor: pointer; }
.relay-more summary { position: relative; display: block; min-height: 44px; padding: 11px 28px 11px 0; list-style: none; }
.relay-more summary::-webkit-details-marker { display: none; }
.relay-more summary::after { content: ""; position: absolute; right: 6px; top: 17px; width: 7px; height: 7px; border: solid var(--bl-muted); border-width: 0 2px 2px 0; transform: rotate(45deg); }
.relay-more[open] summary::after { top: 21px; transform: rotate(225deg); }
.relay-more p { margin: 2px 0; font-size: 12px; color: var(--bl-muted); overflow-wrap: anywhere; }
.relay-line { padding: 8px 0; }
.relay-more .relay-act { margin: 8px 0 12px; }
.relay-fold { border-top: 1px solid var(--bl-border); font-size: 14px; }
.relay-fold > summary { min-height: 44px; padding-block: 12px; font-weight: 600; }
.relay-fold > summary span { color: var(--bl-muted); font-weight: 400; }
.relay-fold p { margin: 6px 0; font-size: 13px; line-height: 1.45; overflow-wrap: anywhere; }
.relay-fold form { margin: 0; }
.relay-fold[open] { padding-bottom: 12px; }
.relay-fold + .small { border-top: 1px solid var(--bl-border); padding-top: 12px; }
.checkbox-row { min-height: 44px; align-items: center; }
  .checkbox-row input { margin-top: 0; width: 22px; height: 22px; flex: none; }
}
.screen-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 4px -8px; /* negative left margin optically aligns the chevron with the content edge */
}
.screen-head h2 { margin: 0; }
.icon-back {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin: 0;
  padding: 0;
  border: none;
  border-radius: 9px;
  background: none;
  color: var(--bl-muted);
}
.icon-back:hover { background: var(--bl-input-bg); color: var(--bl-fg); }
.icon-back svg { width: 20px; height: 20px; }
/* Right-aligned helper link under an input (e.g. "Forgot password?"). */
.field-hint { display: flex; justify-content: flex-end; margin-top: 8px; }
.field-hint .link-inline {
  width: auto;
  margin: 0;
  padding: 4px 0;
  border: none;
  background: none;
  color: var(--bl-link);
  font-size: 12.5px;
  font-weight: 500;
}
/* Collapsed disclosure for every non-primary sign-in path (§LM9.1: the
   password flow stays the visual headline; alternatives are one tap away).
   Rows are full-bleed buttons with generous minimum height so the menu works
   as well under a thumb as a pointer. */
.options-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  background: none;
  border: none;
  color: var(--bl-muted);
  font-size: 13px;
  font-weight: 500;
  padding: 10px 0 8px;
  margin-top: 8px;
}
.options-toggle:hover { color: var(--bl-fg); }
.options-toggle svg { width: 14px; height: 14px; transition: transform 0.18s ease; }
.options-toggle.open svg { transform: rotate(180deg); }
.option-menu {
  border: 1px solid var(--bl-border);
  border-radius: 12px;
  margin-top: 4px;
  overflow: hidden;
}
.option-group-label {
  padding: 10px 14px 6px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--bl-muted);
}
.option-group-label + .option-row { border-top: none; }
.notice .link-inline {
  width: auto;
  margin: 0;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font-size: inherit;
  font-weight: 600;
  text-decoration: underline;
}
.option-row {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 12px 14px;
  min-height: 56px;
  background: none;
  border: none;
  border-radius: 0;
  text-align: left;
  font-size: 14px;
  font-weight: 500;
  color: var(--bl-fg);
}
.option-row + .option-row { border-top: 1px solid var(--bl-border); }
.option-row:hover { background: var(--bl-input-bg); }
.option-row:disabled { opacity: 0.55; cursor: default; }
.option-icon { flex: none; width: 20px; height: 20px; color: var(--bl-muted); }
.option-icon svg { display: block; width: 100%; height: 100%; }
.option-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.option-sub { font-size: 12px; font-weight: 400; color: var(--bl-muted); }
@media (prefers-reduced-motion: reduce) {
  .options-toggle svg { transition: none; }
}
.row { display: flex; gap: 8px; }
.row > * { flex: 1; }
.notice {
  border-radius: 9px;
  padding: 10px 12px;
  font-size: 13px;
  margin: 12px 0;
}
.approval-title { text-align: center; text-wrap: balance; overflow-wrap: anywhere; }
.wallet-origin { text-align: center; overflow-wrap: anywhere; margin: 0 0 14px; }
.approval-info summary { display: list-item; min-height: 44px; padding-block: 12px; color: var(--bl-link); cursor: pointer; }
.approval-title ~ button, .approval-title ~ form button, .approval-info ~ button { min-height: 48px; border-radius: 28px; }
.approval-title ~ .notice { font-size: 14px; line-height: 1.45; border-radius: 13px; overflow-wrap: anywhere; }
.notice.warn { background: var(--bl-warn-bg); color: var(--bl-warn); }
.notice.error { background: var(--bl-danger-bg); color: var(--bl-danger); }
.notice.info { background: var(--bl-input-bg); color: var(--bl-fg); border: 1px solid var(--bl-border); }
.pubkey {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  color: var(--bl-muted);
  word-break: break-all;
}
.who { display: flex; align-items: center; gap: 12px; margin: 10px 0 12px; }
.who-pic {
  flex: none; width: 44px; height: 44px; border-radius: 50%; overflow: hidden;
  display: grid; place-items: center; font-weight: 700; font-size: 18px;
  background: var(--bl-input-bg); border: 1px solid var(--bl-border); color: var(--bl-fg);
}
.who-pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.who-text { min-width: 0; }
.who-text p { margin: 0; }
.who-name { font-weight: 600; font-size: 15px; overflow-wrap: anywhere; }
.account-list { display: grid; gap: 8px; margin: 10px 0 14px; }
.account-line { display: grid; gap: 2px; }
.account-row {
  display: flex; align-items: center; gap: 12px; width: 100%; text-align: left;
  padding: 8px 10px; border-radius: 10px; border: 1px solid var(--bl-border);
  background: var(--bl-input-bg); color: var(--bl-fg); font: inherit; margin: 0;
}
button.account-row { cursor: pointer; }
button.account-row:hover { border-color: var(--bl-fg); }
.account-row.current { background: transparent; }
.account-row .who-text { display: grid; flex: 1; }
.account-row .small { flex: none; }
.divider { border-top: 1px solid var(--bl-border); margin: 18px 0; }
.small { font-size: 12px; color: var(--bl-muted); }
.health-list { margin: 12px 0 6px; border: 1px solid var(--bl-border); border-radius: 9px; overflow: hidden; }
.health-row { display: flex; flex-wrap: wrap; gap: 4px 12px; padding: 8px 10px; font-size: 12.5px; }
.health-row + .health-row { border-top: 1px solid var(--bl-border); }
.health-relay { flex: 1 1 100%; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; word-break: break-all; }
.health-cell.ok { color: var(--bl-muted); }
.health-cell.bad { color: var(--bl-danger); font-weight: 600; }
.health-note { flex: 1 1 100%; color: var(--bl-muted); font-size: 12px; word-break: break-word; }
.checkbox-row { display: flex; align-items: flex-start; gap: 8px; margin: 14px 0; font-size: 13px; }
.checkbox-row input { margin-top: 3px; }
.risk-list { margin: 8px 0 4px; padding-left: 18px; }
.risk-list li { margin: 6px 0; }
.notice .secondary { margin-top: 8px; }
.spinner {
  display: inline-block;
  width: 14px; height: 14px;
  border: 2px solid rgba(255,255,255,0.4);
  border-top-color: white;
  border-radius: 50%;
  animation: bl-spin 0.7s linear infinite;
  vertical-align: -2px;
  margin-right: 6px;
}
@keyframes bl-spin { to { transform: rotate(360deg); } }

/* nostrconnect QR (§LM5). The white backing and quiet zone are drawn inside
   the SVG itself -- scanners need them regardless of host theme -- so the
   wrapper only sizes and centers it. */
.qr-wrap {
  display: block;
  width: min(240px, 100%);
  margin: 14px auto;
}
.qr-wrap svg { display: block; width: 100%; height: auto; }

/* "Sign in using phone": the code is read across a room or typed on a phone, so it is large and spaced. */
.phone-code {
  margin: 4px 0 10px;
  text-align: center;
  font-size: 1.9rem;
  font-weight: 700;
  letter-spacing: .12em;
  font-variant-numeric: tabular-nums;
}
.phone-number { text-align: center; font-size: 1.1rem; margin: 0 0 10px; }
.phone-number strong { font-size: 1.6rem; margin-left: 6px; }
`
), he = "bc:config", et = /^nostr\+walletconnect:\/\//iu;
let C = null;
function tt(i) {
  if (!C) {
    try {
      localStorage.removeItem(he);
    } catch {
    }
    C = import("./bitlogin-shared-ofRSUP8f.js").then((e) => (e.init({
      appName: i,
      filters: ["nwc"],
      showBalance: !1,
      autoConnect: !1,
      persistConnection: !1,
      providerConfig: {
        nwc: {
          authorizationUrlOptions: {
            name: i,
            requestMethods: ["pay_invoice"]
          }
        }
      }
    }), e)).catch((e) => {
      throw C = null, e;
    });
  }
  return C;
}
function st(i) {
  const e = i instanceof Error ? i.message : String(i);
  return /closed|cancell?ed|dismissed|aborted/iu.test(e);
}
async function it(i) {
  const e = await tt(i);
  try {
    const t = await e.requestProvider(), s = e.getConnectorConfig()?.nwcUrl, n = t.client?.nostrWalletConnectUrl, r = typeof s == "string" ? s : typeof n == "string" ? n : "";
    if (!et.test(r.trim()))
      throw new Error("The wallet did not return an NWC connection. Try again or paste one manually.");
    return r.trim();
  } catch (t) {
    if (st(t)) return null;
    throw t;
  } finally {
    try {
      e.disconnect();
    } catch {
    }
    try {
      localStorage.removeItem(he);
    } catch {
    }
  }
}
function nt(i) {
  const e = [];
  return i.rollbackWarnings.length > 0 && e.push(
    `${i.rollbackWarnings.length} wallet record${i.rollbackWarnings.length === 1 ? " was" : "s were"} withheld because relays served an older version than this device previously accepted.`
  ), i.quorumMet || e.push(
    "Not enough vault relays answered. This connection list may be incomplete."
  ), i.truncated && e.push(
    "A relay returned the maximum record page. Some wallet connections may be missing."
  ), i.unreadable.length > 0 && e.push(
    `${i.unreadable.length} encrypted wallet record${i.unreadable.length === 1 ? " was" : "s were"} unreadable and omitted.`
  ), e;
}
const X = 140;
function K(i) {
  const e = i.replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/gu, " ").replace(/\s+/gu, " ").trim();
  return e.length > X ? `${e.slice(0, X - 1)}…` : e;
}
function rt(i) {
  return [
    "BitLogin private key backup",
    `Saved: ${i.createdAt.toISOString()}`,
    "",
    `Public key (npub): ${i.npub}`,
    `Private key (nsec): ${i.nsec}`,
    "",
    "Anyone with the private key controls this identity. Keep this file offline",
    "or in a password manager, and never send it to anyone.",
    "",
    "This key is the identity itself. If relays ever drop your BitLogin account,",
    "your recovery phrase alone cannot bring it back, but this key can: choose",
    '"Restore from an export file" under "More sign-in options" and pick this file,',
    'or paste the key under "Import a Nostr key", or use it in any Nostr app.',
    ""
  ].join(`
`);
}
const ee = "bitlogin-recovery-phrase.txt", A = "BITLOGIN RECOVERY PHRASE", de = "YOUR 12 WORDS, IN THIS ORDER", ot = (i) => i.normalize("NFKD").replace(/[^a-z]+/giu, " ").trim();
function at(i) {
  const e = i.indexOf(de);
  if (!i.trimStart().startsWith(A) || e < 0) return null;
  const t = [...i.slice(e).matchAll(/^[ \t]*(\d{1,2})\.[ \t]+([a-z]+)[ \t]*\r?$/gimu)].slice(0, 12);
  return t.length === 12 && t.every((s, n) => Number(s[1]) === n + 1) ? t.map((s) => s[2].toLowerCase()).join(" ") : null;
}
function lt({ phrase: i, npub: e, loginName: t, imported: s, savedOn: n }) {
  const r = (d) => String(d).padStart(2, "0"), a = t ? "if you forget your login name or password" : "if you lose your passkey", l = s ? [
    "Keep this file safe. These 12 words get you back into your",
    `BitLogin account ${a}.`,
    "Nobody can get them back for you, BitLogin included.",
    "",
    "You brought your own private key, and these words don't contain",
    "it. If every relay loses your account, only that private key",
    "brings it back. Keep it safe too."
  ] : [
    "Keep this file safe. These 12 words are the only way back into",
    `your BitLogin account ${a},`,
    "or if every relay loses your account. Nobody can get them back",
    "for you, BitLogin included."
  ];
  return [
    `${A} (your recovery seed)`,
    "",
    ...l,
    "",
    t ? `Login name:  ${t}` : "You sign in with:  a passkey",
    `Saved on:  ${n.getFullYear()}-${r(n.getMonth() + 1)}-${r(n.getDate())}`,
    "Public key:",
    e,
    "",
    "",
    de,
    "",
    ...i.split(" ").map((d, u) => `${String(u + 1).padStart(2)}. ${d}`),
    "",
    "",
    "TO GET YOUR ACCOUNT BACK",
    "",
    '1. Open https://bitlogin.network and press "My account".',
    '2. Press "Sign in", then "Forgot password?".',
    "3. Type or paste the 12 words in order.",
    "4. Choose a login name, and save the new password you are given.",
    "",
    "If every relay has lost your account, saved wallet connections",
    "don't come back. Sats in your BitLogin wallet come back only",
    "where relays still have their records, or where the mint that",
    "holds them can restore them.",
    "",
    "",
    "KEEP IT SAFE",
    "",
    "- Anyone who reads these words can take over your account.",
    "- Print this file, or keep it in a password manager or on a USB",
    "  stick. Don't leave the only copy in your Downloads folder.",
    "- Don't email it, and don't put it in a chat or a shared folder.",
    "- BitLogin will never ask you to send it to anyone.",
    "- This isn't a Bitcoin wallet's phrase. Don't type it into a",
    "  wallet app.",
    ""
  ].join(`\r
`);
}
const ct = "wss://relay.bitblocks.network", $ = (i) => i === ct, te = 4, ht = 2, R = (i) => $(i) ? "BitRelay" : i.replace(/^wss?:\/\//u, ""), W = (i) => i === 1 ? "1 relay keeps" : `${i} relays keep`, F = (i, e = () => !0) => Math.min(...["credential", "recovery"].map((t) => i.relays.filter((s) => e(s) && s[t] === "current").length));
function dt(i) {
  if (i.relays.every((c) => c.credential === "unreachable" && c.recovery === "unreachable"))
    return { level: "unknown", headline: "No relay answered.", detail: "That says nothing about your account. Check your connection, then try again." };
  if (i.credentialCurrentCount === 0 && i.relays.some((c) => c.credential === "newer"))
    return { level: "stale", headline: "This device is out of date.", detail: "Your password was probably changed on another device. Log out here, and sign in with the new one." };
  const e = (c) => (i.added ?? []).includes(c.relayUrl), t = F(i);
  if (F(i, (c) => !e(c)) === 0) {
    const c = i.relays.filter((w) => !e(w));
    if (c.filter((w) => w.credential !== "unreachable" && w.recovery !== "unreachable").length < Math.ceil(c.length / 2)) return { level: "unknown", headline: "Too few relays answered.", detail: "It isn't known yet whether your account is kept. Check your connection, then try again." };
    const h = "Your account needs sending again.";
    if (t > 0) return { level: "gone", headline: h, detail: "Only relays of your own have every copy, and a new device doesn't look there. Send it to the others now." };
    const p = (w) => c.some((N) => N[w] === "current"), m = p("credential") ? "your recovery phrase" : p("recovery") ? "your password" : "your password or your recovery phrase";
    return { level: "gone", headline: h, detail: `No relay that answered has every copy, so a new device can't find your account with ${m}. This device still has it. Send it now.` };
  }
  const s = F(i, (c) => !$(c.relayUrl) && !e(c));
  if (s >= te) return { level: "safe", headline: "Your account is safe.", detail: `${W(t)} a copy.` };
  const n = (c) => c.credential === "current" && c.recovery === "current", r = i.relays.some((c) => $(c.relayUrl) && n(c)), a = i.relays.filter((c) => e(c) && n(c)).length, l = [...r ? ["BitRelay"] : [], ...a > 0 ? [`${a} of your own`] : []], d = t > s && l.length > 0 ? `, ${l.join(" and ")} among them` : "", u = l.length > 1 ? "those" : a > 0 ? "your own" : "BitRelay";
  return s >= ht ? { level: "thin", headline: "Kept, but thinly.", detail: `${W(t)} a copy${d}. ${te} or more besides ${u} is safe.` } : { level: "danger", headline: "Too few relays keep your account.", detail: `Only ${W(t)} a copy${d}. Send it to more of them now.` };
}
const ut = (i) => new Date(i * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
function pt(i) {
  const e = "We suggest you stop using it.";
  return i.why === "loses" ? `Took it twice, but didn't keep it. ${e}` : i.why === "refuses" ? `Won't take your account. ${e}` : `${i.since ? `Hasn't answered since ${ut(i.since)}` : `Didn't answer on ${i.days ?? 3} different days`}. ${e}`;
}
const ue = (i) => !i.ok && !/^(timeout|no reply|held back|WebSocket|Timed out|Not )/u.test(i.message);
function yt(i, e, t) {
  if (i.credential === "unreachable" && i.recovery === "unreachable") return "Didn't answer just now.";
  const s = ["credential", "recovery"].filter((l) => i[l] !== "current");
  if (s.length === 0) return "Keeps both copies";
  if (e && [e.credential, e.recovery].some(ue)) return "Won't take your account.";
  if (t > 0) return "Took it, but didn't keep it.";
  const r = { credential: "sign-in copy", recovery: "recovery copy" };
  if (s.some((l) => i[l] === "newer" || i[l] === "older")) return "Has a different copy";
  if (s.length === 2 && s.every((l) => i[l] === "missing")) return "Has no copy";
  const [a] = s.filter((l) => i[l] === "missing");
  return a ? `Has no ${r[a]}` : `Didn't answer about your ${r[s[0]]}`;
}
function gt(i, e, t) {
  const s = new Map(i);
  for (const n of e) {
    const r = t.relays.find((a) => a.relayUrl === n.relayUrl);
    r && ["credential", "recovery"].some((a) => n[a].ok && r[a] === "missing") && s.set(n.relayUrl, (s.get(n.relayUrl) ?? 0) + 1);
  }
  return s;
}
function se(i, e, t = /* @__PURE__ */ new Map()) {
  const s = { keeping: [], missing: [], notWorking: [], later: [] }, n = { current: "there", newer: "a newer one there", older: "an older one there", missing: "not there", unreachable: "no answer" };
  for (const r of i.relays) {
    const a = e?.find((p) => p.relayUrl === r.relayUrl), l = r.credential === "current" && r.recovery === "current", d = t.get(r.relayUrl) ?? 0, u = l ? void 0 : i.advice[r.relayUrl] ?? (d >= 2 ? { why: "loses" } : void 0), c = {
      url: r.relayUrl,
      name: R(r.relayUrl),
      says: u ? pt(u) : yt(r, a, d),
      advised: !!u,
      technical: [
        r.relayUrl,
        `Sign-in copy: ${n[r.credential]}. Recovery copy: ${n[r.recovery]}.`,
        ...r.error ? [K(r.error)] : [],
        ...a ? [...new Set([a.credential, a.recovery].filter((p) => !p.ok && p.message).map((p) => K(p.message)))] : [],
        ...u?.why === "refuses" && !a ? [K(u.said) || "It gave no reason."] : []
      ]
    }, b = r.credential === "unreachable" && r.recovery === "unreachable", h = $(r.relayUrl) && !b && a !== void 0 && [a.credential, a.recovery].some(ue);
    (l ? s.keeping : h ? s.later : u || b ? s.notWorking : s.missing).push(c);
  }
  for (const r of Object.values(s)) r.sort((a, l) => Number($(l.url)) - Number($(a.url)));
  return s;
}
function ie(i) {
  const e = i.notWorking.filter((s) => s.advised).map((s) => s.url), t = i.missing.map((s) => s.url);
  return e.length > 0 && t.length > 0 ? { stop: e, send: t, words: `Tidy up: stop using ${e.length}, send to ${t.length}` } : null;
}
function ft(i, e) {
  const t = e.relays.filter((s) => i.includes(s.relayUrl) && s.credential === "current" && s.recovery === "current").length;
  return i.length === 1 ? t === 1 ? `Sent. ${R(i[0])} keeps it now.` : `Sent, but ${R(i[0])} doesn't keep it.` : t === i.length ? `Sent. All ${t} keep it now.` : `Sent your account to ${i.length}. ${t} of them ${t === 1 ? "keeps" : "keep"} it now.`;
}
class E extends Error {
  constructor(e, t) {
    super(`The active signer (${t}) does not support ${e}.`), this.name = "SignerUnsupportedError";
  }
}
class bt extends Error {
  constructor(e, t) {
    super(
      `The signer did not answer ${e} within ${Math.round(t / 1e3)}s. It may be waiting for your approval in another window, or unavailable -- check your signer and try again.`
    ), this.name = "SignerTimeoutError";
  }
}
function ne(i = window) {
  const e = i.nostr;
  return !e || typeof e != "object" || e._bitlogin === !0 || typeof e.getPublicKey != "function" || typeof e.signEvent != "function" ? null : e;
}
const wt = 12e4;
function x(i, e, t) {
  return new Promise((s, n) => {
    const r = setTimeout(() => n(new bt(e, t)), t);
    i.then(
      (a) => {
        clearTimeout(r), s(a);
      },
      (a) => {
        clearTimeout(r), n(a);
      }
    );
  });
}
class mt {
  method = "nip07";
  capabilities;
  provider;
  timeoutMs;
  constructor(e, t = {}) {
    this.provider = e, this.timeoutMs = t.timeoutMs ?? wt, this.capabilities = {
      nip44: typeof e.nip44?.encrypt == "function" && typeof e.nip44?.decrypt == "function",
      nip04: typeof e.nip04?.encrypt == "function" && typeof e.nip04?.decrypt == "function",
      getRelays: typeof e.getRelays == "function"
    };
  }
  /** Identity this extension reported; later signEvent results must come
   *  from it -- a multi-profile extension switching accounts mid-session
   *  must surface as an error, not as silently mixed authorship. */
  knownPublicKey = null;
  async getPublicKey() {
    const e = await x(this.provider.getPublicKey(), "getPublicKey", this.timeoutMs), t = typeof e == "string" ? e.toLowerCase() : "";
    if (!/^[0-9a-f]{64}$/.test(t))
      throw new Error("The extension returned an invalid public key (expected 64 hex characters).");
    return this.knownPublicKey = t, t;
  }
  async signEvent(e) {
    const t = {
      kind: e.kind,
      content: e.content,
      tags: e.tags ?? [],
      created_at: e.created_at ?? Math.floor(Date.now() / 1e3)
    }, s = await x(this.provider.signEvent(t), "signEvent", this.timeoutMs);
    if (!$e(s))
      throw new Error("The extension returned an event that does not verify.");
    if (this.knownPublicKey && s.pubkey !== this.knownPublicKey)
      throw new Error("The extension signed with a different identity than this session's.");
    if (s.kind !== t.kind || s.content !== t.content || s.created_at !== t.created_at || JSON.stringify(s.tags) !== JSON.stringify(t.tags))
      throw new Error("The extension returned a different event than the one requested.");
    return s;
  }
  async nip44Encrypt(e, t) {
    if (!this.capabilities.nip44) throw new E("nip44.encrypt", this.method);
    return x(this.provider.nip44.encrypt(e, t), "nip44.encrypt", this.timeoutMs);
  }
  async nip44Decrypt(e, t) {
    if (!this.capabilities.nip44) throw new E("nip44.decrypt", this.method);
    return x(this.provider.nip44.decrypt(e, t), "nip44.decrypt", this.timeoutMs);
  }
  async nip04Encrypt(e, t) {
    if (!this.capabilities.nip04) throw new E("nip04.encrypt", this.method);
    return x(this.provider.nip04.encrypt(e, t), "nip04.encrypt", this.timeoutMs);
  }
  async nip04Decrypt(e, t) {
    if (!this.capabilities.nip04) throw new E("nip04.decrypt", this.method);
    return x(this.provider.nip04.decrypt(e, t), "nip04.decrypt", this.timeoutMs);
  }
}
class vt {
  constructor(e, t) {
    this.worker = e, this.userPubkey = t;
  }
  method = "nip46";
  /** The NIP-46 RPC surface always carries all four encryption calls; whether a
   *  particular signer approves them is a per-request policy decision that
   *  surfaces as its error, not a missing capability. */
  capabilities = { nip44: !0, nip04: !0, getRelays: !1 };
  getPublicKey() {
    return Promise.resolve(this.userPubkey);
  }
  signEvent(e) {
    return this.worker.nip46SignEvent({
      kind: e.kind,
      content: e.content,
      tags: e.tags,
      created_at: e.created_at
    });
  }
  async nip44Encrypt(e, t) {
    return (await this.worker.nip46Nip44Encrypt({ peerPublicKey: e, plaintext: t })).ciphertext;
  }
  async nip44Decrypt(e, t) {
    return (await this.worker.nip46Nip44Decrypt({ peerPublicKey: e, payload: t })).plaintext;
  }
  async nip04Encrypt(e, t) {
    return (await this.worker.nip46Nip04Encrypt({ peerPublicKey: e, plaintext: t })).ciphertext;
  }
  async nip04Decrypt(e, t) {
    return (await this.worker.nip46Nip04Decrypt({ peerPublicKey: e, payload: t })).plaintext;
  }
}
let D, pe, kt = 0, H, z, xt = 0;
function ye(i, e) {
  const t = new URL([".", i].join("/"), import.meta.url);
  return t.searchParams.set("retry", String(e)), t.href;
}
function ge() {
  const i = kt++;
  return D ??= (i === 0 ? import("./bitlogin-passphrase.js") : import(
    /* @vite-ignore */
    ye("bitlogin-passphrase.js", i)
  )).then(
    (e) => pe = e,
    (e) => {
      throw D = void 0, e;
    }
  ), D;
}
function fe() {
  const i = xt++;
  return H ??= (i === 0 ? import("./bitlogin-qr.js") : import(
    /* @vite-ignore */
    ye("bitlogin-qr.js", i)
  )).then(
    (e) => z = e,
    (e) => {
      throw H = void 0, e;
    }
  ), H;
}
async function St() {
  return (pe ?? await ge()).generatePassphrase().secret;
}
function re(i, e, t) {
  return z ? z.renderQrSvg(i, e) : (fe().then(t, () => {
  }), null);
}
let oe = !1;
function $t() {
  if (oe) return;
  oe = !0;
  const i = typeof requestIdleCallback == "function" ? (t) => void requestIdleCallback(t, { timeout: 3e3 }) : (t) => void setTimeout(t, 200);
  (typeof requestAnimationFrame == "function" ? (t) => requestAnimationFrame(() => setTimeout(t, 0)) : (t) => setTimeout(t, 0))(
    () => i(() => {
      ge().catch(() => {
      }), fe().catch(() => {
      });
    })
  );
}
let L = null;
function Rt(i, e) {
  L = { owner: i, info: e };
}
function P(i) {
  L?.owner === i && (L = null);
}
function ae() {
  return L ? { ...L.info } : null;
}
const Y = {
  /** A file larger than this is not read. An export is a few kilobytes. */
  bytes: 2e6
};
function Pt(i) {
  const e = be(i);
  return e.kind === "phrase" ? { phrase: e.phrase } : e.kind === "recovery-export" ? { why: "That is your recovery export file. Choose it further down this page, and type your 12 words here." } : e.kind === "key" ? { why: `That is your private key's file. Go back, open "More sign-in options", and choose it under "Restore from an export file".` } : typeof i == "string" && i.trimStart().startsWith(A) ? { why: "The 12 words in that file can't be read as they were written. Open it, and type them here." } : { why: "That isn't your recovery phrase's file. BitLogin saves it as bitlogin-recovery-phrase.txt." };
}
const Lt = /nsec1[023456789acdefghjklmnpqrstuvwxyz]{58}(?![023456789acdefghjklmnpqrstuvwxyz])/gu;
function be(i) {
  if (typeof i != "string" || i.length === 0) return { kind: "unknown", why: "The file is empty." };
  if (i.length > Y.bytes) return { kind: "unknown", why: "The file is too large to be a BitLogin export." };
  const e = i.trim();
  if (e.startsWith("{"))
    try {
      return { kind: "recovery-export", file: ce(JSON.parse(e)) };
    } catch (s) {
      return { kind: "unknown", why: `It looks like a recovery export, but it can't be read: ${s instanceof Error ? s.message : String(s)}` };
    }
  if (e.startsWith(A)) {
    const s = at(e);
    return s ? { kind: "phrase", phrase: s } : { kind: "unknown", why: `This is your recovery phrase's file, but its 12 words can't be read as they were written. Open it, and type them under "Forgot password?".` };
  }
  const t = [...new Set(e.match(Lt) ?? [])];
  return t.length === 1 ? { kind: "key", key: t[0] } : t.length > 1 ? { kind: "unknown", why: 'The file holds more than one private key. Paste the one you mean under "Import a Nostr key".' } : { kind: "unknown", why: `This is not a file BitLogin's "Export identity" made: it holds neither a recovery export nor a private key.` };
}
const Nt = 50, Ct = 2e3;
function Et(i, e) {
  let t = !1, s = null, n;
  const r = () => {
    t = !1;
    const h = s;
    s = null, h?.();
  }, a = (h) => {
    clearTimeout(n), n = setTimeout(r, h);
  }, l = () => {
    t = !0, a(Ct);
  }, d = () => {
    t && a(Nt);
  }, u = (h) => h.key === " " && !h.repeat, c = (h) => {
    u(h) && l();
  }, b = (h) => {
    u(h) && d();
  };
  return i.addEventListener("pointerdown", l), i.addEventListener("keydown", c), e.addEventListener("keyup", b, !0), e.addEventListener("pointerup", d, !0), e.addEventListener("pointercancel", d, !0), {
    redraw: (h) => {
      t ? s = h : h();
    },
    stop: () => {
      clearTimeout(n), t = !1, s = null, i.removeEventListener("pointerdown", l), i.removeEventListener("keydown", c), e.removeEventListener("keyup", b, !0), e.removeEventListener("pointerup", d, !0), e.removeEventListener("pointercancel", d, !0);
    }
  };
}
function Qt(i, e) {
  const t = i.activeElement, { action: s, pubkey: n } = t?.dataset ?? {};
  if (e(), !s) return;
  Array.from(i.querySelectorAll("[data-action]")).find((a) => a.dataset.action === s && a.dataset.pubkey === n)?.focus({ preventScroll: !0 });
}
const Q = (i) => {
  const e = Me(typeof navigator > "u" ? "" : navigator.userAgent);
  return e ? `${i} ${e}` : i;
}, At = (i) => ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][i] ?? String(i), le = (i) => {
  const e = i.map((s) => s.name), t = e.length > 4 ? [...e.slice(0, 3), `${e.length - 3} others`] : e;
  return t.length < 2 ? t[0] ?? "" : `${t.slice(0, -1).join(", ")} and ${t.at(-1)}`;
}, q = 1e3, Tt = 500, Bt = 300, S = {
  extension: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M6.5 6.7h.01"/><path d="M9.3 6.7h.01"/></svg>',
  remote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3"/><path d="M21 14v0.01"/><path d="M14 21h0.01"/><path d="M17.5 17.5L21 21"/></svg>',
  importKey: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H21"/><path d="M18 12v3.2"/><path d="M14.8 12v2.2"/></svg>',
  recover: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5v5h5"/><path d="M4.2 14a8 8 0 1 0 1.9-8.3L2.5 10"/></svg>',
  passkey: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5c-3 0-5.5 2.4-5.5 5.4v2.3c0 3.4-.7 5.3-1.6 6.8"/><path d="M12 7.2a2.9 2.9 0 0 0-2.9 2.9v2.1c0 2.6-.5 4.6-1.3 6.3"/><path d="M12 10.5v2.2c0 2.7-.4 4.9-1.1 6.8"/><path d="M15 9.6c.3.7.4 1.5.4 2.4 0 2.9-.3 5.3-.9 7.3"/><path d="M17.5 8.9c.6 3.4.4 7.1-.4 10.2"/></svg>'
}, It = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>', Ot = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
function Mt() {
  const i = window.nswp;
  if (typeof i?.cancelScan == "function")
    try {
      i.cancelScan.call(i);
    } catch {
    }
}
class _ extends HTMLElement {
  root;
  worker;
  vaultRelayUrls = [];
  discoveryRelayUrls = [];
  installedProvider = null;
  screen = "welcome";
  busy = !1;
  /** Sign out was pressed, and the worker hasn't answered yet. */
  signingOut = !1;
  /**
   * The sites the page knows were allowed from this browser as this account, given by BitLogin's own pages. Signing out
   * ends what this storage keeps; what it can't reach is asked about first. Absent on any other page.
   */
  signOutSites = null;
  /** The sites being asked about, or told, and since when the question is on screen. */
  leftSites = [];
  leftSaidAt = 0;
  leftTold = "waiting";
  /** The host waits for this before it lets the panel go: the person has read how it went. */
  leftRead = null;
  /** Signing out waits for a payment under way in this browser, in any of BitLogin's pages (paymentGate.ts). */
  finishingPayment = !1;
  /** Another account was chosen while a payment is going: it is finished first. */
  switchWaits = !1;
  /** The page asked for the lock's screen before the kept sign-in was taken up. */
  lockWanted = !1;
  /** "Lock now" pressed during a payment: asked whether to wait for it, then waiting. */
  lockAsks = "";
  presses = null;
  errorMessage;
  /**
   * The relays that may hold the account didn't all answer (RelaysSlowError, 2026-11-26): the words, the same press
   * again, and where a path has one, its other way as a second, plainly worded press. Never the automatic next screen.
   */
  relaysSlow = null;
  /** Show the relays-slow screen for this error, where it is one. True where it was. */
  slowRelays(e, t, s) {
    return !(e instanceof Error) || e.name !== "RelaysSlowError" ? !1 : (this.relaysSlow = { message: e.message, retry: t, ...s ? { anyway: s } : {} }, this.busy = !1, this.goto("relays-slow"), !0);
  }
  /** Welcome-screen disclosure for non-primary sign-in paths; survives
   *  re-renders so an open menu doesn't snap shut on an error render. */
  moreOptionsOpen = !1;
  /**
   * "Sign in using phone" (NSWP docs/backlog/phone-sign-in-reliable.md; the owner, 2026-12-15): offered only where
   * BitLogin's own account page asks for it (`phone-sign-in`), at one of BitLogin's own addresses, as the phone's
   * /pair/ takes codes only from those. The same words as the kit's menu row, so it reads as one feature.
   */
  get phoneHere() {
    return this.hasAttribute("phone-sign-in") && M(location.origin);
  }
  /** In a headset (a headset's browser, or one that says it can run VR), the phone is the first way offered. */
  phoneFirst = typeof navigator < "u" && je(navigator.userAgent);
  /** The code this page shows for the phone, its QR's address, and the number the phone asks, once it asks. */
  phoneOffer = null;
  /** The scan press is up (docs/phone-shows-the-code.md Q2), and nothing is under way. */
  phoneScanReady = !1;
  /** The browser's scan is open: said as a scan, never as making a code (2026-12-16). */
  phoneScanning = !1;
  /** Nothing read after SCAN_NUDGE_MS: the typed code is offered first. */
  phoneScanSlow = !1;
  phoneSlowTimer = null;
  /** A scan that read nothing opens "Other ways", so the typed code is one press away, in view (2026-12-16). */
  phoneOtherOpen = !1;
  /** The person asked for the typed code instead of the scan, on this screen. */
  phoneTyped = !1;
  phoneSaid = "";
  phoneTimer = null;
  /** Each start of the phone's code: an older one's answer is never taken once another has begun. */
  phoneRun = 0;
  /**
   * `start="sign-in"` (2026-12-10, BitLogin's window as a panel in a headset): open at the password form, its first
   * field focused, where nobody is signed in and no account is kept here; offer a passkey only where the platform says
   * one can be used (a Quest has no Google Play services). Without the attribute nothing changes.
   */
  get startAtSignIn() {
    return this.getAttribute("start") === "sign-in";
  }
  /** Whether the platform says a passkey can be used here, once asked: null until then. Asked only with `start`. */
  passkeyHere = null;
  loginName = "";
  generatedCredential = "";
  savedCheckbox = !1;
  recoveryPhrase = "";
  confirmSlots = [];
  /** The phrase just made is a passkey account's: its file names the passkey, not a login name. */
  phraseOfPasskey = !1;
  /** When the phrase was last saved as a file, on this page's clock, or null. Whether it arrived, no page can know. */
  phraseFileAt = null;
  /** The step is shown again: its page was closed before the words were saved. */
  phraseAgain = !1;
  /** Shown again to somebody who has just proved who they are, not merely opened a page. */
  phraseProved = !0;
  /** The step's last press was taken, and the worker hasn't answered yet. */
  phraseDone = !1;
  /** Locked, with an account behind it whose 12 words aren't saved: signing out would lose them, so it is asked twice. */
  lockedWords = !1;
  /** When signing out with words unsaved was asked, and what it loses said; null where it wasn't. The next press does it. */
  leaveSaidAt = null;
  /** Lets go of the file's words, held for the browser to save. */
  dropPhraseFile = null;
  // Import flow (§SF10). importKey holds the pasted nsec/hex only until registration completes.
  importKey = "";
  /** The family whose guest account this sign-up secures (docs/guest-accounts.md G6), or "". */
  guestFamily = "";
  /** The sign-up under way is for a headset's guest, from the phrase it sealed to this phone. */
  pairedGuest = !1;
  importPreviewNpub = "";
  /** The user ticked that they read how an imported key is kept (on relays, encrypted) before going on. */
  importAck = !1;
  recoverPhraseInput = "";
  recoveredPreview = null;
  newCredentialAfterRecovery = "";
  // Optional recovery-export-file fallback (§19.5) for when live relays can't be reached.
  // Never a substitute for the phrase -- the file never contains it or any phrase-derived key.
  offlineExportFile = null;
  offlineExportFileNotice;
  session = null;
  /**
   * The signed-in account's own signed profile (kind 0), as the worker fetched and checked it: so the signed-in
   * view can show a name and a picture, and one account is not mistaken for another. Kept with the key it is
   * for, and shown only for that key. Null until relays answer, and where there is none.
   */
  profile = null;
  profileAsked = "";
  /** The accounts kept signed in on this device (docs/account-switching.md), as the worker lists them. */
  accounts = [];
  /** An account that was chosen while the lock was locked: switched to once it is open. */
  pendingSwitch = "";
  // ---- Alternative-method sessions (docs/login-methods.md §LM4, §LM5, §LM7) ----
  // `pending*` state holds a candidate between "the signer answered" and the user
  // confirming that npub is theirs; only `altSigner` routes the public API. Thin by
  // design: no capsule, no vault, no persistence -- a reload simply signs the user
  // out, and the signer is asked again next visit.
  pendingExtensionSigner = null;
  altSigner = null;
  extensionPreviewNpub = "";
  extensionPreviewPubkey = "";
  // NIP-46 connect flow (§LM5). The QR/copyable nostrconnect URI, the signer's
  // interactive-approval URL if one arrives mid-connect, and the confirmed-but-
  // not-yet-adopted user identity.
  bunkerConnectUri = "";
  bunkerAuthUrl = "";
  pendingBunker = null;
  // ---- Passkey rail (docs/passkey-login.md) ----
  // Zero registration, zero servers: a PRF-capable passkey deterministically
  // derives this site's login name + password (a frozen contract, see
  // passkey.ts), and the ordinary password flows do everything else.
  // `pendingPasskey` holds the derived credential between "the ceremony
  // succeeded" and the new user's fresh-vs-import choice. `passkeySession`
  // marks the standing for dashboard labeling. There is deliberately NO
  // deferred-phrase state: passkey registration runs the recovery ceremony
  // before granting the session (see runPasskeyRegistration).
  pendingPasskey = null;
  passkeySession = !1;
  sessionWarnings = [];
  lastSignedEventJson = "";
  exportedNsec = "";
  /**
   * When the person last proved who they are in this widget: a sign-in, or the lock opened. Not a session taken
   * up from what the browser kept, and not a switch between kept accounts. Where the page asks for it
   * (`fresh-secrets`: BitLogin's panel, sign-in-window.md §SW19.4), the private key is shown only within five
   * minutes of that, so someone who finds the panel open cannot simply read it off.
   */
  provedAt = 0;
  takingUpKept = !1;
  revealNeedsProof = !1;
  changePasswordNewCredential = "";
  /** The login name on the password form. Known only since a sign-in on this page: it isn't kept, so it can be typed. */
  changePasswordName = "";
  /**
   * The screen whose new password couldn't be made: the wordlist didn't load (offline before the service worker had
   * it, or a fetch that failed). That screen says so and offers to try again; nothing already done is undone.
   */
  credentialUnmade = null;
  // Imported keys only (spec §15.7): a generated identity is derived from the
  // recovery phrase, so the phrase alone rebuilds it. An imported key is not,
  // so its phrase only works while a relay or a recovery export still holds
  // the capsule. Registration of an imported key therefore shows the private
  // key and requires it to be acknowledged as saved before the session exists.
  keySavedCheckbox = !1;
  registeredByImport = !1;
  /** The BitLogin allowance on BitRelay (docs/bitrelay-enroll.md), for the account shown: only on BitLogin's own
   *  account page, top-level, for a BitLogin account. Never in a frame, a world, or a site's copy of this widget. */
  bitrelay = null;
  bitrelayFor() {
    const e = this.session;
    let t = !1;
    try {
      const s = !Re.includes(location.origin);
      t = window.top === window && M(location.origin) && (!s || window.bitloginBitrelayStandIn === !0);
    } catch {
      t = !1;
    }
    if (!e || e.method !== "bitlogin" || !e.accountId || !t) return this.bitrelay = null;
    if (this.bitrelay?.pubkey !== e.publicKey) {
      this.bitrelay = new ve(e.publicKey, {
        call: (n) => this.worker.bitrelayCall(n),
        memory: (n) => this.worker.bitrelayMemory(n ? { memory: n } : {}),
        now: () => Date.now(),
        changed: () => {
          this.renderBehind("dashboard");
        }
      });
      const s = this.bitrelay;
      queueMicrotask(() => void s.check());
    }
    return this.bitrelay;
  }
  /** The capsule's own record (spec §12.1) of whether the recovery phrase
   *  alone rebuilds this identity. False for imported, pre-v0.7 and unknown,
   *  which is the safe default: those are told to keep their private key. */
  phraseRebuildsIdentity = !1;
  // Rebuild from phrase (spec §17.6): the identity this phrase derives, shown
  // for the user to confirm when no relay holds the account any more.
  rebuildPreview = null;
  recoveredByRebuild = !1;
  // Replica health panel (§24.4): null while a check is running or has failed.
  replicaHealth = null;
  /** What the page is doing, in words shown beside the spinner; null when nothing. */
  replicaHealthBusy = null;
  /** The public list of relays, once asked for (docs/relays.md). */
  publicRelayList = null;
  relayTyped = "";
  replicaRepairNote = "";
  /** Each relay's reply to the last re-send, so a refusal can be shown in the
   *  relay's own words. Cleared whenever a fresh check starts. */
  replicaRepairReplies = null;
  /** How often in this visit a relay took a copy and didn't have it afterwards. */
  relaysNotKept = /* @__PURE__ */ new Map();
  relaysNotKeptOf = "";
  // Brief animated brass-seal stamp (matching the widget's own brand mark) shown once over
  // the destination screen right after a real security-relevant success -- see flashSuccess().
  pendingSuccessLabel = null;
  successDismissTimer = null;
  // Rollback confirmation (§16.2 step 6). A RollbackDetectedError from either login or
  // password-change means this device has already seen a newer credential generation than the
  // one just read -- most likely a rotated-away password being replayed from a relay that never
  // processed its tombstone. Rather than a passive dashboard banner shown after the fact (which
  // let an old, "revoked" password fully unlock a session), this blocks BEFORE claiming the
  // signer or dispatching bitlogin-login, and requires an explicit second step to proceed.
  pendingRollback = null;
  rollbackMessage = "";
  // ---- Connection Vault request flow (vault-ux.md §2-§4, reveal mode) ----
  // stage "auth": waiting for the user to sign in first; the goto("dashboard")
  // hook resumes the request exactly once. stage "active": the vault screens
  // own navigation until finishVaultRequest() settles the promise.
  vaultRequest = null;
  vaultCandidate = null;
  /** True when the account cannot store the connection (no vault root); the
   *  flow still hands the URI to the app, labeled as unsaved. */
  vaultUnsaved = !1;
  vaultUnsavedReason;
  vaultConnections = null;
  vaultIntegrityWarnings = [];
  /** offerNwcConnection state: the app already holds this URI; the only
   *  question on screen is whether a copy enters the user's vault. */
  /** Claimed synchronously by offerNwcConnection before any await (see there). */
  offerInFlight = !1;
  vaultOffer = null;
  constructor() {
    super(), this.root = this.attachShadow({ mode: "open" });
    const e = new CSSStyleSheet();
    e.replaceSync(Xe), this.root.adoptedStyleSheets = [e], this.worker = new Ue(), this.worker.onSignedOut = () => {
      if (!(!this.session || this.altSigner)) {
        if (this.busy) return void (this.clearedPending = !0);
        this.applyCleared();
      }
    }, this.worker.onTakenBack = () => this.applyTakenBack("ended"), this.worker.onLocked = () => {
      !this.session || this.altSigner || this.worker.lockStatus().then((t) => {
        this.lock = t, t.locked && this.showLocked();
      }, () => {
      });
    }, this.worker.onNotification = (t) => {
      t.notify === "nip46-auth-url" && (this.bunkerAuthUrl = t.url, this.render());
    };
  }
  connectedCallback() {
    const e = Je(this);
    if (this.vaultRelayUrls = e.vaultRelayUrls ?? [], this.discoveryRelayUrls = e.discoveryRelayUrls ?? [], this.worker.configure({ vaultRelayUrls: this.vaultRelayUrls, discoveryRelayUrls: this.discoveryRelayUrls, ...G() ? { ownPage: !0 } : {}, ...this.hasAttribute("data-quiet-copies") ? { quietCopies: !0 } : {} }).then(() => this.tryRestoreSession()), this.phoneHere && !this.phoneFirst && navigator.xr?.isSessionSupported?.("immersive-vr").then(
      (s) => {
        s && !this.phoneFirst && (this.phoneFirst = !0, this.renderBehind("welcome", "login"));
      },
      () => {
      }
    ), this.presses?.stop(), this.presses = Et(this.root, window), this.root.addEventListener("click", (t) => this.onClick(t)), this.root.addEventListener("submit", (t) => this.onSubmit(t)), this.root.addEventListener("change", (t) => void this.onFileChange(t)), this.root.addEventListener("input", (t) => this.keepGeneratedPassword(t)), this.lockWatch = setInterval(() => void this.noticeLocked(), 3e4), this.render(), this.startAtSignIn && this.askPasskeyHere(), $t(), this.installedProvider = Ge(this, () => this.vaultRelayUrls), !window.nostr)
      try {
        window.nostr = this.installedProvider;
      } catch {
      }
  }
  disconnectedCallback() {
    this.presses?.stop(), this.presses = null, this.stopPhone(), this.sayCode(!1), this.lockWatch !== null && clearInterval(this.lockWatch), this.lockWatch = null, this.stopTakeBackChecks(), this.successDismissTimer !== null && clearTimeout(this.successDismissTimer), this.successDismissTimer = null, this.pendingSuccessLabel = null;
    const e = !!(this.session || this.altSigner);
    P(this), this.releaseSigner(), e && console.error(
      `[BitLogin] <bitlogin-auth> was removed from the DOM while a session was active. Its crypto worker is now torn down, so later signEvent/getPublicKey calls will reject. If this was an incidental re-render, mount the element in a stable container your re-renders don't replace; see the BitLogin README, "Integration gotcha".`
    ), this.worker.terminate(
      "BitLogin's <bitlogin-auth> element was removed from the DOM, tearing down its signer. Re-mount the widget or reload the page to sign in again."
    );
  }
  // ---- Public API mirroring window.nostr, scoped to this element instance ----
  // Routed through the active signer: the worker for BitLogin-account sessions (as
  // always), the extension's provider for a NIP-07 session (§LM3). Hosts holding a
  // reference to this element get the right backend either way.
  async getPublicKey() {
    return this.altSigner ? this.altSigner.getPublicKey() : (await this.worker.getPublicKey()).publicKey;
  }
  async signEvent(e) {
    return this.altSigner ? this.altSigner.signEvent(e) : this.worker.signEvent(e);
  }
  /**
   * Element-scoped NIP-44 encryption, matching getPublicKey/signEvent above. A host page
   * embedding multiple signing methods (its own extension detection, another widget) should
   * prefer this over reaching through `window.nostr.nip44` -- window.nostr is a single global
   * slot that whichever provider signed in last currently owns, so a host holding a direct
   * reference to ITS OWN `<bitlogin-auth>` element can talk to it deterministically instead of
   * racing other providers for that slot.
   */
  async nip44Encrypt(e, t) {
    return this.altSigner ? this.altSigner.nip44Encrypt(e, t) : (await this.worker.nip44Encrypt({ peerPublicKey: e, plaintext: t })).ciphertext;
  }
  async nip44Decrypt(e, t) {
    return this.altSigner ? this.altSigner.nip44Decrypt(e, t) : (await this.worker.nip44Decrypt({ peerPublicKey: e, payload: t })).plaintext;
  }
  /**
   * Legacy relative to nip44Encrypt/nip44Decrypt above, but still what a real NIP-07
   * extension exposes as window.nostr.nip04 -- implemented for drop-in parity with sites
   * (or their older DM code paths) that still expect NIP-04 rather than NIP-44.
   */
  async nip04Encrypt(e, t) {
    return this.altSigner ? this.altSigner.nip04Encrypt(e, t) : (await this.worker.nip04Encrypt({ peerPublicKey: e, plaintext: t })).ciphertext;
  }
  async nip04Decrypt(e, t) {
    return this.altSigner ? this.altSigner.nip04Decrypt(e, t) : (await this.worker.nip04Decrypt({ peerPublicKey: e, payload: t })).plaintext;
  }
  /**
   * Secure this browser's guest account for a family (docs/guest-accounts.md G6): the ordinary sign-up, a login
   * name, a generated password and the recovery phrase, made from the guest's own phrase, so the account keeps the
   * key every world already knows. For BitLogin's own panel only: the worker refuses where no guest is kept.
   */
  /**
   * Secure a headset's guest on this phone ("Create an account using Phone"): the same sign-up, made from the phrase
   * the headset sealed to this phone, which the worker kept. For BitLogin's own /pair page only: the worker refuses
   * where no such phrase is waiting.
   */
  securePaired() {
    this.pairedGuest = !0, this.guestFamily = "", this.importKey = "", this.errorMessage = "", this.goto("create-name");
  }
  secureGuest(e) {
    this.pairedGuest = !1, this.guestFamily = e, this.importKey = "", this.errorMessage = "", this.goto("create-name");
  }
  /** The screen where the lock is turned on, for a page that offers it: at once, or when the kept sign-in is taken up. */
  showLock() {
    this.lockNote = "", this.session && !this.altSigner ? this.goto("lock-settings") : this.lockWanted = !0;
  }
  signingOutWords() {
    return this.finishingPayment ? "Finishing your payment, then signing you out." : "Signing out…";
  }
  async logout() {
    if (this.altSigner) {
      this.altSigner.method === "nip46" && this.worker.nip46Disconnect(), this.altSigner = null, this.session = null, this.passkeySession = !1, this.phraseRebuildsIdentity = !1, P(this), this.releaseSigner(), v(null), this.dispatchEvent(new CustomEvent("bitlogin-logout")), this.goto("welcome");
      return;
    }
    if (this.signingOut) return;
    const e = !!(this.session && this.recoveryPhrase);
    if (e || this.lockedWords && this.screen === "unlock") {
      if (this.leaveSaidAt !== null && performance.now() - this.leaveSaidAt < q) return;
      if (this.leaveSaidAt === null)
        return e && this.goto("confirm-phrase"), this.leaveSaidAt = performance.now(), this.render(), this.inSight();
    }
    if (!await this.askAboutSites())
      return this.signOutNow([]);
  }
  /** Whether sites are left that this sign-out can't reach: then they are named, and what to do is asked. */
  async askAboutSites() {
    const e = this.session?.publicKey ?? "", t = e ? this.signOutSites?.list(e) ?? [] : [];
    if (t.length === 0) return !1;
    this.signingOut = !0, this.render();
    const s = await this.worker.signOutAsk(t.map((n) => n.site)).then((n) => n.left, () => t.map((n) => n.site));
    return this.signingOut = !1, this.session?.publicKey !== e ? !0 : (this.leftSites = t.filter((n) => s.includes(n.site)), this.leftSites.length === 0 ? !1 : (this.goto("sign-out-sites"), this.inSight(), this.leftSaidAt = performance.now(), !0));
  }
  /** The answer to the sites that are left. Not the second of a double press on "Sign out". */
  async signOutAnswered(e) {
    if (!(this.screen !== "sign-out-sites" || this.signingOut || performance.now() - this.leftSaidAt < q))
      return this.signOutNow(e ? this.leftSites.map((t) => t.site) : []);
  }
  async signOutNow(e) {
    if (this.signingOut) return;
    const t = this.session?.publicKey ?? "";
    this.signingOut = !0, this.render();
    try {
      await U(() => this.worker.logout(e), {
        waiting: () => {
          this.finishingPayment = !0, this.render();
        },
        save: () => this.worker.paySettingsLoad()
      });
    } catch (a) {
      return this.signingOut = !1, this.finishingPayment = !1, this.fail(a);
    }
    if (this.signingOut = !1, this.finishingPayment = !1, this.session = null, this.forgetWords(), this.exportedNsec = "", this.passkeySession = !1, this.phraseRebuildsIdentity = !1, P(this), this.releaseSigner(), v(null), e.length === 0) {
      this.dispatchEvent(new CustomEvent("bitlogin-logout")), this.goto("welcome"), this.inSight(), this.refreshAccounts();
      return;
    }
    const s = new Promise((a) => this.leftRead = a);
    this.leftTold = "waiting";
    const n = this.worker.signOutTold().then((a) => a.ok, () => !1);
    this.dispatchEvent(new CustomEvent("bitlogin-logout", { detail: { read: s, sent: n } })), this.goto("signed-out"), this.inSight(), this.refreshAccounts();
    const r = await n;
    r && this.signOutSites?.told(e, t), this.leftTold = r ? "told" : "not-told", this.screen === "signed-out" && (this.render(), this.inSight());
  }
  /** Read: on to the first screen, and the host may let the panel go. */
  signedOutRead() {
    this.leftTold !== "waiting" && (this.leftSites = [], this.goto("welcome"), this.leftRead?.(), this.leftRead = null);
  }
  /** The accounts kept on this device, read again from the worker; the view is drawn again where it shows them. */
  async refreshAccounts() {
    const e = JSON.stringify(this.accounts);
    try {
      this.accounts = (await this.worker.accountsList()).accounts;
    } catch {
      this.accounts = [];
    }
    JSON.stringify(this.accounts) !== e && this.renderBehind("welcome", "accounts", "dashboard");
  }
  /** The account in hand is no longer the one signed in here: the host is told, and nothing of it is left. */
  endSession(e) {
    this.stopTakeBackChecks();
    const t = !!this.session;
    this.session = null, this.forgetWords(), this.passkeySession = !1, this.phraseRebuildsIdentity = !1, this.loginName = "", this.sessionWarnings = [], this.lastSignedEventJson = "", P(this), this.releaseSigner(), t && v(null), t && this.dispatchEvent(new CustomEvent("bitlogin-logout", e ? { detail: e } : void 0));
  }
  /**
   * Switch to another account kept on this device (docs/account-switching.md): no password, no relay. A host
   * hears bitlogin-logout for the one and bitlogin-login for the other. With the lock locked, it is opened first.
   */
  async switchAccount(e) {
    if (!e || this.altSigner || e === this.session?.publicKey) return this.goto(this.session ? "dashboard" : "welcome");
    if (this.switchWaits) return;
    this.errorMessage = void 0;
    let t;
    try {
      t = await this.switchAfterPayments(() => this.worker.accountsSwitch(e));
    } catch {
      return this.errorMessage = "That account could not be opened here.", this.render();
    }
    if (t.locked)
      return this.pendingSwitch = e, this.lock = await this.worker.lockStatus().catch(() => null), this.showLocked();
    if (this.pendingSwitch = "", !t.restored || !t.everydayPublicKey)
      return this.endSession(), this.goto("welcome"), this.errorMessage = "That account is no longer kept on this device. Sign in to it the ordinary way.", this.refreshAccounts();
    this.endSession(), await this.takeRestored(t), this.refreshAccounts();
  }
  /** As a sign-out does (paymentGate.ts): a payment in any of BitLogin's pages is finished first, and that is said. */
  async switchAfterPayments(e) {
    try {
      return await U(e, {
        waiting: () => {
          this.switchWaits = !0, this.render();
        },
        save: () => this.worker.paySettingsLoad()
      });
    } finally {
      this.switchWaits = !1;
    }
  }
  renderSwitchWaits() {
    return this.switchWaits ? '<p role="status"><span class="spinner"></span>Finishing your payment, then switching you.</p>' : "";
  }
  /** Make room to sign in as another account. Everyone kept here stays kept. */
  async addAccount() {
    this.switchWaits || (await this.switchAfterPayments(() => this.worker.accountsAdd()), this.endSession(), this.goto("welcome"), this.refreshAccounts());
  }
  /** A picture, or the first letter of a name where there is none or it can't be fetched. */
  renderAvatar(e, t) {
    const s = (e || "?").trim().slice(0, 1).toUpperCase();
    return t ? `<img data-avatar="${o(s)}" src="${o(t)}" alt="" referrerpolicy="no-referrer" />` : o(s);
  }
  /** The accounts kept here, as rows to press. `others` leaves out the one signed in. */
  renderAccountRows(e) {
    return this.accounts.filter((t) => !(e && t.active)).map((t) => {
      const s = `${t.npub.slice(0, 12)}…${t.npub.slice(-6)}`, n = `
          <span class="who-pic" aria-hidden="true">${this.renderAvatar(t.name ?? "", t.picture)}</span>
          <span class="who-text">
            <span class="who-name">${o(t.name || "An account with no name")}</span>
            <span class="pubkey">${o(s)}</span>
          </span>`;
      return t.active ? `<div class="account-row current" data-account="${o(t.pubkey)}">${n}<span class="small">Signed in</span></div>` : `<div class="account-line">
               <button class="account-row" type="button" data-action="account-switch" data-pubkey="${o(t.pubkey)}" data-account="${o(t.pubkey)}" ${this.switchWaits ? "disabled" : ""}>${n}</button>
               ${e ? "" : `<button class="link" type="button" data-action="account-remove" data-pubkey="${o(t.pubkey)}">Remove from this device</button>`}
             </div>`;
    }).join("");
  }
  /**
   * Connection Vault request API (connection-vault.md §12, vault-ux.md §2-§4).
   *
   * Asks the user to share an NWC wallet connection with THIS page's origin
   * and resolves the raw `nostr+walletconnect://` URI, or null if the user
   * declines or dismisses. REVEAL MODE, stated plainly: the caller receives
   * the full bearer credential and everything its wallet-side budget allows —
   * an embedded same-origin widget cannot broker (§CV12.3), so it does not
   * pretend to. The consent copy tells the user the same thing.
   *
   * If nobody is signed in, the widget shows its sign-in flow first and
   * resumes the request after. If the account already has a connection bound
   * to this origin, the user sees a one-tap approval; otherwise a guided
   * import (Bitcoin Connect chooser, or paste).
   */
  async requestNwcConnection(e = {}) {
    if (this.vaultRequest) throw new Error("A wallet connection request is already in progress.");
    if (this.altSigner) return null;
    const t = e.forSite ?? window.location.origin, s = e.appName?.trim() || window.location.hostname || "This app";
    return new Promise((n) => {
      this.vaultRequest = { appName: s, reason: e.reason, origin: t, ...e.forSite ? { site: e.forSite } : {}, stage: "auth", resolve: n }, this.dispatchEvent(new CustomEvent("bitlogin-request-pending")), (async () => {
        try {
          if (!(await this.worker.getSessionStatus()).unlocked) {
            this.goto("login");
            return;
          }
          await this.continueVaultRequest();
        } catch (r) {
          this.fail(r);
        }
      })();
    });
  }
  /**
   * Offer-to-save (the inverse of requestNwcConnection): the app OBTAINED an
   * NWC URI by its own means — its own wallet chooser, its own paste box —
   * and offers the user a portable copy. Consent-gated in this widget's own
   * UI, never silent: the write goes to the user's account (encrypted events
   * under their vault identity), and nothing enters or leaves the vault
   * without the user seeing it happen in BitLogin's chrome.
   *
   * Resolves "saved", "declined", "already-saved" (same wallet + secret
   * exists; its origin binding was refreshed, no UI shown), or "unavailable"
   * (no session or no vault root — the offer is quietly impossible, and an
   * app should treat that as a no-op rather than an error).
   */
  async offerNwcConnection(e, t = {}) {
    if (this.vaultOffer || this.vaultRequest || this.offerInFlight) return "unavailable";
    this.offerInFlight = !0;
    try {
      return await this.runOfferNwcConnection(e, t);
    } finally {
      this.offerInFlight = !1;
    }
  }
  async runOfferNwcConnection(e, t) {
    if (!(await this.worker.getSessionStatus().catch(() => ({ unlocked: !1 }))).unlocked || !(await this.worker.vaultStatus()).enabled) return "unavailable";
    if ((await this.worker.vaultOfferCheck({ uri: e })).duplicate) return "already-saved";
    const a = t.appName?.trim() || window.location.hostname || "This app";
    return new Promise((l) => {
      this.vaultOffer = {
        uri: e,
        appName: a,
        label: t.label?.trim() || `${a} wallet`,
        resolve: l
      }, this.dispatchEvent(new CustomEvent("bitlogin-offer-pending")), this.goto("vault-offer");
    });
  }
  finishVaultOffer(e) {
    const t = this.vaultOffer;
    t && (this.vaultOffer = null, t.resolve(e), this.goto(this.session ? "dashboard" : "welcome"));
  }
  async acceptVaultOffer() {
    const e = this.vaultOffer;
    if (e) {
      this.setBusy(!0);
      try {
        const t = this.field("vaultOfferLabel").trim() || e.label;
        await this.worker.vaultSaveNwc({ uri: e.uri, label: t }), this.setBusy(!1), this.finishVaultOffer("saved"), this.flashSuccess(this.screen, "Wallet saved"), this.dispatchEvent(
          new CustomEvent("bitlogin-connection-granted", { detail: { origin: window.location.origin } })
        );
      } catch (t) {
        this.setBusy(!1), this.fail(t);
      }
    }
  }
  /** Settles the pending request exactly once and returns to a neutral screen. */
  finishVaultRequest(e) {
    const t = this.vaultRequest;
    t && (this.vaultRequest = null, this.vaultCandidate = null, this.vaultUnsaved = !1, this.vaultUnsavedReason = void 0, t.resolve(e), e !== null && this.dispatchEvent(
      new CustomEvent("bitlogin-connection-granted", { detail: { origin: t.origin } })
    ), this.goto(this.session ? "dashboard" : "welcome"));
  }
  async continueVaultRequest() {
    const e = this.vaultRequest;
    if (!e) return;
    e.stage = "active";
    const t = await this.worker.vaultStatus();
    if (!t.enabled) {
      this.vaultUnsaved = !0, this.vaultUnsavedReason = t.reason, this.goto("vault-import");
      return;
    }
    this.vaultUnsaved = !1;
    const s = await this.worker.vaultFindForOrigin(e.site ? { site: e.site } : {});
    s.connection ? (this.vaultCandidate = s.connection, this.goto("vault-consent")) : this.goto("vault-import");
  }
  async approveVaultCandidate() {
    const e = this.vaultCandidate;
    if (!(!e || !this.vaultRequest)) {
      this.setBusy(!0);
      try {
        const t = this.vaultRequest.site, { uri: s } = await this.worker.vaultRevealNwc({ connectionId: e.connectionId, ...t ? { site: t } : {} });
        this.setBusy(!1), this.finishVaultRequest(s), this.flashSuccess(this.screen, "Wallet shared");
      } catch (t) {
        this.setBusy(!1), this.fail(t);
      }
    }
  }
  async runVaultBcChooser() {
    const e = this.vaultRequest;
    if (e) {
      this.setBusy(!0);
      try {
        const t = await it(e.appName);
        if (t === null) {
          this.setBusy(!1);
          return;
        }
        await this.saveAndShareVaultUri(t, this.field("vaultLabel"));
      } catch (t) {
        this.setBusy(!1), this.fail(t);
      }
    }
  }
  async handleVaultImportSubmit() {
    const e = this.field("vaultUri").trim();
    if (e) {
      this.setBusy(!0);
      try {
        await this.saveAndShareVaultUri(e, this.field("vaultLabel"));
      } catch (t) {
        this.setBusy(!1), this.fail(t);
      }
    }
  }
  async saveAndShareVaultUri(e, t) {
    const s = this.vaultRequest;
    if (!s) return;
    if (this.vaultUnsaved) {
      this.setBusy(!1), this.finishVaultRequest(e);
      return;
    }
    const n = t.trim() || `${s.appName} wallet`;
    await this.worker.vaultSaveNwc({ uri: e, label: n, ...s.site ? { site: s.site } : {} }), this.setBusy(!1), this.finishVaultRequest(e), this.flashSuccess(this.screen, "Wallet connected");
  }
  async loadVaultManage() {
    this.vaultConnections = null, this.vaultIntegrityWarnings = [], this.goto("vault-manage");
    try {
      const e = await this.worker.vaultList();
      this.vaultConnections = e.connections, this.vaultIntegrityWarnings = nt(e);
    } catch (e) {
      this.errorMessage = e instanceof Error ? e.message : String(e), this.vaultConnections = [];
    }
    this.render();
  }
  async vaultUnbind(e) {
    this.setBusy(!0);
    try {
      await this.worker.vaultSetBinding({ connectionId: e, origin: null }), this.busy = !1, await this.loadVaultManage();
    } catch (t) {
      this.setBusy(!1), this.fail(t);
    }
  }
  async vaultDeleteConnection(e) {
    this.setBusy(!0);
    try {
      await this.worker.vaultDelete({ connectionId: e }), this.busy = !1, await this.loadVaultManage();
    } catch (t) {
      this.setBusy(!1), this.fail(t);
    }
  }
  /**
   * (Re)installs this element's own provider as window.nostr, taking over from whatever is
   * currently there (an extension, a different BitLogin instance, or nothing). Called
   * automatically whenever a user completes sign-in through this widget — that's an
   * explicit signal they want BitLogin active. Also public: a host page offering several
   * signing methods can call it directly (e.g. `document.querySelector('bitlogin-auth').claimSigner()`)
   * when the user re-selects BitLogin from its own method picker, without a page reload.
   *
   * Best-effort: some NIP-07 extensions install window.nostr as a non-configurable,
   * non-writable property specifically to prevent another script from overwriting it, and
   * the plain assignment below throws a TypeError in that case ("Cannot assign to read only
   * property 'nostr'..."). This is never fatal to BitLogin's own session -- a host page
   * holding a reference to this element (getPublicKey/signEvent/nip44Encrypt/nip44Decrypt
   * above) never depends on window.nostr at all -- so the failure is caught and reported
   * through the returned boolean and the event detail rather than thrown, and every caller
   * below proceeds to complete sign-in regardless. Only a host page that reads window.nostr
   * directly (instead of talking to this element) is actually affected, and only for as long
   * as the other extension holds the slot.
   */
  claimSigner() {
    try {
      return window.nostr = this.installedProvider, this.dispatchEvent(new CustomEvent("bitlogin-signer-claimed", { detail: { windowNostrClaimed: !0 } })), !0;
    } catch (e) {
      const t = e instanceof Error ? e.message : String(e);
      return this.dispatchEvent(new CustomEvent("bitlogin-signer-claimed", { detail: { windowNostrClaimed: !1, error: t } })), !1;
    }
  }
  /**
   * Surfaces a claimSigner() failure on the dashboard itself (not just the event detail),
   * using the same sessionWarnings/renderWarnings mechanism already shown for rollback and
   * relay-disagreement warnings -- so a user isn't left wondering why some other app still
   * seems to be using a different signer.
   */
  /** Single dispatch point for bitlogin-login so every sign-in path reports the same
   * detail shape: which method granted the session and what it can do (§LM3). The
   * pre-existing `publicKey` field is unchanged for hosts written before `method`. */
  dispatchLogin() {
    this.takingUpKept || (this.provedAt = Date.now()), this.session && v(this.session.publicKey, { name: this.shownName(this.session.publicKey), picture: this.profile?.pubkey === this.session.publicKey ? this.profile.found?.picture : void 0 }), this.startTakeBackChecks(), this.refreshAccounts();
    const e = this.altSigner?.capabilities ?? {
      nip44: !0,
      nip04: !0,
      getRelays: !0
    };
    this.session && Rt(this, {
      method: this.session.method,
      publicKey: this.session.publicKey,
      npub: this.session.npub
    }), this.dispatchEvent(
      new CustomEvent("bitlogin-login", {
        detail: {
          publicKey: this.session?.publicKey,
          method: this.session?.method ?? "bitlogin",
          capabilities: e
        }
      })
    ), this.session && !this.altSigner && this.worker.paySettingsLoad(!0).catch(() => {
    });
  }
  noteSignerClaim(e) {
    e || (this.sessionWarnings = [
      ...this.sessionWarnings,
      "Another Nostr signer (browser extension) is active in this browser and couldn't be replaced. You're signed in to BitLogin, but any app that reads window.nostr directly may still use that other signer instead of this one."
    ]);
  }
  /**
   * Releases window.nostr back to undefined, but only if it's still this element's own
   * provider — never clobbers a different signing method a host page (or another widget
   * instance) may have since taken over. Called automatically on logout and on removal from
   * the DOM, so a page offering multiple signing methods (an extension, a NIP-46 bunker,
   * BitLogin) can let a user switch away from BitLogin without a full page reload — before
   * this existed, window.nostr stayed pointed at a signed-out BitLogin provider forever.
   * Returns whether it actually released anything. Best-effort for the same reason as
   * claimSigner above: a property some other extension made non-configurable can also fail
   * to `delete`, and that must not block logout either.
   */
  releaseSigner() {
    const e = window;
    if (this.installedProvider && e.nostr === this.installedProvider) {
      try {
        delete e.nostr;
      } catch {
        return !1;
      }
      return this.dispatchEvent(new CustomEvent("bitlogin-signer-released")), !0;
    }
    return !1;
  }
  /** Signed out because this browser's BitLogin data was cleared, while an action was under way: said once it ends. */
  clearedPending = !1;
  // ---- Taken back from BitLogin's page (docs/take-back.md TB11) ----
  takeBackHourly = null;
  takeBackVisible = null;
  /**
   * A session signed in or taken up here: checked against the person's take-back record now, hourly while the page
   * stays open, and within seconds while it is visible. Not on BitLogin's own pages (where "sign out of every site" is
   * pressed), and not for a session another signer holds.
   */
  startTakeBackChecks() {
    if (this.stopTakeBackChecks(), !this.session || this.altSigner || G()) return;
    this.checkTakenBack(), this.takeBackHourly = setInterval(() => void this.checkTakenBack(), 36e5);
    const e = () => void this.worker.signerWatch(document.visibilityState === "visible", !0).catch(() => {
    });
    this.takeBackVisible = e, document.addEventListener("visibilitychange", e), e();
  }
  stopTakeBackChecks() {
    this.takeBackHourly !== null && clearInterval(this.takeBackHourly), this.takeBackHourly = null, this.takeBackVisible && (document.removeEventListener("visibilitychange", this.takeBackVisible), this.takeBackVisible = null, this.worker.signerWatch(!1, !0).catch(() => {
    }));
  }
  async checkTakenBack() {
    if (!this.session || this.altSigner) return;
    const e = this.session;
    try {
      const { state: t } = await this.worker.widgetCheck();
      if (this.session !== e) return;
      (t === "ended" || t === "stale") && this.applyTakenBack(t);
    } catch {
    }
  }
  /** The worker has signed out here already; the screen and the application follow, as for the widget's own Sign out. */
  applyTakenBack(e) {
    !this.session || this.altSigner || (this.stopTakeBackChecks(), this.busy = !1, this.endSession(), this.goto("welcome"), this.errorMessage = e === "ended" ? "You signed this app out from your BitLogin page. Sign in again to use it here." : "Your sign-in here couldn't be checked for three days, so you're signed out. Sign in again.", this.render(), this.refreshAccounts());
  }
  applyCleared() {
    this.clearedPending = !1, this.busy = !1, this.endSession({ cleared: !0 }), this.goto("welcome"), this.errorMessage = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.", this.render(), this.refreshAccounts();
  }
  goto(e) {
    if (this.clearedPending && e !== "welcome") return this.applyCleared();
    if (e === "dashboard" && this.lockWanted && this.session && !this.altSigner && (this.lockWanted = !1, e = "lock-settings"), e === "dashboard" && this.vaultRequest?.stage === "auth") {
      this.continueVaultRequest().catch((s) => this.fail(s));
      return;
    }
    if (e === "welcome" && this.vaultRequest) {
      this.finishVaultRequest(null);
      return;
    }
    if (e === "welcome" && this.vaultOffer) {
      this.finishVaultOffer("declined");
      return;
    }
    e !== "export" && e !== "save-key" && (this.exportedNsec = ""), e !== "export" && (this.revealNeedsProof = !1), e !== "phone" && this.stopPhone();
    const t = this.screen === "dashboard" && e !== "dashboard";
    this.screen = e, this.errorMessage = void 0, this.credentialUnmade = null, this.render(), t && e !== "unlock" && this.inSight();
  }
  /**
   * A new password for one of the screens that show one. If the wordlist can't be loaded, the screen stays as it is
   * (a password it already showed is kept) and says so, with a press that tries again: never an error page, and
   * never anything already done (a recovery, say) thrown away.
   */
  async makeCredential(e) {
    let t;
    try {
      t = await St();
    } catch {
      this.credentialUnmade = e, this.render();
      return;
    }
    e === "create-credential" ? (this.generatedCredential = t, this.savedCheckbox = !1) : e === "change-password" ? this.changePasswordNewCredential = t : this.newCredentialAfterRecovery = t, this.credentialUnmade === e && (this.credentialUnmade = null), this.render();
  }
  /** The made password, to read and copy; or, while there is none, why not and a press to try again. */
  renderNewCredential(e, t, s) {
    const n = this.credentialUnmade === e ? `<div class="notice warn" role="alert" data-credential-unmade>BitLogin couldn't make ${t ? "a different" : "a new"} password: part of BitLogin didn't load. Check your connection, then try again.</div>
          <button class="${t ? "secondary" : "primary"}" type="button" data-action="retry-credential">Make a new password</button>` : "";
    return t ? `<div class="credential-box" id="credential-box">${o(t)}</div>
          <button class="secondary" type="button" data-action="copy-credential">${s}</button>${n}` : n || '<p class="small" aria-live="polite"><span class="spinner"></span>Making a new password…</p>';
  }
  setBusy(e) {
    if (this.busy = e, !e && this.clearedPending) return this.applyCleared();
    this.render();
  }
  fail(e) {
    if (this.clearedPending) return this.applyCleared();
    this.errorMessage = e instanceof Error ? e.message : String(e), this.busy = !1, this.render();
  }
  field(e) {
    return this.root.querySelector(`[name="${e}"]`)?.value ?? "";
  }
  /**
   * The login name and the generated password as real fields of the form that
   * is about to be submitted, so that a browser or password manager can offer
   * to save them. The password is also shown as text above, to be read and
   * copied; a browser saves only from a field of type "password".
   *
   * The password field is not `readonly`, because some browsers pass over a
   * read-only password field. It cannot be changed all the same: see
   * keepGeneratedPassword.
   */
  renderSavablePassword(e) {
    return `
      <label for="generatedPassword">New password</label>
      <input type="password" name="password" id="generatedPassword" autocomplete="new-password" spellcheck="false" data-generated value="${o(e)}" />
      <p class="small">Filled in for you, so that your browser or password manager can offer to save this login when you continue.</p>
    `;
  }
  renderSavableLogin(e, t) {
    return `
      <label for="savedLoginName">Login name</label>
      <input type="text" name="username" id="savedLoginName" autocomplete="username" value="${o(e)}" readonly />
      ${this.renderSavablePassword(t)}
    `;
  }
  /**
   * The generated password is the password. If the field holding it for the
   * browser's benefit is typed in, or filled by a password manager's own
   * suggestion, it is put back: what the browser saves has to be what the
   * account is made with.
   */
  keepGeneratedPassword(e) {
    const t = e.target;
    !(t instanceof HTMLInputElement) || !t.hasAttribute("data-generated") || t.value !== t.defaultValue && (t.value = t.defaultValue);
  }
  /**
   * Asks the browser outright to offer saving this login, through the
   * Credential Management API. Only Chromium-based browsers have
   * `PasswordCredential`; Firefox and Safari decide from the forms themselves,
   * which is why every screen that makes or takes a password is a real form
   * with `autocomplete`-marked fields. Best-effort: never blocks or fails the
   * surrounding flow.
   */
  async offerToSaveCredential(e, t) {
    try {
      const s = window.PasswordCredential;
      if (!s || !navigator.credentials?.store) return;
      const n = new s({ id: e, password: t, name: e });
      await navigator.credentials.store(n);
    } catch {
    }
  }
  async onClick(e) {
    if (!e.isTrusted || this.pendingSuccessLabel !== null) return;
    const t = e.target.closest("[data-action]");
    if (!t) return;
    switch (t.dataset.action) {
      case "vault-offer-save":
        return this.acceptVaultOffer();
      case "vault-offer-decline":
        this.finishVaultOffer("declined");
        return;
      case "vault-approve":
        return this.approveVaultCandidate();
      case "vault-different":
        this.vaultCandidate = null, this.goto("vault-import");
        return;
      case "vault-bc":
        return this.runVaultBcChooser();
      case "vault-cancel":
        this.finishVaultRequest(null);
        return;
      case "goto-vault-manage":
        return this.loadVaultManage();
      case "vault-unbind":
        return this.vaultUnbind(t.dataset.id);
      case "vault-delete":
        return this.vaultDeleteConnection(t.dataset.id);
      case "goto-create":
        this.loginName = "", this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.goto("create-name");
        return;
      case "goto-import":
        this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.goto("import-key");
        return;
      case "goto-restore-file":
        this.offlineExportFile = null, this.offlineExportFileNotice = void 0, this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.goto("restore-file");
        return;
      case "preview-import":
        return this.handlePreviewImport();
      case "import-continue":
        return this.handleImportContinue();
      case "goto-login":
        this.goto("login");
        return;
      case "words-file":
        this.root.querySelector('[name="wordsFile"]')?.click();
        return;
      case "goto-recover":
        this.offlineExportFile = null, this.offlineExportFileNotice = void 0, this.rebuildPreview = null, this.recoverPhraseInput = "", this.goto("recover-phrase");
        return;
      case "rebuild-confirm":
        return this.handleRebuildConfirm();
      case "relays-retry":
        return this.busy || !this.relaysSlow ? void 0 : this.relaysSlow.retry();
      case "relays-anyway":
        return this.busy || !this.relaysSlow?.anyway ? void 0 : this.relaysSlow.anyway.run();
      case "goto-welcome":
        this.pendingRollback = null, this.pendingExtensionSigner = null, this.pendingPasskey = null, !this.altSigner && (this.bunkerConnectUri || this.pendingBunker) && this.worker.nip46Disconnect(), this.pendingBunker = null, this.bunkerConnectUri = "", this.bunkerAuthUrl = "", this.goto("welcome");
        return;
      case "toggle-more":
        this.moreOptionsOpen = !this.moreOptionsOpen, this.render();
        return;
      case "goto-passkey":
        this.pendingPasskey = null, this.errorMessage = void 0, this.goto("passkey");
        return;
      case "passkey-auth":
        return this.handlePasskeyAuth();
      case "passkey-register":
        return this.handlePasskeyRegisterCeremony();
      case "passkey-new":
        return this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, void this.runPasskeyRegistration();
      case "passkey-import":
        this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.goto("import-key");
        return;
      case "extension-signin":
        return this.handleExtensionSignIn();
      case "extension-continue":
        this.handleExtensionConfirm();
        return;
      case "goto-pair":
        window.location.assign(new URL("/pair/", Z(location.origin, document.documentElement.dataset.pairAt)).href);
        return;
      case "goto-phone":
        if (!this.phoneHere) return;
        this.goto("phone"), this.phoneOtherOpen = !1, this.scanHere && !this.phoneTyped ? (this.phoneSaid = "", this.phoneScanReady = !0, this.render()) : this.startPhone();
        return;
      case "phone-scan":
        this.phoneHere && this.scanHere && this.phoneScanReady && this.scanPhone();
        return;
      case "phone-typed":
        this.phoneTyped = !0, this.startPhone();
        return;
      case "goto-bunker":
        this.pendingBunker = null, this.bunkerConnectUri = "", this.bunkerAuthUrl = "", this.errorMessage = void 0, this.goto("bunker-connect"), this.startNostrconnect();
        return;
      case "bunker-continue":
        this.handleBunkerConfirm();
        return;
      case "copy-bunker-uri": {
        const n = t, r = n.textContent ?? "Copy", a = (l) => {
          n.textContent = l, setTimeout(() => {
            n.isConnected && (n.textContent = r);
          }, 2e3);
        };
        if (!this.bunkerConnectUri || !navigator.clipboard?.writeText) {
          a("Copy not available");
          return;
        }
        navigator.clipboard.writeText(this.bunkerConnectUri).then(
          () => a("Copied"),
          () => a("Copy failed")
        );
        return;
      }
      case "goto-dashboard":
        this.goto("dashboard");
        return;
      case "goto-verify-phrase":
        this.leaveSaidAt = null, this.goto("verify-phrase");
        return;
      case "download-phrase":
        return this.handleDownloadPhrase();
      case "phrase-file-read":
        return this.phraseFileAt === null || performance.now() - this.phraseFileAt < q ? void 0 : await this.phraseSaved();
      case "goto-confirm-phrase":
        this.goto("confirm-phrase");
        return;
      case "goto-change-password":
        this.changePasswordNewCredential = "", this.changePasswordName = this.loginName, this.goto("change-password"), this.makeCredential("change-password");
        return;
      case "goto-export":
        this.goto("export");
        return;
      case "regenerate-credential":
        this.makeCredential("create-credential");
        return;
      case "retry-credential":
        (this.screen === "create-credential" || this.screen === "change-password" || this.screen === "recover-new-credentials") && this.makeCredential(this.screen);
        return;
      case "copy-credential": {
        const n = this.root.querySelector("#credential-box"), r = t, a = r.textContent ?? "Copy", l = (d) => {
          r.textContent = d, setTimeout(() => {
            r.isConnected && (r.textContent = a);
          }, 2e3);
        };
        if (!n || !navigator.clipboard?.writeText) {
          l("Copy not available — select the text manually");
          return;
        }
        navigator.clipboard.writeText(n.textContent ?? "").then(
          () => l("Copied"),
          () => l("Copy failed — select the text manually")
        );
        return;
      }
      case "download-recovery-export":
        return this.handleDownloadRecoveryExport();
      case "download-key-backup":
        this.handleDownloadKeyBackup();
        return;
      case "goto-health":
      case "health-recheck":
        return this.loadReplicaHealth();
      case "relays-send":
        return this.relaysWork("Sending your account…", { send: (t.dataset.relays ?? "").split(" ").filter(Boolean) });
      case "relays-stop":
        return this.relaysWork("Saving your choice…", { stop: [t.dataset.relay] });
      case "relays-use":
        return this.relaysWork("Saving your choice…", { use: [t.dataset.relay] });
      case "relays-tidy": {
        const n = this.replicaHealth && ie(se(this.replicaHealth, this.replicaRepairReplies, this.relaysNotKept));
        return n ? this.relaysWork("Tidying up…", n) : void 0;
      }
      case "relays-public":
        return this.relaysPublic("Reading your public list…", () => this.worker.publicRelays());
      case "relays-public-save": {
        const n = this.publicRelayList?.id ?? "";
        return this.relaysPublic("Publishing the shorter list…", () => this.worker.publicRelaysSave(n), "Done. Your public list is the shorter one now.");
      }
      case "sign-test-event":
        return this.handleSignTestEvent();
      case "reveal-nsec":
        return this.handleRevealNsec();
      case "bitrelay-begin":
        return void this.bitrelay?.begin();
      case "bitrelay-not-now":
        return void this.bitrelay?.notNow();
      case "bitrelay-claim":
        return void this.bitrelay?.claim(this.root.querySelector("#bitrelay-key-saved")?.checked ?? !1);
      case "bitrelay-close":
        return this.bitrelay?.close();
      case "logout":
        return this.logout();
      case "sign-out-all":
        return this.signOutAnswered(!0);
      case "sign-out-here":
        return this.signOutAnswered(!1);
      case "sign-out-cancel":
        return this.leaveSaidAt = null, this.goto(this.recoveryPhrase ? "confirm-phrase" : "dashboard");
      case "signed-out-read":
        return this.signedOutRead();
      case "goto-accounts":
        this.refreshAccounts(), this.goto("accounts");
        return;
      case "account-switch":
        return this.switchAccount(t.dataset.pubkey ?? "");
      case "account-add":
        return this.addAccount();
      case "account-remove":
        this.errorMessage = "";
        try {
          await this.worker.accountsRemove(t.dataset.pubkey ?? "");
        } catch (n) {
          this.fail(n);
        }
        return this.refreshAccounts();
      case "lock-now":
        return this.lockNowPressed();
      case "lock-now-anyway":
        return this.lockHere();
      case "lock-now-wait":
        return this.lockAfterPayment();
      case "goto-lock-settings":
        this.lockNote = "", this.goto("lock-settings");
        return;
      case "lock-device-open":
        return this.unlockWithDevice();
      case "lock-device-add":
        return this.lockAddDevice();
      case "lock-device-remove":
        this.lock = await this.worker.lockRemoveDevice(), this.lockNote = "This device's own unlock no longer opens the lock. The PIN does.", this.render();
        return;
      case "lock-off":
        this.lock = await this.worker.lockDisable(), this.lockNote = "The lock is off.", this.render();
        return;
      case "rollback-retry": {
        const n = this.pendingRollback?.kind;
        this.pendingRollback = null, this.goto(n === "change-password" ? "change-password" : "login");
        return;
      }
      case "rollback-continue":
        return this.handleRollbackContinue();
      default:
        return;
    }
  }
  async onSubmit(e) {
    if (e.preventDefault(), !e.isTrusted || this.pendingSuccessLabel !== null) return;
    const s = e.target.dataset.form;
    try {
      switch (s) {
        case "import-key":
          return await this.handlePreviewImport();
        case "create-name":
          return await this.handleCreateNameSubmit();
        case "create-credential":
          return await this.handleCreateCredentialSubmit();
        case "verify-phrase":
          return await this.handleVerifyPhraseSubmit();
        case "save-key":
          return this.handleSaveKeySubmit();
        case "login":
          return await this.handleLoginSubmit();
        case "lock-open":
          return await this.handleUnlockSubmit();
        case "lock-enable":
          return await this.handleLockEnableSubmit();
        case "recover-phrase":
          return await this.handleRecoverPhraseSubmit();
        case "recover-new-credentials":
          return await this.handleRecoverNewCredentialsSubmit();
        case "change-password":
          return await this.handleChangePasswordSubmit();
        case "relays-add":
          return await this.handleRelayAddSubmit();
        case "vault-import":
          return await this.handleVaultImportSubmit();
        case "bunker-connect":
          return await this.handleBunkerSubmit();
        default:
          return;
      }
    } catch (n) {
      this.fail(n);
    }
  }
  /**
   * Reads and validates an optional recovery-export file (§19.5) for the recover-phrase
   * screen. Purely a relay-outage fallback -- the file never contains the phrase or any
   * phrase-derived key, so it's ignored entirely unless the user also enters their phrase.
   */
  async onFileChange(e) {
    const t = e.target;
    if (t instanceof HTMLInputElement && t.name === "restoreFile" && t.type === "file") return this.onRestoreFile(t);
    if (t instanceof HTMLInputElement && t.name === "wordsFile" && t.type === "file") return this.onWordsFile(t);
    if (!(t instanceof HTMLInputElement) || t.name !== "offlineExportFile" || t.type !== "file") return;
    const s = t.files?.[0], n = () => {
      const r = this.field("phrase");
      this.render();
      const a = this.root.querySelector('[name="phrase"]');
      a && (a.value = r);
    };
    if (!s) {
      this.offlineExportFile = null, this.offlineExportFileNotice = void 0, n();
      return;
    }
    try {
      const r = await s.text();
      this.offlineExportFile = ce(JSON.parse(r)), this.offlineExportFileNotice = `Loaded recovery export from ${new Date(this.offlineExportFile.created_at * 1e3).toLocaleString()}.`;
    } catch (r) {
      this.offlineExportFile = null, this.offlineExportFileNotice = r instanceof ke || r instanceof SyntaxError ? `Couldn't read that file: ${r.message}` : `Couldn't read that file: ${String(r)}`;
    }
    n();
  }
  /** The saved file, chosen where its words are typed. Any other file leaves what the field holds. */
  async onWordsFile(e) {
    const t = e.files?.[0];
    if (!t) return;
    let s;
    try {
      s = Pt(t.size > Y.bytes ? "" : await t.text());
    } catch {
      s = { why: "That file could not be read." };
    }
    e.value = "", e.isConnected && this.sayWordsRead(s);
  }
  /** Put in the field as if typed, and nowhere else: to be looked at, and sent on by the person's own press. */
  sayWordsRead(e) {
    const t = this.root.querySelector('[name="phrase"]'), s = this.root.querySelector("[data-phrase-read]");
    !t || !s || ("phrase" in e && (t.value = e.phrase), s.textContent = "phrase" in e ? "Your 12 words were read from the file. Press Continue." : e.why);
  }
  /**
   * "Restore from an export file": either file that Export identity makes is read, and the user is taken to the
   * step that uses it. A recovery export goes to the recovery phrase, which it is useless without. A key file
   * goes to "Import a Nostr key" with the key already checked, where the identity it holds is shown before
   * anything is made. The file itself is never kept, and a key read from one is held as a pasted one is.
   */
  async onRestoreFile(e) {
    const t = e.files?.[0];
    if (!t) return;
    if (this.errorMessage = void 0, t.size > Y.bytes)
      return this.errorMessage = "That file is too large to be a BitLogin export.", this.render();
    let s;
    try {
      s = be(await t.text());
    } catch {
      s = { kind: "unknown", why: "The file could not be read." };
    }
    if (s.kind === "recovery-export")
      return this.offlineExportFile = s.file, this.offlineExportFileNotice = `Loaded recovery export from ${new Date(s.file.created_at * 1e3).toLocaleString()}. Enter the recovery phrase for that account to restore it.`, this.rebuildPreview = null, this.recoverPhraseInput = "", this.goto("recover-phrase");
    if (s.kind === "phrase")
      return this.offlineExportFile = null, this.offlineExportFileNotice = void 0, this.rebuildPreview = null, this.recoverPhraseInput = "", this.goto("recover-phrase"), this.sayWordsRead(s);
    if (s.kind === "key") {
      this.setBusy(!0);
      try {
        const n = await this.worker.previewImportKey({ nsecOrHex: s.key });
        return this.importKey = s.key, this.importPreviewNpub = n.npub, this.importAck = !1, this.busy = !1, this.goto("import-key");
      } catch (n) {
        return this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.fail(n);
      }
    }
    this.errorMessage = s.why, this.render();
  }
  async handlePreviewImport() {
    const e = this.field("importKey").trim();
    if (!e) {
      this.errorMessage = "Paste your nsec or hex private key first.", this.render();
      return;
    }
    this.setBusy(!0);
    try {
      const t = await this.worker.previewImportKey({ nsecOrHex: e });
      this.importKey = e, this.importPreviewNpub = t.npub, this.importAck = !1, this.busy = !1, this.render();
    } catch (t) {
      this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.fail(t);
    }
  }
  handleImportContinue() {
    if (!this.importKey || !this.importPreviewNpub) {
      this.errorMessage = "Check your key before continuing.", this.render();
      return;
    }
    if (this.importAck = this.root.querySelector("#import-ack-check")?.checked ?? !1, !this.importAck) {
      this.errorMessage = "Tick the box to say you understand where this key will be kept, or go back and choose another way in.", this.render();
      return;
    }
    if (this.pendingPasskey) {
      this.runPasskeyRegistration();
      return;
    }
    this.loginName = "", this.goto("create-name");
  }
  static PRF_UNSUPPORTED_MESSAGE = "This passkey (or this browser) doesn't support the extension BitLogin needs. Try a different browser or password manager, or use one of the other sign-in methods.";
  /** Runs a WebAuthn ceremony and returns the derived credential, or null
   *  after rendering the appropriate message (cancelled / PRF-unsupported). */
  async runPasskeyCeremony(e) {
    try {
      let t;
      if (Ne()) {
        const s = await Ce(e === "get" ? "sign-in" : "sign-up");
        if (!s) throw Object.assign(new Error("The passkey window was closed."), { name: "NotAllowedError" });
        t = Pe(s.prf);
      } else t = await Ee(e);
      return t ? Qe(t) : (this.busy = !1, this.errorMessage = Q(_.PRF_UNSUPPORTED_MESSAGE), this.render(), null);
    } catch (t) {
      return this.busy = !1, this.errorMessage = t instanceof Error && t.name === "NotAllowedError" ? (
        // Also what a browser says where no passkey was found: so which stores work, where that isn't plain.
        Q("The passkey prompt was cancelled or timed out.")
      ) : t instanceof Error ? t.message : String(t), this.render(), null;
    }
  }
  /** "Use my passkey": sign in, or route a passkey with no account here into
   *  first-time setup with the credential it derived. */
  async handlePasskeyAuth() {
    if (this.busy) return;
    this.setBusy(!0);
    const e = await this.runPasskeyCeremony("get");
    e && await this.passkeyLogin(e);
  }
  /** Sign in with what a passkey derived: again on Try again, with no new ceremony. */
  async passkeyLogin(e) {
    this.setBusy(!0);
    try {
      const t = await this.worker.login({ loginName: e.loginName, password: e.password });
      if (this.loginName = e.loginName, this.session = {
        publicKey: t.everydayPublicKey,
        npub: f(t.everydayPublicKey),
        accountId: t.accountId,
        method: "bitlogin"
      }, this.sessionWarnings = [t.rollbackWarning, t.relayDisagreementWarning].filter((s) => !!s), this.phraseRebuildsIdentity = t.everydayKeyDerived, await this.wordsFirst(!0)) return this.busy = !1, this.passkeySession = !0, void this.render();
      this.busy = !1, this.passkeySession = !0, this.noteSignerClaim(this.claimSigner()), this.dispatchLogin(), this.flashSuccess("dashboard", "Signed in");
    } catch (t) {
      if (t instanceof Error && t.name === "AccountNotFoundError") {
        this.pendingPasskey = e, this.busy = !1, this.goto("passkey-create");
        return;
      }
      if (t instanceof Error && t.name === "RollbackDetectedError") {
        this.pendingRollback = { kind: "login", loginName: e.loginName, password: e.password }, this.rollbackMessage = t.message, this.busy = !1, this.goto("rollback-confirm");
        return;
      }
      if (this.slowRelays(t, () => this.passkeyLogin(e), {
        label: "Make a new account anyway",
        run: async () => {
          this.pendingPasskey = e, this.goto("passkey-create");
        }
      }))
        return;
      this.fail(t);
    }
  }
  /** "Create a new passkey": mint it, then set up (or rejoin) its account. */
  async handlePasskeyRegisterCeremony() {
    if (this.busy) return;
    this.setBusy(!0);
    const e = await this.runPasskeyCeremony("create");
    e && (this.pendingPasskey = e, this.busy = !1, this.goto("passkey-create"));
  }
  /** Registers the account a passkey-derived credential unlocks (fresh
   *  identity, or wrapping an imported key, §SF10). Tier B2 phrase handling:
   *  ceremony deferred behind the dashboard card. */
  async runPasskeyRegistration() {
    const e = this.pendingPasskey;
    if (e) {
      this.setBusy(!0);
      try {
        const t = await this.worker.register({
          loginName: e.loginName,
          password: e.password,
          passkey: !0,
          importKey: this.importKey || void 0
        });
        this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.pendingPasskey = null, this.loginName = e.loginName, this.phraseRebuildsIdentity = t.everydayKeyDerived, this.askWords({ phrase: t.recoveryPhrase, passkey: !0, ...t.imported ? { imported: !0 } : {} }), this.session = {
          publicKey: t.everydayPublicKey,
          npub: f(t.everydayPublicKey),
          accountId: t.accountId,
          method: "bitlogin"
        }, this.sessionWarnings = [], this.worker.publishProfileAndRelayLists({
          name: this.loginName,
          generalRelays: this.vaultRelayUrls,
          dmRelays: this.vaultRelayUrls
        }), this.busy = !1, this.passkeySession = !0, this.goto("confirm-phrase");
      } catch (t) {
        if (t instanceof Error && t.name === "AccountAlreadyExistsError") {
          this.pendingPasskey = null, this.busy = !1, this.handlePasskeySignInWith(e);
          return;
        }
        this.fail(t);
      }
    }
  }
  async handlePasskeySignInWith(e) {
    this.passkeySession = !0, await this.attemptLogin(e.loginName, e.password);
  }
  async handleCreateNameSubmit() {
    const e = this.field("loginName").trim().toLowerCase();
    if (!I(e)) {
      this.errorMessage = "Login name must be 3-32 characters: a-z, 0-9, '.', '_', '-', and not start/end with punctuation.", this.render();
      return;
    }
    this.loginName = e, this.generatedCredential = "", this.savedCheckbox = !1, this.goto("create-credential"), await this.makeCredential("create-credential");
  }
  async handleCreateCredentialSubmit() {
    this.savedCheckbox = this.root.querySelector("#saved-check")?.checked ?? !1;
    const e = this.generatedCredential;
    if (!e) return;
    if (!this.savedCheckbox) {
      this.errorMessage = "Please confirm you saved your password before continuing.", this.render();
      return;
    }
    this.setBusy(!0);
    const t = await this.worker.register({
      loginName: this.loginName,
      password: e,
      importKey: this.importKey || void 0,
      ...this.guestFamily && !this.importKey ? { fromGuest: this.guestFamily } : {},
      ...this.pairedGuest && !this.guestFamily && !this.importKey ? { fromPaired: !0 } : {}
    });
    this.guestFamily = "", this.pairedGuest = !1, this.importKey = "", this.importPreviewNpub = "", this.importAck = !1, this.phraseRebuildsIdentity = t.everydayKeyDerived, this.askWords({ phrase: t.recoveryPhrase, loginName: this.loginName, ...t.imported ? { imported: !0 } : {} }), this.session = { publicKey: t.everydayPublicKey, npub: f(t.everydayPublicKey), accountId: t.accountId, method: "bitlogin" }, this.busy = !1, this.goto("confirm-phrase"), this.worker.publishProfileAndRelayLists({
      name: this.loginName,
      generalRelays: this.vaultRelayUrls,
      dmRelays: this.vaultRelayUrls
    }), this.offerToSaveCredential(this.loginName, e);
  }
  /** The words, and the file made of them, let go from this page. */
  forgetWords() {
    this.recoveryPhrase = "", this.confirmSlots = [], this.phraseAgain = !1, this.phraseFileAt = null, this.leaveSaidAt = null, this.dropPhraseFile?.();
  }
  /** Sets up the step that shows an account's 12 words. */
  askWords(e) {
    this.recoveryPhrase = e.phrase, this.registeredByImport = e.imported === !0, this.phraseOfPasskey = e.passkey === !0, e.loginName && (this.loginName = e.loginName), this.phraseFileAt = null, this.phraseAgain = !1, this.phraseProved = !0, this.phraseDone = !1, this.leaveSaidAt = null, this.confirmSlots = Ut(e.phrase.split(" ").length, 3).map((t) => ({ index: t, value: "" }));
  }
  /**
   * An account made here whose 12 words were never said to be saved: its page was closed at that step. The step comes
   * before anything else, however the person got in, and the session is granted at its end, as at a sign-up. True where
   * it is shown now. `proved` is false where a kept sign-in was only taken up.
   */
  async wordsFirst(e) {
    const { words: t } = await this.worker.wordsWaiting();
    return t ? (this.askWords(t), this.phraseAgain = !0, this.phraseProved = e, this.goto("confirm-phrase"), !0) : !1;
  }
  async handleVerifyPhraseSubmit() {
    const e = this.recoveryPhrase.split(" ");
    for (const t of this.confirmSlots)
      if (this.field(`confirm-${t.index}`).trim().toLowerCase() !== e[t.index]) {
        this.errorMessage = `Word #${t.index + 1} doesn't match. Please check your saved phrase and try again.`, this.render();
        return;
      }
    await this.phraseSaved();
  }
  /** The person has the phrase: they typed the words asked for, or read them in the file they saved. */
  async phraseSaved() {
    if (!this.registeredByImport)
      return this.finishRegistration();
    const { nsec: e } = await this.worker.exportIdentity();
    this.keySavedCheckbox = !1, this.exportedNsec = e, this.goto("save-key");
  }
  async handleSaveKeySubmit() {
    if (this.keySavedCheckbox = this.root.querySelector("#key-saved-check")?.checked ?? !1, !this.keySavedCheckbox) {
      this.errorMessage = "Please confirm you saved your private key before continuing.", this.render();
      return;
    }
    await this.finishRegistration();
  }
  /** The one place a brand-new account's session is granted. */
  async finishRegistration() {
    if (this.phraseDone) return;
    this.phraseDone = !0;
    try {
      await this.worker.wordsSaved();
    } catch (t) {
      return this.phraseDone = !1, this.fail(t);
    }
    const e = this.phraseAgain;
    this.forgetWords(), this.sessionWarnings = [], this.noteSignerClaim(this.claimSigner()), this.takingUpKept = !this.phraseProved, this.dispatchLogin(), this.takingUpKept = !1, this.flashSuccess("dashboard", e ? "Saved" : "Account created");
  }
  /**
   * "Sign in using phone": the same code and QR as BitLogin's /headset/ page, shown here, for the phone's /pair/ to
   * answer. The phone seals its answer to a one-time key made in this page's own worker (handoffBegin), and only that
   * worker can open it. The number the phone asks is shown here only.
   */
  /**
   * Whether the browser gives this page the scan (docs/phone-shows-the-code.md Q2): BitLogin's own page, top-level, at
   * one of its sign-in addresses, with `window.nswp.scanCode`. The scan is taken from that call alone, after a press
   * here, never from a message, which a page that opened this one could send.
   */
  get scanHere() {
    return window.top === window && typeof window.nswp?.scanCode == "function" && M(location.origin);
  }
  /** Scan the phone's code, then answer it: no code shown here, a four-digit number to tap on the phone. */
  async scanPhone() {
    const e = ++this.phoneRun;
    this.phoneScanReady = !1, this.phoneScanning = !0, this.phoneScanSlow = !1, this.phoneSaid = "", this.render(), this.phoneSlowTimer = setTimeout(() => {
      this.phoneSlowTimer = null, !(e !== this.phoneRun || !this.phoneScanning) && (this.phoneScanSlow = !0, this.render());
    }, We);
    let t = null, s = !1;
    try {
      t = await J(window.nswp.scanCode(), Fe);
    } catch (n) {
      t = null, s = n instanceof _e;
    }
    if (this.phoneSlowTimer !== null && clearTimeout(this.phoneSlowTimer), this.phoneSlowTimer = null, e === this.phoneRun && (this.phoneScanning = !1, this.phoneScanSlow = !1, this.screen === "phone")) {
      if (typeof t != "string" || !De(t)) {
        this.phoneScanReady = !0, this.phoneOtherOpen = !0, this.phoneSaid = s ? "The scan didn't answer. Press Scan your phone's code again, or show a code to type on your phone instead." : typeof t != "string" ? "No code was read. Hold your phone's code in view, and press again." : "That isn't a BitLogin code. On your phone, open bitlogin.network/pair: it shows the code to scan.", this.render();
        return;
      }
      await this.startPhone(t);
    }
  }
  async startPhone(e) {
    this.stopPhone();
    const t = ++this.phoneRun;
    this.phoneOffer = null, this.phoneScanReady = !1, this.phoneSaid = "", this.render();
    try {
      const s = await J(
        this.worker.handoffBegin().then(({ recipientPublicKey: a }) => this.worker.headsetBegin(location.origin, He(navigator.userAgent), void 0, !1, void 0, a, e)),
        qe
      );
      if (t !== this.phoneRun || this.screen !== "phone") return void this.worker.headsetCancel().catch(() => {
      });
      const n = document.documentElement.dataset.pairAt, r = Math.max(1, Math.round((s.expires - Date.now() / 1e3) / 60));
      this.phoneOffer = e !== void 0 ? { code: "", url: "", minutes: r, scanned: !0 } : { code: s.code, url: ze(location.origin, s.code, n), minutes: r }, this.render(), this.phoneTimer = setTimeout(() => void this.pollPhone(t), 700);
    } catch {
      if (t !== this.phoneRun) return;
      this.worker.headsetCancel().catch(() => {
      }), this.phoneSaid = e !== void 0 ? "That didn't work. Check this device is online, then scan again." : "That didn't work. Check this device is online, then show a new code.", e !== void 0 && (this.phoneScanReady = !0), this.render();
    }
  }
  async pollPhone(e) {
    if (this.phoneTimer = null, e !== this.phoneRun || this.screen !== "phone") return;
    let t;
    try {
      t = await this.worker.headsetPoll();
    } catch {
      t = { status: "ended" };
    }
    if (!(e !== this.phoneRun || this.screen !== "phone")) {
      if (t.status === "found" && t.number !== void 0 && this.phoneOffer && this.phoneOffer.number !== t.number && (this.phoneOffer = { ...this.phoneOffer, number: t.number }, this.render()), t.status === "paired" && t.account) {
        this.phoneOffer = null, this.phoneSaid = "Signing in.", this.render();
        let s = !1;
        try {
          s = await this.takePhoneSignIn(t.account);
        } finally {
          this.worker.headsetTell(s).catch(() => {
          });
        }
        !s && e === this.phoneRun && (this.phoneSaid = "This device couldn't use that sign-in, so nothing changed. Show a new code, and scan it with your phone again.", this.render());
        return;
      }
      if (t.status === "ended" || t.status === "expired" || t.status === "paired") {
        this.phoneOffer = null, this.phoneSaid = t.status === "expired" ? "The code ran out. Nothing was signed in." : "The phone said no, so nothing was signed in.", this.render();
        return;
      }
      this.phoneTimer = setTimeout(() => void this.pollPhone(e), 700);
    }
  }
  /**
   * The whole account from the phone (the owner, 2026-12-15: "The whole account"), opened by this page's own worker
   * and kept as a password sign-in is (docs/phone-shows-the-code.md W5). Not counted as a fresh proof: revealing the
   * key still asks for one here, as after any sign-in taken up rather than typed.
   */
  async takePhoneSignIn(e) {
    let t;
    try {
      t = await this.worker.accountAccept(e);
    } catch {
      return !1;
    }
    return t.session === "locked" ? (this.phoneSaid = "This device is locked. Open it with its PIN, then sign in using your phone again.", this.render(), !1) : t.session === "beside" ? (this.refreshAccounts(), this.phoneSaid = "Signed in. Your account is kept on this device beside the one already signed in: switch to it from Accounts on this device.", this.render(), !0) : t.everydayPublicKey ? (this.session = { publicKey: t.everydayPublicKey, npub: f(t.everydayPublicKey), accountId: t.accountId, method: "bitlogin" }, this.phraseRebuildsIdentity = t.everydayKeyDerived ?? !1, await this.wordsFirst(!1) || (this.noteSignerClaim(this.claimSigner()), this.refreshAccounts(), this.takingUpKept = !0, this.dispatchLogin(), this.takingUpKept = !1, this.flashSuccess("dashboard", "Signed in")), !0) : !1;
  }
  /** The code is dropped here and in the worker: leaving the screen, a new code, or the element going. */
  stopPhone() {
    this.phoneTimer !== null && clearTimeout(this.phoneTimer), this.phoneTimer = null, this.phoneOffer && this.worker.headsetCancel().catch(() => {
    }), this.phoneRun++, this.phoneOffer = null, this.phoneScanning && Mt(), this.phoneScanning = !1, this.phoneScanSlow = !1, this.phoneSlowTimer !== null && clearTimeout(this.phoneSlowTimer), this.phoneSlowTimer = null;
  }
  async handleLoginSubmit() {
    const e = this.field("loginName").trim().toLowerCase(), t = this.field("password");
    this.passkeySession = !1, await this.attemptLogin(e, t);
  }
  /**
   * "Use your Nostr extension instead" (§LM4) -- asks the detected extension for its
   * public key, then shows it for the user to confirm before any session exists. The
   * provider reference is snapshotted here so a later change of window.nostr occupant
   * can never swap the backend mid-session.
   */
  async handleExtensionSignIn() {
    if (this.busy) return;
    const e = ne();
    if (!e) {
      this.errorMessage = "No Nostr signer extension was found in this browser.", this.render();
      return;
    }
    this.setBusy(!0);
    try {
      const t = new mt(e), s = await t.getPublicKey();
      this.pendingExtensionSigner = t, this.extensionPreviewPubkey = s, this.extensionPreviewNpub = f(s), this.busy = !1, this.goto("extension-confirm");
    } catch (t) {
      this.pendingExtensionSigner = null, this.fail(t);
    }
  }
  /** The user confirmed the npub the extension reported is theirs; grant the thin
   * session (§LM7). Deliberately no claimSigner(): the extension owns window.nostr
   * and this session's whole point is to use it, not replace it (§LM4). */
  handleExtensionConfirm() {
    const e = this.pendingExtensionSigner;
    if (!e || !this.extensionPreviewPubkey) {
      this.goto("welcome");
      return;
    }
    this.pendingExtensionSigner = null, this.altSigner = e, this.session = { publicKey: this.extensionPreviewPubkey, npub: this.extensionPreviewNpub, method: "nip07" }, this.sessionWarnings = [], this.vaultRequest && this.finishVaultRequest(null), this.dispatchLogin(), this.flashSuccess("dashboard", "Signed in");
  }
  /**
   * nostrconnect leg of the remote-signer flow (§LM5.1): the worker mints an
   * ephemeral client key and a secret, we show the resulting URI as a QR for a
   * phone signer to scan, and the worker listens for whichever signer echoes
   * the secret. Runs alongside the paste form -- whichever leg completes first
   * wins, and the worker refuses a superseded listen.
   */
  async startNostrconnect() {
    try {
      const { uri: e } = await this.worker.nip46NostrconnectStart({
        appName: window.location.hostname || "BitLogin"
      });
      if (this.screen !== "bunker-connect") return;
      this.bunkerConnectUri = e, this.render();
      const { userPubkey: t } = await this.worker.nip46NostrconnectAwait();
      if (this.screen !== "bunker-connect" || this.pendingBunker)
        return;
      this.adoptBunkerPreview(t);
    } catch (e) {
      this.screen === "bunker-connect" && !this.pendingBunker && !this.session && (this.bunkerConnectUri = "", this.fail(e));
    }
  }
  /** bunker:// paste leg (§LM5.1). */
  async handleBunkerSubmit() {
    const e = this.field("bunkerUri").trim();
    if (!e) {
      this.errorMessage = "Paste a bunker:// address first.", this.render();
      return;
    }
    this.setBusy(!0), this.bunkerAuthUrl = "";
    try {
      const { userPubkey: t } = await this.worker.nip46Connect({ uri: e });
      this.busy = !1, this.adoptBunkerPreview(t);
    } catch (t) {
      this.fail(t);
    }
  }
  adoptBunkerPreview(e) {
    this.pendingBunker = { userPubkey: e, npub: f(e) }, this.bunkerConnectUri = "", this.bunkerAuthUrl = "", this.errorMessage = void 0, this.goto("bunker-confirm");
  }
  /** The user confirmed the identity their remote signer reported (§LM5). */
  handleBunkerConfirm() {
    const e = this.pendingBunker;
    if (!e) {
      this.goto("welcome");
      return;
    }
    this.pendingBunker = null, this.altSigner = new vt(this.worker, e.userPubkey), this.session = { publicKey: e.userPubkey, npub: e.npub, method: "nip46" }, this.sessionWarnings = [], this.vaultRequest && this.finishVaultRequest(null), this.noteSignerClaim(this.claimSigner()), this.dispatchLogin(), this.flashSuccess("dashboard", "Signed in");
  }
  /**
   * Called once per connectedCallback, right after "configure" -- restores whatever
   * a prior login/register/rotate cached locally (§21), so a page reload lands
   * straight on the dashboard instead of asking for the login name + password
   * again. Silent by design: no flashSuccess() stamp (that's reserved for a
   * deliberate action the user just took) and no offerToSaveCredential (there's
   * no password in hand to save). If the welcome screen already rendered by the
   * time this resolves, goto() just re-renders over it -- a brief flash, not a
   * correctness issue.
   */
  // ---- The optional lock (docs/sign-in-window.md §SW12) ----
  lock = null;
  lockWatch = null;
  lockNote = "";
  /** The session is gone from memory and sealed at rest: say so to the host, and ask to unlock. */
  showLocked() {
    const e = !!this.session;
    this.lockAsks = "", this.lockedWords = this.recoveryPhrase !== "", this.forgetWords(), this.session = null, P(this), this.releaseSigner(), e && this.dispatchEvent(new CustomEvent("bitlogin-logout", { detail: { locked: !0 } })), this.lockNote = "", this.goto("unlock");
  }
  async noticeLocked() {
    if (!(!this.session || this.altSigner || !this.lock?.on))
      try {
        const e = await this.worker.lockStatus();
        this.lock = e, e.locked && this.showLocked();
      } catch {
      }
  }
  /**
   * "Lock now" wipes the account's key at once, everywhere. During a payment that stops it half way, to be finished after
   * the unlock, so it is asked first (the orchestrator, 2026-12-21). Too many wrong PINs ask nothing, and wait for nothing.
   */
  async lockNowPressed() {
    if (!await Ke()) return this.lockHere();
    this.lockAsks = "asked", this.render();
  }
  async lockHere() {
    this.lockAsks = "", this.lock = await this.worker.lockNow().catch(() => this.worker.lockStatus()), this.showLocked();
  }
  async lockAfterPayment() {
    this.lockAsks = "waiting", this.render(), await U(async () => {
      this.lockAsks === "waiting" && this.session && await this.lockHere();
    }, { save: () => this.worker.paySettingsLoad() });
  }
  /** What an unlock came back with: in, wrong with tries left, or removed. */
  async afterUnlock(e) {
    this.busy = !1;
    const t = this.pendingSwitch;
    if (e.ok && t && t !== e.everydayPublicKey)
      return this.lock = await this.worker.lockStatus(), e.everydayPublicKey && await this.takeRestored({ ...e, wordsUnsaved: void 0 }), this.switchAccount(t);
    if (this.pendingSwitch = "", e.ok && e.everydayPublicKey) {
      this.lock = await this.worker.lockStatus(), await this.takeRestored(e, !0), this.provedAt = Date.now();
      return;
    }
    if (e.ok)
      return this.lock = await this.worker.lockStatus(), this.goto("welcome"), this.refreshAccounts();
    if (e.removed) {
      this.lock = null, this.goto("welcome"), this.errorMessage = "Too many wrong tries. The lock and what this browser kept were removed. Sign in again the ordinary way.", this.render();
      return;
    }
    this.lock = await this.worker.lockStatus(), this.errorMessage = `That didn't open it. ${e.left} ${e.left === 1 ? "try" : "tries"} left before this browser is signed out.`, this.render();
  }
  async unlockWithDevice() {
    if (!this.lock?.credentialId) return;
    this.errorMessage = void 0;
    const e = await Ae(this.lock.credentialId);
    if (!e) {
      this.errorMessage = Q("The device didn't unlock it. Use your PIN."), this.render();
      return;
    }
    this.setBusy(!0), await this.afterUnlock(await this.worker.lockOpen({ prfOutput: e }));
  }
  async handleUnlockSubmit() {
    const e = this.field("lockPin");
    this.errorMessage = void 0, this.setBusy(!0), await this.afterUnlock(await this.worker.lockOpen({ pin: e }));
  }
  async handleLockEnableSubmit() {
    const e = this.field("newLockPin");
    if (e !== this.field("newLockPinAgain")) {
      this.errorMessage = "The two PINs are not the same.", this.render();
      return;
    }
    if ([...e.normalize("NFKC")].length < 6) {
      this.errorMessage = "A PIN is at least six characters.", this.render();
      return;
    }
    this.errorMessage = void 0, this.setBusy(!0), this.lock = await this.worker.lockEnable({ pin: e }), this.busy = !1, this.lockNote = "The lock is on. This browser asks for it each time a page is opened, and after fifteen minutes unused.", this.render();
  }
  async lockAddDevice() {
    this.errorMessage = void 0;
    const e = await Te();
    if (!e) {
      this.errorMessage = Q("This device or browser couldn't set that up. The PIN still works."), this.render();
      return;
    }
    this.lock = await this.worker.lockSetDevice(e), this.lockNote = "This device's own unlock opens the lock now. The PIN still does too.", this.render();
  }
  renderLockButtons() {
    return this.lock ? this.lock.on && this.lockAsks === "asked" ? `<p role="status">A payment is still going. It will be finished after you unlock.</p>
         <button class="secondary" type="button" data-action="lock-now-anyway">Lock now</button>
         <button class="secondary" type="button" data-action="lock-now-wait">Wait</button>` : this.lock.on && this.lockAsks === "waiting" ? `<p role="status">Your payment is being finished first. Then BitLogin locks.</p>
         <button class="secondary" type="button" data-action="lock-now-anyway">Lock now</button>` : this.lock.on ? `<button class="secondary" type="button" data-action="lock-now">Lock now</button>
         <button class="secondary" type="button" data-action="goto-lock-settings">Lock settings</button>` : '<button class="secondary" type="button" data-action="goto-lock-settings">Set up a lock</button>' : "";
  }
  /** A session taken up from what this browser kept: after a page load, or after an unlock. */
  async takeRestored(e, t = !1) {
    e.everydayPublicKey && (this.session = {
      publicKey: e.everydayPublicKey,
      npub: f(e.everydayPublicKey),
      accountId: e.accountId,
      method: "bitlogin"
    }, this.phraseRebuildsIdentity = e.everydayKeyDerived ?? !1, !(e.wordsUnsaved && await this.wordsFirst(t)) && (this.noteSignerClaim(this.claimSigner()), this.takingUpKept = !0, this.dispatchLogin(), this.takingUpKept = !1, this.goto("dashboard")));
  }
  async tryRestoreSession() {
    try {
      const e = await this.worker.restoreSession();
      if (this.lock = await this.worker.lockStatus().catch(() => null), this.refreshAccounts(), this.session) return;
      if (e.locked)
        return this.lockedWords = e.wordsUnsaved === !0, this.goto("unlock");
      if (!e.restored || !e.everydayPublicKey)
        return v(null), void this.openAtSignIn();
      if (this.session = {
        publicKey: e.everydayPublicKey,
        npub: f(e.everydayPublicKey),
        accountId: e.accountId,
        method: "bitlogin"
      }, this.phraseRebuildsIdentity = e.everydayKeyDerived ?? !1, e.wordsUnsaved && await this.wordsFirst(!1)) return;
      this.noteSignerClaim(this.claimSigner()), this.takingUpKept = !0, this.dispatchLogin(), this.takingUpKept = !1, this.goto("dashboard");
    } catch {
      this.openAtSignIn();
    }
  }
  /**
   * With `start="sign-in"`: from the welcome screen to the password form, its login name focused, so a headset's
   * keyboard comes up at once. Not where an account is kept here (its "Continue as" is quicker), nor once the visitor
   * has pressed anything that left the welcome screen.
   */
  async openAtSignIn() {
    !this.startAtSignIn || this.session || this.screen !== "welcome" || (await this.refreshAccounts(), !(this.accounts.length > 0 || this.session || this.screen !== "welcome") && (this.goto("login"), this.root.querySelector("#loginName")?.focus()));
  }
  /**
   * Asks the platform once whether a passkey can be used here, then shows or keeps hidden the passkey ways already
   * drawn. Not by drawing the screen again: that would empty a field being typed in.
   */
  async askPasskeyHere() {
    this.passkeyHere = await Be();
    for (const e of this.root.querySelectorAll("[data-passkey-here]")) e.hidden = !this.passkeyHere;
  }
  /**
   * Shared by the login form and the "continue anyway" rollback-confirmation step so both
   * paths grant a session identically -- claimSigner() and the bitlogin-login event only ever
   * fire once a RollbackDetectedError (if any) has been resolved one way or the other.
   */
  async attemptLogin(e, t, s = !1) {
    this.setBusy(!0);
    try {
      const n = await this.worker.login({ loginName: e, password: t, acknowledgeRollback: s });
      if (this.loginName = e, this.session = { publicKey: n.everydayPublicKey, npub: f(n.everydayPublicKey), accountId: n.accountId, method: "bitlogin" }, this.sessionWarnings = [n.rollbackWarning, n.relayDisagreementWarning].filter((r) => !!r), this.phraseRebuildsIdentity = n.everydayKeyDerived, await this.wordsFirst(!0)) return this.busy = !1, void this.render();
      this.busy = !1, this.noteSignerClaim(this.claimSigner()), this.dispatchLogin(), this.flashSuccess("dashboard", "Signed in"), this.offerToSaveCredential(e, t);
    } catch (n) {
      if (n instanceof Error && n.name === "RollbackDetectedError") {
        this.pendingRollback = { kind: "login", loginName: e, password: t }, this.rollbackMessage = n.message, this.busy = !1, this.goto("rollback-confirm");
        return;
      }
      if (this.slowRelays(n, () => this.attemptLogin(e, t, s))) return;
      this.fail(n);
    }
  }
  async handleRollbackContinue() {
    const e = this.pendingRollback;
    if (this.pendingRollback = null, !e) {
      this.goto("welcome");
      return;
    }
    e.kind === "login" ? await this.attemptLogin(e.loginName, e.password, !0) : await this.attemptChangePassword(e.oldPassword, e.newPassword, !0);
  }
  async handleRecoverPhraseSubmit() {
    await this.recoverFromPhrase(ot(this.field("phrase")));
  }
  /** Recover with a phrase: again on Try again. */
  async recoverFromPhrase(e) {
    this.setBusy(!0);
    let t;
    try {
      t = await this.worker.recover({ phrase: e, offlineExportFile: this.offlineExportFile ?? void 0 });
    } catch (s) {
      if (this.slowRelays(s, () => this.recoverFromPhrase(e), { label: "Rebuild from your phrase anyway", run: () => this.offerRebuild(e, s) })) return;
      if (!(s instanceof Error) || s.name !== "AccountNotFoundError") throw s;
      return this.offerRebuild(e, s);
    }
    this.recoveredByRebuild = !1, this.adoptRecoverResult(t);
  }
  /** The rebuild from the phrase, previewed first (spec §17.6). */
  async offerRebuild(e, t) {
    this.setBusy(!0);
    try {
      let s;
      try {
        s = await this.worker.previewPhraseRebuild({ phrase: e });
      } catch {
        throw t;
      }
      this.recoverPhraseInput = e, this.rebuildPreview = { npub: s.npub, profileFound: s.profileFound, relayListFound: s.relayListFound }, this.busy = !1, this.goto("recover-rebuild");
    } catch (s) {
      this.fail(s);
    }
  }
  /** The user confirmed the identity shown is theirs (spec §17.6 step 3). */
  async handleRebuildConfirm() {
    if (!(this.busy || !this.rebuildPreview || !this.recoverPhraseInput)) {
      this.setBusy(!0);
      try {
        const e = await this.worker.rebuildFromPhrase({ phrase: this.recoverPhraseInput });
        this.recoveredByRebuild = !0, this.adoptRecoverResult(e);
      } catch (e) {
        this.fail(e);
      }
    }
  }
  adoptRecoverResult(e) {
    this.rebuildPreview = null, this.recoverPhraseInput = "", this.recoveredPreview = {
      generalRelaysCount: e.generalRelays.length,
      dmRelaysCount: e.dmRelays.length,
      chainWarning: e.chainWarning
    }, this.session = { publicKey: e.everydayPublicKey, npub: f(e.everydayPublicKey), accountId: e.accountId, method: "bitlogin" }, this.phraseRebuildsIdentity = e.everydayKeyDerived, this.newCredentialAfterRecovery = "", this.busy = !1, this.goto("recover-new-credentials"), this.makeCredential("recover-new-credentials");
  }
  async handleRecoverNewCredentialsSubmit() {
    const e = this.field("newLoginName").trim().toLowerCase();
    if (!I(e)) {
      this.errorMessage = "Login name must be 3-32 characters: a-z, 0-9, '.', '_', '-', and not start/end with punctuation.", this.render();
      return;
    }
    const t = this.newCredentialAfterRecovery;
    t && (this.setBusy(!0), await this.worker.completeRecovery({ newLoginName: e, newPassword: t }), this.loginName = e, this.busy = !1, this.sessionWarnings = [], this.noteSignerClaim(this.claimSigner()), this.dispatchLogin(), this.flashSuccess("dashboard", "Account recovered"), this.offerToSaveCredential(e, t));
  }
  async handleChangePasswordSubmit() {
    const e = this.field("oldPassword"), t = this.changePasswordNewCredential;
    if (t) {
      if (this.changePasswordName = this.field("username").trim().toLowerCase(), !I(this.changePasswordName)) {
        this.errorMessage = "Type the login name you sign in with.", this.render();
        return;
      }
      await this.attemptChangePassword(e, t);
    }
  }
  /** Shared by the rotation form and the "continue anyway" rollback-confirmation step; see attemptLogin. */
  async attemptChangePassword(e, t, s = !1) {
    this.setBusy(!0);
    try {
      await this.worker.changePassword({
        loginName: this.changePasswordName,
        oldPassword: e,
        newPassword: t,
        acknowledgeRollback: s
      }), this.loginName = this.changePasswordName, this.busy = !1, this.sessionWarnings = [], this.noteSignerClaim(this.claimSigner()), this.flashSuccess("dashboard", "Password updated"), this.offerToSaveCredential(this.loginName, t);
    } catch (n) {
      if (n instanceof Error && n.name === "RollbackDetectedError") {
        this.pendingRollback = { kind: "change-password", oldPassword: e, newPassword: t }, this.rollbackMessage = n.message, this.busy = !1, this.goto("rollback-confirm");
        return;
      }
      this.fail(n);
    }
  }
  /** Offers a file made here to the browser to save. Returns what lets go of it, which happens by itself too. */
  downloadTextFile(e, t, s) {
    const n = new Blob([t], { type: s }), r = URL.createObjectURL(n), a = document.createElement("a");
    a.href = r, a.download = e, a.click();
    const l = () => {
      clearTimeout(d), URL.revokeObjectURL(r);
    }, d = setTimeout(l, 6e4);
    return l;
  }
  /** The words on this screen, saved as a text file at the person's press. Made here, and sent nowhere. */
  handleDownloadPhrase() {
    !this.recoveryPhrase || !this.session || (this.dropPhraseFile?.(), this.dropPhraseFile = this.downloadTextFile(
      ee,
      lt({
        phrase: this.recoveryPhrase,
        npub: this.session.npub,
        loginName: this.phraseOfPasskey ? "" : this.loginName,
        imported: this.registeredByImport,
        savedOn: /* @__PURE__ */ new Date()
      }),
      "text/plain"
    ), this.phraseFileAt = performance.now(), this.leaveSaidAt = null, this.render());
  }
  async handleDownloadRecoveryExport() {
    const e = await this.worker.buildRecoveryExport();
    this.downloadTextFile("bitlogin-recovery-export.json", JSON.stringify(e, null, 2), "application/json");
  }
  /** Saves the key already revealed on screen; never fetches it on its own. */
  handleDownloadKeyBackup() {
    !this.exportedNsec || !this.session || this.downloadTextFile(
      "bitlogin-private-key.txt",
      rt({ npub: this.session.npub, nsec: this.exportedNsec, createdAt: /* @__PURE__ */ new Date() }),
      "text/plain"
    );
  }
  /** Runs the replica health check (§24.4) and shows it. Only ever started by
   *  the user: it opens a connection to every vault relay. */
  async loadReplicaHealth() {
    if (this.replicaHealthBusy) return;
    this.replicaHealth = null, this.replicaRepairNote = "", this.replicaRepairReplies = null, this.publicRelayList = null, this.relayTyped = "";
    const e = this.session?.publicKey ?? "";
    e !== this.relaysNotKeptOf && (this.relaysNotKept = /* @__PURE__ */ new Map()), this.relaysNotKeptOf = e, this.replicaHealthBusy = "Asking each relay for your account…", this.goto("health"), await this.refreshReplicaHealth();
  }
  async refreshReplicaHealth() {
    try {
      await this.lookAgain(!1);
    } catch (e) {
      this.replicaHealth = null, this.errorMessage = e instanceof Error ? e.message : String(e);
    }
    this.replicaHealthBusy = null, this.renderBehind("health");
  }
  /**
   * One press on the relays page: send first, look again, and only then stop using, so "fewer than four would keep
   * your account" is measured against what is there now. Sending needs no key: a relay keeps whichever copy is newest,
   * so it can bring back a dropped account and never roll one back (§24.4).
   */
  async relaysWork(e, t) {
    if (this.replicaHealthBusy) return;
    this.replicaHealthBusy = e, this.replicaRepairNote = "", this.errorMessage = void 0, this.render();
    const s = [];
    try {
      if (t.send?.length && (this.replicaRepairReplies = (await this.worker.repairReplicas(t.send)).relays, await this.lookAgain(), this.replicaHealth && (this.relaysNotKept = gt(this.relaysNotKept, this.replicaRepairReplies, this.replicaHealth), s.push(ft(t.send, this.replicaHealth)))), t.stop?.length || t.use?.length) {
        await this.worker.relaysChange({ ...t.stop ? { stop: t.stop } : {}, ...t.use ? { use: t.use } : {} });
        const [n, r] = t.stop ?? [];
        n && s.push(r ? `You stopped using ${t.stop.length} relays.` : `You stopped using ${R(n)}.`), await this.lookAgain();
      }
    } catch (n) {
      this.errorMessage = n instanceof Error ? n.message : String(n);
    }
    this.replicaRepairNote = s.join(" "), this.replicaHealthBusy = null, this.renderBehind("health");
  }
  async lookAgain(e = !0) {
    e && (this.replicaHealthBusy = "Checking again…", this.renderBehind("health")), this.replicaHealth = await this.worker.checkReplicaHealth();
  }
  async handleRelayAddSubmit() {
    if (!this.replicaHealthBusy) {
      this.relayTyped = this.field("relay-address").trim(), this.replicaHealthBusy = "Trying that relay with a test record…", this.replicaRepairNote = "", this.errorMessage = void 0, this.render();
      try {
        await this.worker.relaysAdd(this.relayTyped);
        const e = this.relayTyped.replace(/^wss:\/\//iu, "").replace(/\/+$/u, "").toLowerCase();
        this.relayTyped = "", await this.lookAgain();
        const t = this.replicaHealth?.relays.find((s) => s.relayUrl.replace(/^wss?:\/\//u, "") === e.replace(/^ws:\/\//u, ""));
        this.replicaRepairNote = t?.credential === "current" && t.recovery === "current" ? "Added. It passed the test, and keeps your copies now." : "Added. It passed the test, but doesn't have your copies yet.";
      } catch (e) {
        this.errorMessage = e instanceof Error ? e.message : String(e);
      }
      this.replicaHealthBusy = null, this.renderBehind("health");
    }
  }
  async relaysPublic(e, t, s = "") {
    if (!this.replicaHealthBusy) {
      this.replicaHealthBusy = e, this.replicaRepairNote = "", this.errorMessage = void 0, this.render();
      try {
        this.publicRelayList = await t(), this.replicaRepairNote = s;
      } catch (n) {
        this.errorMessage = n instanceof Error ? n.message : String(n);
      }
      this.replicaHealthBusy = null, this.renderBehind("health");
    }
  }
  /** What this account's backups can and cannot do, from the capsule's own
   *  record of where its key came from (spec §12.1, §15.7). */
  renderBackupAdvice() {
    return this.phraseRebuildsIdentity ? "Relays can drop an account at any time. Your recovery phrase can rebuild your identity even then. It cannot bring back saved wallet connections; the recovery export file keeps those." : "Relays can drop an account at any time, and this account's key is not contained in its recovery phrase (it was imported, or the account predates phrase-derived keys). Keep your recovery phrase <strong>and</strong> your private key: the phrase only works while a relay, or your recovery export file, still holds the account.";
  }
  /** The two ways on from the phrase: a file of it, or written down and three words asked. */
  /** What signing out loses, said after the first press. Below the button: above it, what is pressed next would move. */
  renderLeaveSaid(e) {
    return this.leaveSaidAt === null ? "" : `<div class="notice error" role="alert" data-leave-said>Your 12 words aren't saved yet, and signing out would take them off this browser for good. ${e}, press sign out again.</div>`;
  }
  /** The way out of a new account's last steps, below the ways on: quiet, and asked twice (logout). */
  renderLeaveStep() {
    return `<button class="link" type="button" data-action="logout" ${this.signingOut ? "disabled" : ""}>${this.signingOut ? this.signingOutWords() : "Sign out"}</button>
          ${this.renderLeaveSaid("Save them first. If you don't want this account")}`;
  }
  renderPhraseWays() {
    if (this.phraseFileAt !== null)
      return `
          <div class="notice info" role="status" data-phrase-file><strong>Open the file and check that you can read your 12 words.</strong> It's called ${ee}. Then keep it somewhere safe: anyone who reads it can take over your account.</div>
          <button class="primary" type="button" data-action="phrase-file-read">I can read them, continue</button>
          <button class="secondary" type="button" data-action="download-phrase">Download again</button>
          <button class="link" type="button" data-action="goto-verify-phrase">I'll write them down instead</button>`;
    const e = (s) => `<button class="${s}" type="button" data-action="download-phrase">Download as a text file</button>`, t = (s) => `<button class="${s}" type="button" data-action="goto-verify-phrase">I'll write them down</button>`;
    return this.phoneFirst ? `${t("primary")}${e("secondary")}<p class="small">A file you download here stays in this headset.</p>` : `${e("primary")}${t("secondary")}`;
  }
  /** One relay: a line, and more once it is opened. The button that mends it stays in sight. */
  renderRelayRow(e, t, s) {
    const n = `<button class="relay-act" type="button" data-action="relays-${t}" data-relay="${o(e.url)}" ${this.replicaHealthBusy ? "disabled" : ""} aria-label="${t === "stop" ? "Stop using" : "Use"} ${o(e.name)}${t === "use" ? " again" : ""}">${t === "stop" ? "Stop using" : "Use again"}</button>`, r = `<span class="relay-name">${o(e.name)}</span>${e.says ? `<span class="relay-says">${o(e.says)}</span>` : ""}`, a = e.technical.map((l) => `<p>${o(l)}</p>`).join("");
    return `
      <li class="relay-row">
        ${a ? `<details class="relay-more"><summary>${r}</summary>${a}${s ? "" : n}</details>` : `<div class="relay-line">${r}</div>`}
        ${s ? n : ""}
      </li>`;
  }
  /** Your relays (docs/relays.md): the answer, then what can be done about it. */
  renderReplicaHealth() {
    const e = this.replicaHealthBusy, t = this.replicaHealth, s = e ? "disabled" : "", n = e ? `<p class="sub" role="status"><span class="spinner"></span>${o(e)}</p>` : "", r = this.replicaRepairNote ? `<p class="relays-said" role="status">${o(this.replicaRepairNote)}</p>` : "", a = `<div class="notice info">${this.renderBackupAdvice()} <button class="link-inline" type="button" data-action="goto-export">Open Export identity</button></div>`, l = `<button class="secondary" type="button" data-action="health-recheck" ${s}>Check again</button>`, d = this.renderScreenHead("Your relays", "goto-dashboard");
    if (!t) return `${d}${n}${this.renderError()}${r}${e ? "" : l}${a}`;
    const u = dt(t), c = `<div class="relays-answer ${u.level}"><strong>${o(u.headline)}</strong><span>${o(u.detail)}</span></div>`, b = `${d}${c}${n}${this.renderError()}${r}`;
    if (u.level === "unknown" || u.level === "stale") return `${b}${l}${a}`;
    const h = se(t, this.replicaRepairReplies, this.relaysNotKept), p = ie(h), m = h.missing.map((g) => g.url), w = m.length > 0 ? `<button class="${p || u.level === "safe" ? "secondary" : "primary"}" type="button" data-action="relays-send" data-relays="${o(m.join(" "))}" ${s}>${m.length === 1 ? "Send your account to this one" : `Send your account to these ${m.length}`}</button>` : "", N = !p && (u.level === "gone" || u.level === "danger") ? w : "", T = (g, me) => `<ul class="relay-list">${g.map((j) => this.renderRelayRow(j, "stop", me(j))).join("")}</ul>`, y = this.publicRelayList, B = (g) => o(g.map(R).join(", ")), we = `<p>Other Nostr apps read this to find your posts. A short list can make them faster.</p>${y ? y.now.length === 0 ? "<p>You have no public list, or no relay answered with it.</p>" : y.short ? `<p><strong>Now (${y.now.length}):</strong> ${B(y.now)}</p><p><strong>Shorter list (${y.short.length}):</strong> ${B(y.short)}</p>${y.yours > 0 ? `<p>${y.yours} you added ${y.yours === 1 ? "stays" : "stay"}.</p>` : ""}<p>Posts that are only on a relay left out can be harder to find.</p><button class="secondary" type="button" data-action="relays-public-save" ${s}>Publish the shorter list</button>` : `<p><strong>Now (${y.now.length}):</strong> ${B(y.now)}</p><p>There is nothing to shorten.</p>` : `<button class="secondary" type="button" data-action="relays-public" ${s}>Show my public list</button>`}`;
    return `
      ${b}
      ${N}
      ${p ? `<button class="primary" type="button" data-action="relays-tidy" ${s}>${o(p.words)}</button>` : ""}
      ${h.missing.length > 0 ? `<section class="relay-group"><h3>Missing a copy</h3>${T(h.missing, () => !1)}${N ? "" : w}</section>` : ""}
      ${h.later.length > 0 ? '<p class="small">BitRelay has no room for a copy today. BitLogin tries again another day.</p>' : ""}
      ${h.notWorking.length > 0 ? `<section class="relay-group"><h3>Trouble right now</h3>${T(h.notWorking, (g) => g.advised)}</section>` : ""}
      ${h.keeping.length > 0 ? `<details class="relay-fold"><summary>Keeping your account <span>${h.keeping.length}</span></summary>${T(h.keeping.map((g) => ({ ...g, says: "" })), () => !1)}</details>` : ""}
      ${t.stopped.length > 0 ? `<details class="relay-fold"><summary>You stopped using <span>${t.stopped.length}</span></summary><ul class="relay-list">${t.stopped.map((g) => this.renderRelayRow({ url: g, name: R(g), says: "Gets no new copies", advised: !1, technical: [] }, "use", !0)).join("")}</ul><p>If you change your password, these still get one note that ends the old one.</p></details>` : ""}
      <details class="relay-fold"${this.relayTyped ? " open" : ""}>
        <summary>Add a relay</summary>
        <form data-form="relays-add" autocomplete="off">
          <label for="relay-address">Its address</label>
          <input id="relay-address" name="relay-address" type="text" inputmode="url" autocapitalize="none" spellcheck="false" placeholder="wss://relay.example" value="${o(this.relayTyped)}" ${s}>
          <button class="secondary" type="submit" ${s}>Test it and add it</button>
        </form>
        <p>A new device doesn't look there when you sign in, so it counts as an extra copy.</p>
        <p>It's tried first with a sealed test record, which has nothing of yours in it.</p>
      </details>
      <details class="relay-fold"${y ? " open" : ""}><summary>Your public list of relays</summary>${we}</details>
      <p class="small">When you stop using a relay, it gets no new copies of your account. A new device still looks there when you sign in, so an old copy can be found.</p>
      ${l}
      <p class="small">Checked at ${o(new Date(t.checkedAt * 1e3).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }))}.</p>
      ${a}
    `;
  }
  async handleSignTestEvent() {
    try {
      const e = await this.signEvent({ kind: 1, content: `Hello from BitLogin at ${(/* @__PURE__ */ new Date()).toISOString()}` });
      this.lastSignedEventJson = JSON.stringify(e, null, 2), this.render();
    } catch (e) {
      this.fail(e);
    }
  }
  async handleRevealNsec() {
    if (this.hasAttribute("fresh-secrets") && Date.now() - this.provedAt > 5 * 6e4) {
      this.revealNeedsProof = !0, this.render();
      return;
    }
    this.revealNeedsProof = !1;
    const { nsec: e } = await this.worker.exportIdentity();
    this.exportedNsec = e, this.render();
  }
  /**
   * A redraw nobody pressed for, on these screens only: it waits for a press in hand, which it would lose
   * (heldPress.ts), and the button in focus stays in focus. Never for a screen that asks for a yes to something: a
   * question that has changed is drawn at once, and a press on the old one is lost (heldPress.test.ts keeps the list).
   */
  renderBehind(...e) {
    const t = () => {
      e.includes(this.screen) && Qt(this.root, () => this.render());
    };
    this.presses ? this.presses.redraw(t) : t();
  }
  render() {
    const e = this.pendingSuccessLabel ? this.renderSuccessOverlay(this.pendingSuccessLabel) : "";
    this.root.innerHTML = `<div class="card">${this.renderScreen()}${e}</div>`, this.toggleAttribute("data-alone", this.screen !== "dashboard" && this.screen !== "welcome" || this.leaveSaidAt !== null);
    for (const s of this.root.querySelectorAll("img[data-avatar]"))
      s.addEventListener("error", () => s.replaceWith(document.createTextNode(s.dataset.avatar ?? "?")), { once: !0 });
    this.exposeParts();
    const t = this.screen === "phone" ? this.phoneOffer : null;
    this.sayCode(!!t && (!t.scanned || t.number !== void 0));
  }
  /**
   * What a press at the foot of a long view brings ("Sign out", or a view from the account's list), seen and heard by
   * whoever pressed it: what takes its place begins above it, and the button that had the focus is gone.
   */
  inSight() {
    const e = this.root.querySelector(".card");
    if (!e) return;
    const t = e.querySelector("h2");
    t && (t.tabIndex = -1, t.focus({ preventScroll: !0 })), e.getBoundingClientRect().top < (parseFloat(getComputedStyle(e).scrollMarginTop) || 0) && e.scrollIntoView({ block: "start" });
  }
  codeSaid = !1;
  /** Said only where it changes, and taken back only by the element that said it (browserTold.ts). */
  sayCode(e) {
    e !== this.codeSaid && (this.codeSaid = e, Ie(e));
  }
  /**
   * Who is signed in, for the signed-in view: a picture (or a letter), the name from their own signed profile,
   * and the whole key. The profile is asked for once per account, behind the view; the view is drawn again when
   * it arrives. Everything from a profile is escaped, and a picture is only ever an https address the worker
   * cleaned.
   */
  /** The claim on the account page: the one-time offer, BitRelay's own disclosure to confirm, and how it went. */
  renderBitrelay(e) {
    const t = '<button class="link-inline" type="button" data-action="bitrelay-close">Close</button>';
    switch (e.t) {
      case "offer":
        return e.once ? `<div class="notice info" data-bitrelay-offer>Your account can have more free storage on BitRelay, BitBlocks' own server: ${O()}. <button class="link-inline" type="button" data-action="bitrelay-begin">See what it means</button> <button class="link-inline" type="button" data-action="bitrelay-not-now">Not now</button></div>` : "";
      case "working":
        return '<div class="notice info" data-bitrelay-working><span class="spinner"></span>Asking BitRelay…</div>';
      case "confirm":
        return `<div class="notice info" data-bitrelay-confirm>
            <p><strong>More storage on BitRelay, free:</strong> ${o(O(e.plan.liveBytes))}. ${V}</p>
            <p class="small" style="white-space:pre-wrap" data-bitrelay-disclosure>${o(e.disclosure)}</p>
            ${e.keySaved ? `<label class="checkbox-row"><input type="checkbox" id="bitrelay-key-saved" /> I've saved this account's private key somewhere separate (from <button class="link-inline" type="button" data-action="goto-export">Export identity</button>).</label>` : ""}
            <button class="primary" type="button" data-action="bitrelay-claim">Get more storage</button>
            <button class="link-inline" type="button" data-action="bitrelay-close">Not now</button>
          </div>`;
      case "done":
        return `<div class="notice info" data-bitrelay-done>Done: your account has more storage on BitRelay. ${t}</div>`;
      case "later":
        return `<div class="notice info" data-bitrelay-later>BitRelay is taking no more claims today. Your yes is kept, and the storage is added on a later visit; nothing is lost. ${t}</div>`;
      case "clock":
        return `<div class="notice warn" data-bitrelay-clock>BitRelay says this device's clock looks wrong. Set the date and time to automatic, then try again. <button class="link-inline" type="button" data-action="bitrelay-begin">Try again</button></div>`;
      case "unavailable":
        return `<div class="notice warn" data-bitrelay-unavailable>BitRelay didn't answer. Your account is fine; you can try again later. ${t}</div>`;
      default:
        return "";
    }
  }
  renderWho() {
    const e = this.session;
    if (!e) return "";
    e.method === "bitlogin" && this.profileAsked !== e.publicKey && (this.profileAsked = e.publicKey, this.fetchProfile(e.publicKey));
    const t = this.profile?.pubkey === e.publicKey ? this.profile.found : null, s = t?.name || (e.method === "bitlogin" ? this.loginName : "") || "";
    return `
      <div class="who">
        <span class="who-pic" aria-hidden="true">${this.renderAvatar(s, t?.picture)}</span>
        <div class="who-text">
          ${s ? `<p class="who-name">${o(s)}</p>` : ""}
          ${t?.about ? `<p class="small who-about">${o(t.about)}</p>` : ""}
          <p class="pubkey">${o(e.npub)}</p>
        </div>
      </div>`;
  }
  /** The name shown for this account: its profile's, or the login name it was signed in with. */
  shownName(e) {
    return (this.profile?.pubkey === e ? this.profile.found : null)?.name || (this.session?.method === "bitlogin" ? this.loginName : "") || "";
  }
  async fetchProfile(e) {
    try {
      const t = (await this.worker.loadProfile({})).profile ?? null;
      if (this.session?.publicKey !== e) return;
      this.profile = { pubkey: e, found: t }, (t?.name || t?.picture) && v(e, { name: t.name || this.shownName(e), picture: t.picture }), t && this.renderBehind("dashboard");
    } catch {
      this.profileAsked === e && (this.profileAsked = "");
    }
  }
  /**
   * Stamps `part` attributes onto the freshly rendered markup so a host page can
   * theme the widget through the shadow boundary with `bitlogin-auth::part(...)`
   * -- structural styling (padding, borders, shadows, layout) that the `:host`
   * CSS custom properties (see styles.ts) can't reach. Custom properties remain
   * the first tool for colours/radius/font; parts are the escape hatch for
   * matching a host design system without the widget looking pasted in.
   *
   * Done here, once per render, rather than inline on ~60 rendered elements:
   * the markup is regenerated on every render(), and mapping by existing class
   * keeps new buttons/notices exposed automatically instead of drifting. The
   * exposed set is a documented contract (README "Theming") -- keep the names
   * stable. Purely decorative nodes (success overlay, spinner) stay unexposed.
   */
  exposeParts() {
    const e = (s, ...n) => s.setAttribute("part", n.join(" ")), t = this.root.querySelector(".card");
    t && e(t, "card"), this.root.querySelectorAll("button, a").forEach((s) => {
      s.classList.contains("primary") ? e(s, "button", "button-primary") : s.classList.contains("secondary") ? e(s, "button", "button-secondary") : s.classList.contains("link") || s.classList.contains("link-inline") ? e(s, "link") : e(s, "button");
    }), this.root.querySelectorAll("input").forEach((s) => {
      e(s, s.type === "checkbox" ? "checkbox" : "input");
    }), this.root.querySelectorAll("h2").forEach((s) => e(s, "heading")), this.root.querySelectorAll(".sub, .small, .field-hint").forEach((s) => e(s, "text")), this.root.querySelectorAll(".notice").forEach((s) => {
      const n = s.classList.contains("warn") ? "notice-warn" : s.classList.contains("error") ? "notice-error" : s.classList.contains("info") ? "notice-info" : null;
      n ? e(s, "notice", n) : e(s, "notice");
    });
  }
  renderSuccessOverlay(e) {
    return `
      <div class="success-overlay" data-success-overlay>
        <span class="success-stamp">
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <defs>
              <linearGradient id="bl-success-brass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#e6c481" />
                <stop offset="1" stop-color="#b3924a" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="21" fill="none" stroke="url(#bl-success-brass)" stroke-width="2.5" />
            <path d="M27 32.5l3.6 3.6L38 28.2" fill="none" stroke="url(#bl-success-brass)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <p class="success-label">${o(e)}</p>
      </div>
    `;
  }
  /**
   * Navigates to `screen` and briefly stamps it with the same brass-ring-and-checkmark mark
   * used in the logo, for the handful of moments that are a genuine security-relevant success
   * -- signing in, creating an account, recovering one, or rotating a password -- rather than
   * every validation step or navigation. It covers the screen for 0.3 s and fades in 0.2 s
   * (styles.ts), and takes every press until it is gone: a button that can't be seen isn't
   * pressed. A JS timer (not just the CSS animation) guarantees it's removed.
   */
  flashSuccess(e, t) {
    this.goto(e), this.successDismissTimer !== null && clearTimeout(this.successDismissTimer), this.pendingSuccessLabel = t, this.render(), this.successDismissTimer = setTimeout(() => {
      this.pendingSuccessLabel = null, this.successDismissTimer = null, this.root.querySelector("[data-success-overlay]")?.remove();
    }, window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? Bt : Tt);
  }
  /** Screen header with an icon back button, replacing the dangling "Back"
   *  link every pre-auth screen used to end with -- back navigation belongs
   *  where the eye starts, not after the form. */
  renderScreenHead(e, t = "goto-welcome") {
    return `
      <div class="screen-head">
        <button class="icon-back" type="button" data-action="${t}" aria-label="Back">${Ot}</button>
        <h2>${e}</h2>
      </div>`;
  }
  renderError() {
    return this.errorMessage ? `<div class="notice error">${o(this.errorMessage)}</div>` : "";
  }
  renderWarnings() {
    return this.sessionWarnings.map((e) => `<div class="notice warn">${o(e)}</div>`).join("");
  }
  /** The widget's own brand lockup (mark + wordmark), inlined as vector paths rather than
   * relying on the host page having loaded any particular font -- shown once, on the
   * welcome screen, as the widget's one branding moment. */
  renderBrandLockup() {
    return '<svg class="brand-lockup" xmlns="http://www.w3.org/2000/svg" viewBox="0 -74.8 511.6 103.3" role="img" aria-label="BitLogin"> <defs> <linearGradient id="bl-lockup-seal" x1="0" y1="0" x2="1" y2="1"> <stop offset="0" stop-color="#8368ff" /> <stop offset="1" stop-color="#6a4de8" /> </linearGradient> <linearGradient id="bl-lockup-brass" x1="0" y1="0" x2="1" y2="1"> <stop offset="0" stop-color="#e6c481" /> <stop offset="1" stop-color="#b3924a" /> </linearGradient> </defs> <g transform="translate(0 -61.88) scale(1.3496)"> <circle cx="32" cy="32" r="21" fill="none" stroke="url(#bl-lockup-brass)" stroke-width="2.5" /> <circle cx="32" cy="32" r="14.5" fill="url(#bl-lockup-seal)" /> <path d="M27 32.5l3.6 3.6L38 28.2" fill="none" stroke="url(#bl-lockup-brass)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /> </g> <g transform="translate(92.50 0)"> <path d="M68.55 -16.85Q68.55 -9.4 62.13 -4.7Q55.7 0 42.85 0L8.2 0Q6.65 0 5.93 -0.62Q5.2 -1.25 5.2 -2.3Q5.2 -4.2 7.3 -4.85L10.15 -5.5Q11.4 -5.85 12.03 -6.55Q12.65 -7.25 12.65 -8.35L12.65 -61.65Q12.65 -62.75 12.03 -63.45Q11.4 -64.15 10.15 -64.5L7.3 -65.15Q5.2 -65.8 5.2 -67.7Q5.2 -68.8 5.93 -69.4Q6.65 -70 8.2 -70L35.2 -70Q44.5 -70 51.08 -67.45Q57.65 -64.9 61.1 -60.37Q64.55 -55.85 64.55 -49.8Q64.55 -44.75 61.73 -40.8Q58.9 -36.85 53.35 -34.58Q47.8 -32.3 39.65 -32.3L42.45 -33.85Q50.4 -33.85 56.25 -31.67Q62.1 -29.5 65.33 -25.67Q68.55 -21.85 68.55 -16.85ZM37.15 -30.45L23.8 -30.45L23.8 -34.5L35.9 -34.5Q40.35 -34.5 43.45 -36.18Q46.55 -37.85 48.15 -41.1Q49.75 -44.35 49.75 -49Q49.75 -53.95 47.78 -57.62Q45.8 -61.3 42 -63.35Q38.2 -65.4 32.7 -65.4L28.15 -65.4L28.15 -9.45Q28.15 -7 29.68 -5.8Q31.2 -4.6 34.15 -4.6L39.45 -4.6Q43.9 -4.6 46.93 -6.15Q49.95 -7.7 51.5 -10.57Q53.05 -13.45 53.05 -17.25Q53.05 -23.25 48.98 -26.85Q44.9 -30.45 37.15 -30.45ZM94.5 -45.1L94.5 -8Q94.5 -6.45 94.93 -5.72Q95.35 -5 96.25 -4.7L98.15 -4.2Q99.1 -3.9 99.55 -3.37Q100 -2.85 100 -2.05Q100 -1.1 99.35 -0.55Q98.7 0 97.25 0L77.55 0Q76.15 0 75.5 -0.55Q74.85 -1.1 74.85 -2.05Q74.85 -2.8 75.3 -3.32Q75.75 -3.85 76.7 -4.2L78.65 -4.7Q79.55 -5.05 79.98 -5.75Q80.4 -6.45 80.4 -8L80.4 -36.65Q80.4 -37.95 80.03 -38.5Q79.65 -39.05 78.8 -39.2L76.15 -39.4Q75.25 -39.6 74.85 -40.05Q74.45 -40.5 74.45 -41.2Q74.45 -42.05 74.93 -42.55Q75.4 -43.05 76.75 -43.55L86.05 -46.95Q88 -47.65 89.18 -47.95Q90.35 -48.25 91.15 -48.25Q92.85 -48.25 93.68 -47.37Q94.5 -46.5 94.5 -45.1ZM86.35 -55.9Q82.35 -55.9 79.93 -57.97Q77.5 -60.05 77.5 -63.4Q77.5 -66.75 79.93 -68.78Q82.35 -70.8 86.35 -70.8Q90.4 -70.8 92.83 -68.78Q95.25 -66.75 95.25 -63.4Q95.25 -60.05 92.83 -57.97Q90.4 -55.9 86.35 -55.9ZM108.9 -42.45L106.6 -43.15Q105.4 -43.55 104.9 -44.07Q104.4 -44.6 104.4 -45.3Q104.4 -46.3 105.08 -46.82Q105.75 -47.35 106.9 -47.35L109.95 -47.35Q111.15 -47.35 111.95 -47.8Q112.75 -48.25 113.6 -49.4L119.05 -57.05Q120.1 -58.35 121.05 -58.95Q122 -59.55 122.95 -59.55Q124 -59.55 124.6 -58.9Q125.2 -58.25 125.2 -57L125.2 -14.25Q125.2 -10.75 126.58 -8.9Q127.95 -7.05 130.4 -7.05Q132.25 -7.05 133.28 -7.77Q134.3 -8.5 134.9 -9.45Q135.5 -10.4 136.08 -11.12Q136.65 -11.85 137.55 -11.9Q138.3 -11.9 138.73 -11.4Q139.15 -10.9 139.15 -9.75Q139.1 -6.9 137.28 -4.45Q135.45 -2 132.2 -0.47Q128.95 1.05 124.8 1.05Q118.4 1.05 114.78 -2.18Q111.15 -5.4 111.15 -11.9L111.15 -39.5Q111.15 -40.8 110.63 -41.42Q110.1 -42.05 108.9 -42.45ZM119.65 -42.4L119.65 -47.35L136.2 -47.35Q137.35 -47.35 138.03 -46.87Q138.7 -46.4 138.7 -45.5Q138.7 -44.2 137.4 -43.3Q136.1 -42.4 133.2 -42.4ZM174.95 -65.15L172.1 -64.5Q170.9 -64.15 170.25 -63.45Q169.6 -62.75 169.6 -61.65L169.6 -8.55Q169.6 -6.65 170.7 -5.82Q171.8 -5 174.05 -5L182.35 -5Q185.2 -5 187.2 -5.77Q189.2 -6.55 190.8 -8.5Q192.4 -10.45 194.05 -14.05L197.05 -20.95Q197.65 -22.2 198.53 -22.62Q199.4 -23.05 200.55 -22.75Q201.75 -22.45 202.25 -21.62Q202.75 -20.8 202.35 -19.4L197.85 -1.8Q197.3 0.05 196.48 0.95Q195.65 1.85 194.05 1.85Q193 1.85 191.98 1.4Q190.95 0.95 189.73 0.48Q188.5 0 186.65 0L149.7 0Q148.15 0 147.43 -0.62Q146.7 -1.25 146.7 -2.3Q146.7 -4.2 148.8 -4.85L151.65 -5.5Q152.85 -5.85 153.5 -6.55Q154.15 -7.25 154.15 -8.35L154.15 -61.65Q154.15 -62.75 153.5 -63.45Q152.85 -64.15 151.65 -64.5L148.8 -65.15Q146.7 -65.8 146.7 -67.7Q146.7 -68.8 147.43 -69.4Q148.15 -70 149.7 -70L174.05 -70Q175.6 -70 176.33 -69.4Q177.05 -68.8 177.05 -67.7Q177.05 -65.8 174.95 -65.15ZM234.65 -48.5Q242.4 -48.5 248.25 -45.35Q254.1 -42.2 257.38 -36.58Q260.65 -30.95 260.65 -23.5Q260.65 -16.45 257.27 -10.85Q253.9 -5.25 247.95 -2Q242 1.25 234.15 1.25Q226.45 1.25 220.63 -1.95Q214.8 -5.15 211.5 -10.77Q208.2 -16.4 208.2 -23.75Q208.2 -30.9 211.58 -36.47Q214.95 -42.05 220.9 -45.28Q226.85 -48.5 234.65 -48.5ZM238.2 -4Q241.6 -4.5 243.68 -7.12Q245.75 -9.75 246.33 -14.35Q246.9 -18.95 245.7 -25.4Q244.55 -31.85 242.35 -36.02Q240.15 -40.2 237.15 -42.05Q234.15 -43.9 230.65 -43.3Q227.2 -42.75 225.13 -40.12Q223.05 -37.5 222.53 -32.93Q222 -28.35 223.15 -21.85Q224.3 -15.45 226.5 -11.27Q228.7 -7.1 231.7 -5.25Q234.7 -3.4 238.2 -4ZM299.9 -4.6Q292.95 -5.6 289.83 -6.37Q286.7 -7.15 285.9 -7.85Q285.1 -8.55 285.1 -9.3Q285.1 -10.1 285.75 -10.8Q286.4 -11.5 287.9 -12.15L286.85 -12.95Q281.9 -12.45 279.08 -11.12Q276.25 -9.8 275.08 -7.95Q273.9 -6.1 273.9 -4Q273.9 -1.6 275.33 0.1Q276.75 1.8 280.65 3.13Q284.55 4.45 292.05 5.55Q298.15 6.45 301.55 7.48Q304.95 8.5 306.3 9.8Q307.65 11.1 307.65 12.85Q307.65 15.05 306.25 16.63Q304.85 18.2 301.8 19.03Q298.75 19.85 293.7 19.85Q284.9 19.85 281.35 17.23Q277.8 14.6 277.8 10.3Q277.8 7.95 279.77 6.08Q281.75 4.2 285.5 3.6L284.7 2.1Q274.75 3.3 270.9 6.35Q267.05 9.4 267.05 13.35Q267.05 16.55 269.35 19.08Q271.65 21.6 276.97 23.05Q282.3 24.5 291.35 24.5Q305.3 24.5 312.68 20.13Q320.05 15.75 320.05 8.9Q320.05 5.15 318.13 2.5Q316.2 -0.15 311.77 -1.87Q307.35 -3.6 299.9 -4.6ZM301.05 -43.3L304.3 -42.85Q306.15 -46.5 307.35 -47.75Q308.55 -49 310.15 -49Q311.6 -49 312.43 -48.28Q313.25 -47.55 313.9 -46.6Q314.55 -45.65 315.45 -44.92Q316.35 -44.2 317.95 -44.2Q320.25 -44.2 321.6 -45.87Q322.95 -47.55 322.95 -50.3Q322.95 -53.4 320.95 -55.17Q318.95 -56.95 315.8 -56.95Q311.95 -56.95 308.52 -54.42Q305.1 -51.9 302.75 -46.8ZM315.9 -30.45Q315.9 -35.5 313.13 -39.58Q310.35 -43.65 305.23 -46Q300.1 -48.35 293 -48.35Q285.7 -48.35 280.22 -45.9Q274.75 -43.45 271.72 -39.08Q268.7 -34.7 268.7 -28.9Q268.7 -23.85 271.47 -19.78Q274.25 -15.7 279.4 -13.35Q284.55 -11 291.65 -11Q298.95 -11 304.43 -13.45Q309.9 -15.9 312.9 -20.28Q315.9 -24.65 315.9 -30.45ZM290.5 -44.1Q294.8 -44.4 297.55 -40.7Q300.3 -37 301.1 -30Q301.9 -23.15 300.08 -19.45Q298.25 -15.75 294.1 -15.45Q291.25 -15.3 289.05 -16.87Q286.85 -18.45 285.45 -21.67Q284.05 -24.9 283.5 -29.55Q283 -34.15 283.63 -37.3Q284.25 -40.45 286 -42.17Q287.75 -43.9 290.5 -44.1ZM345.55 -45.1L345.55 -8Q345.55 -6.45 345.98 -5.72Q346.4 -5 347.3 -4.7L349.2 -4.2Q350.15 -3.9 350.6 -3.37Q351.05 -2.85 351.05 -2.05Q351.05 -1.1 350.4 -0.55Q349.75 0 348.3 0L328.6 0Q327.2 0 326.55 -0.55Q325.9 -1.1 325.9 -2.05Q325.9 -2.8 326.35 -3.32Q326.8 -3.85 327.75 -4.2L329.7 -4.7Q330.6 -5.05 331.03 -5.75Q331.45 -6.45 331.45 -8L331.45 -36.65Q331.45 -37.95 331.08 -38.5Q330.7 -39.05 329.85 -39.2L327.2 -39.4Q326.3 -39.6 325.9 -40.05Q325.5 -40.5 325.5 -41.2Q325.5 -42.05 325.97 -42.55Q326.45 -43.05 327.8 -43.55L337.1 -46.95Q339.05 -47.65 340.23 -47.95Q341.4 -48.25 342.2 -48.25Q343.9 -48.25 344.73 -47.37Q345.55 -46.5 345.55 -45.1ZM337.4 -55.9Q333.4 -55.9 330.98 -57.97Q328.55 -60.05 328.55 -63.4Q328.55 -66.75 330.98 -68.78Q333.4 -70.8 337.4 -70.8Q341.45 -70.8 343.88 -68.78Q346.3 -66.75 346.3 -63.4Q346.3 -60.05 343.88 -57.97Q341.45 -55.9 337.4 -55.9ZM377.2 -45.1L377.2 -8Q377.2 -6.45 377.65 -5.75Q378.1 -5.05 379 -4.7L380.8 -4.2Q382.4 -3.55 382.4 -2.2Q382.4 0 379.6 0L360.3 0Q358.9 0 358.25 -0.55Q357.6 -1.1 357.6 -2.05Q357.6 -2.8 358.03 -3.32Q358.45 -3.85 359.4 -4.2L361.4 -4.7Q362.3 -5.05 362.73 -5.75Q363.15 -6.45 363.15 -8L363.15 -36.65Q363.15 -37.95 362.78 -38.5Q362.4 -39.05 361.55 -39.2L358.9 -39.4Q358 -39.6 357.6 -40.05Q357.2 -40.5 357.2 -41.2Q357.2 -42.05 357.67 -42.55Q358.15 -43.05 359.5 -43.55L368.8 -46.95Q370.7 -47.65 371.85 -47.95Q373 -48.25 374.05 -48.25Q375.6 -48.25 376.4 -47.37Q377.2 -46.5 377.2 -45.1ZM375.7 -33.95L373.4 -36.3L375.35 -38.05Q381.7 -43.85 386.42 -46.17Q391.15 -48.5 395.3 -48.5Q401.75 -48.5 405.67 -44.4Q409.6 -40.3 409.6 -33.4L409.6 -8.15Q409.6 -6.5 410.08 -5.75Q410.55 -5 411.5 -4.7L413.25 -4.2Q414.25 -3.85 414.67 -3.32Q415.1 -2.8 415.1 -2.05Q415.1 -1.1 414.45 -0.55Q413.8 0 412.4 0L393.05 0Q390.25 0 390.25 -2.2Q390.25 -3.55 391.8 -4.2L393.7 -4.7Q394.7 -5.05 395.13 -5.8Q395.55 -6.55 395.55 -8.15L395.55 -31.35Q395.55 -35.75 393.4 -37.93Q391.25 -40.1 387.65 -40.1Q385.4 -40.1 382.88 -39.05Q380.35 -38 377.7 -35.7Z" fill="currentColor" /> </g> </svg>';
  }
  renderScreen() {
    switch (this.screen) {
      case "welcome": {
        const e = (r, a, l, d, u = !1) => `
          <button class="option-row" type="button" data-action="${r}" ${u ? "disabled" : ""}>
            <span class="option-icon">${a}</span>
            <span class="option-text"><span>${l}</span><span class="option-sub">${d}</span></span>
          </button>`, t = ne() ? e(
          "extension-signin",
          S.extension,
          this.busy ? "Asking your extension…" : "Nostr extension",
          "Use the signer extension in this browser",
          this.busy
        ) : "", s = Oe() && (!this.startAtSignIn || this.passkeyHere === !0) ? e(
          "goto-passkey",
          S.passkey,
          "Continue with a passkey",
          "Kept in your phone or browser's password manager"
        ) : "", n = this.moreOptionsOpen ? `<div class="option-menu">
              <div class="option-group-label">Use an account you already have</div>
              ${s}
              ${t}
              ${e("goto-bunker", S.remote, "Remote signer", "Scan a code with Amber or another signer app")}
              ${e("goto-import", S.importKey, "Import a Nostr key", "Stores an encrypted copy of your key on public relays")}
              ${e("goto-recover", S.recover, "Recover account", "Sign back in with your 12-word recovery phrase")}
              ${e("goto-restore-file", S.recover, "Restore from an export file", "Use a file you saved from BitLogin")}
            </div>` : "";
        return `
          ${this.renderBrandLockup()}
          <p class="sub">A portable Nostr identity with a familiar login name and password.</p>
          ${this.renderError()}
          ${this.accounts.length > 0 && !this.session ? `<div class="account-list" data-continue-as>
                   <p class="small">Continue as an account kept on this device:</p>
                   ${this.renderAccountRows(!0)}
                 </div>
                 <div class="divider"></div>` : ""}
          ${this.phoneHere && this.phoneFirst ? '<button class="primary" type="button" data-action="goto-phone">Sign in using phone</button>' : ""}
          <button class="${this.phoneHere && this.phoneFirst ? "secondary" : "primary"}" data-action="goto-login">Sign in</button>
          ${this.phoneHere && !this.phoneFirst ? '<button class="secondary" type="button" data-action="goto-phone">Sign in using phone</button>' : ""}
          <button class="secondary" data-action="goto-create">Create account</button>
          <button class="options-toggle ${this.moreOptionsOpen ? "open" : ""}" type="button" data-action="toggle-more" aria-expanded="${this.moreOptionsOpen}">
            More sign-in options ${It}
          </button>
          ${n}
        `;
      }
      case "passkey":
        return `
          ${this.renderScreenHead("Use a passkey")}
          <p class="sub">A passkey kept in your phone, browser, or security key — usually synced by your Google or Apple account. This site needs no setup and runs no server; the passkey itself unlocks your Nostr account.</p>
          ${this.renderError()}
          <button class="primary" type="button" data-action="passkey-auth" ${this.busy ? "disabled" : ""}>
            ${this.busy ? '<span class="spinner"></span>Waiting for your passkey…' : "Use my passkey"}
          </button>
          <button class="secondary" type="button" data-action="passkey-register" ${this.busy ? "disabled" : ""}>Create a new passkey</button>
          <p class="small">First time here? "Use my passkey" also works — if this passkey has no account on this site yet, you'll be taken to set one up.</p>
        `;
      case "passkey-create":
        return `
          ${this.renderScreenHead("Almost there")}
          <p class="sub">Your passkey is ready — it will unlock this account from now on, with nothing stored anywhere else. Choose how to set up the account's identity:</p>
          ${this.renderError()}
          <button class="primary" type="button" data-action="passkey-new" ${this.busy ? "disabled" : ""}>
            ${this.busy ? '<span class="spinner"></span>Creating your account…' : "Create a fresh identity"}
          </button>
          <button class="secondary" type="button" data-action="passkey-import" ${this.busy ? "disabled" : ""}>I already have a Nostr key</button>
          <p class="small">Next you'll save a 12-word recovery phrase. It's the only way back if you ever lose the passkey, so it isn't optional — and it's the same phrase that lets you take full control of this account, or leave for any other Nostr app, without losing your identity.</p>
        `;
      case "extension-confirm":
        return `
          ${this.renderScreenHead("Sign in with your extension")}
          <p class="sub">Your Nostr signer extension reports this identity:</p>
          <div class="credential-box">${o(this.extensionPreviewNpub)}</div>
          <p>Check the account above. Your extension signs for you until you log out or leave this page.</p>
          <details class="approval-info">
            <summary>More info</summary>
            <p class="small">An extension can hold more than one identity. Your private key stays in your extension. Wallet connections, password changes and recovery require a BitLogin account.</p>
          </details>
          ${this.renderError()}
          <button class="primary" type="button" data-action="extension-continue">This is me — continue</button>
        `;
      case "phone": {
        const e = this.phoneOffer, t = this.phoneSaid ? `<p class="sub" role="status">${o(this.phoneSaid)}</p>` : "", s = e?.scanned ? e.number !== void 0 ? `<p class="phone-number">Tap <strong data-phone-number>${Ye(e.number)}</strong> on your phone.</p>
               <p class="small">Then your phone asks whether to sign this device in. Nothing is typed here.</p>` : '<p class="sub"><span class="spinner"></span>Your phone shows a number in a moment.</p>' : this.phoneScanReady ? `<p class="sub">Show this device the code on your phone. On your phone, open <strong>${o(new URL(Z(location.origin, document.documentElement.dataset.pairAt)).host)}/pair</strong> : it shows a code.</p>
               <button class="primary" type="button" data-action="phone-scan">Scan your phone's code</button>
               <details class="small other-ways" data-other-ways${this.phoneOtherOpen ? " open" : ""}>
                 <summary>Other ways to sign in</summary>
                 <button class="secondary" type="button" data-action="phone-typed">Show a code to type on your phone instead</button>
               </details>` : e ? `<p class="sub">On your phone, scan this, or open <strong>${o(new URL(e.url).host)}/pair</strong> and type the code.</p>
             <div class="qr-wrap" aria-hidden="true" data-phone-url="${o(e.url)}">${re(e.url, "A QR code for your phone", () => this.render()) ?? '<span class="spinner"></span>'}</div>
             <p class="phone-code" data-phone-code aria-label="The code">${o(e.code)}</p>
             ${e.number !== void 0 ? `<p class="phone-number">Your phone asks: <strong data-phone-number>${e.number}</strong></p>` : ""}
             <p class="small">The code lasts ${e.minutes} minutes and works once. Your phone has to be signed in to BitLogin.</p>` : this.phoneScanning ? (
          // The typed code in view while the scan is open, and offered first once nothing is read (SCAN_NUDGE_MS).
          `<p class="sub"><span class="spinner"></span>${this.phoneScanSlow ? "Nothing read yet. Hold your phone's code in view, or show a code to type on your phone instead." : "Scanning. Hold your phone's code in view."}</p>
               <button class="${this.phoneScanSlow ? "primary" : "secondary"}" type="button" data-action="phone-typed">Show a code to type on your phone instead</button>`
        ) : this.phoneSaid ? '<button class="secondary" type="button" data-action="goto-phone">Show a new code</button>' : '<p class="sub"><span class="spinner"></span>Making a code for your phone…</p>';
        return `
          ${this.renderScreenHead("Sign in using phone", this.startAtSignIn ? "goto-login" : "goto-welcome")}
          ${t}
          ${s}
          <p class="small">Check that the address bar says ${o(location.host)}. Nothing is typed on this device.</p>
        `;
      }
      case "bunker-connect": {
        let e = "";
        if (this.bunkerAuthUrl)
          try {
            const s = new URL(this.bunkerAuthUrl).hostname;
            e = `<div class="notice info">Your signer asks you to approve this connection first.
               <a href="${o(this.bunkerAuthUrl)}" target="_blank" rel="noopener noreferrer">Open the approval page at ${o(s)}</a>, then return here.</div>`;
          } catch {
            e = "";
          }
        const t = this.bunkerConnectUri ? `<div class="qr-wrap" aria-live="polite">${re(this.bunkerConnectUri, "Nostr Connect QR code", () => this.render()) ?? '<span class="spinner"></span>'}</div>
             <button class="secondary" type="button" data-action="copy-bunker-uri">Copy connection code</button>
             <p class="small">Waiting for your signer to connect…</p>` : this.errorMessage ? '<button class="secondary" type="button" data-action="goto-bunker">Generate a new code</button>' : '<p class="sub"><span class="spinner"></span>Preparing connection code…</p>';
        return `
          ${this.renderScreenHead("Use a remote signer")}
          <p class="sub">Scan with a signer app on your phone (Amber, nsec.app, …). Your key stays in the signer; BitLogin only requests signatures.</p>
          ${this.renderError()}
          ${e}
          ${t}
          <div class="divider"></div>
          <form data-form="bunker-connect">
            <label for="bunkerUri">Or paste a bunker:// address</label>
            <input type="password" name="bunkerUri" id="bunkerUri" autocomplete="off" placeholder="bunker://…" />
            <button class="secondary" type="submit" ${this.busy ? "disabled" : ""}>
              ${this.busy ? '<span class="spinner"></span>Contacting your signer…' : "Connect"}
            </button>
          </form>
        `;
      }
      case "bunker-confirm":
        return `
          ${this.renderScreenHead("Remote signer connected")}
          <p class="sub">Your signer reports this identity:</p>
          <div class="credential-box">${o(this.pendingBunker?.npub ?? "")}</div>
          <p>Check the account above. Your remote signer signs for you until you log out or leave this page.</p>
          <details class="approval-info">
            <summary>More info</summary>
            <p class="small">Your signer keeps your private key and receives requests over relays. It can require approval for each signature. You can disconnect at any time. Wallet connections, password changes and recovery require a BitLogin account.</p>
          </details>
          ${this.renderError()}
          <button class="primary" type="button" data-action="bunker-continue">This is me — continue</button>
        `;
      case "restore-file":
        return `
          ${this.renderScreenHead("Restore from an export file")}
          <p class="sub">Choose a file you saved from BitLogin. It is read on this device, and you are taken to the next step.</p>
          ${this.renderError()}
          <label for="restoreFile">Export file</label>
          <input type="file" name="restoreFile" id="restoreFile" accept=".json,.txt,application/json,text/plain" ${this.busy ? "disabled" : ""} />
          <p class="small"><strong>Recovery export</strong> (bitlogin-recovery-export.json): restores the whole account, saved wallet connections included, even if no relay holds it any more. You will be asked for that account's 12-word recovery phrase: the file is sealed, and can't be opened without it.</p>
          <p class="small"><strong>Recovery phrase file</strong> (bitlogin-recovery-phrase.txt): its 12 words are filled in for you.</p>
          <p class="small"><strong>Key file</strong> (bitlogin-private-key.txt): holds your private key. BitLogin shows you the identity it belongs to, and you choose a new login name and password for it. It brings back the identity, not the old account's login name or saved wallet connections.</p>
        `;
      case "import-key": {
        const e = !!this.importPreviewNpub;
        return `
          ${this.renderScreenHead("Import an existing Nostr key")}
          <p class="sub">Use a Nostr identity you already have with a BitLogin login.</p>
          <div class="notice info" data-import-instead>
            <strong>Most people should start a fresh account instead.</strong>
            <p class="small">Importing puts an encrypted copy of your private key on public relays, for good. If you don't want that, don't import it:</p>
            <ul class="risk-list">
              <li><strong>Start a fresh account.</strong> BitLogin makes a new key for it, and your existing key is never involved. This is what we recommend for a key you care about.</li>
              <li><strong>Keep your key where it is.</strong> Sign in with a browser extension or a remote signer: they sign for you, and BitLogin never holds or stores the key.</li>
            </ul>
            <button class="secondary" type="button" data-action="goto-create">Create a fresh account instead</button>
            <button class="secondary" type="button" data-action="goto-welcome">Other ways to sign in</button>
          </div>
          <div class="notice warn" data-import-risk>
            <strong>If you import anyway: what happens to your key</strong>
            <ul class="risk-list">
              <li><strong>It is stored on public Nostr relays, encrypted.</strong> BitLogin has no server. So that you can sign in from any device, it encrypts your private key and publishes it to relays as notes: one opened by your login (a generated password, or your passkey), and one opened by a 12-word recovery phrase.</li>
              <li><strong>Anyone can download those notes.</strong> Nothing can limit how many guesses someone makes against them. What protects your key is the strength of the generated password and phrase, and the encryption itself.</li>
              <li><strong>It can't be taken back.</strong> A relay may keep its copy for good, even after you change your password or stop using BitLogin. If that password or phrase ever leaks, or the encryption is one day broken, whoever kept a copy has your key.</li>
              <li><strong>A Nostr key can't be changed.</strong> If this one is exposed, the identity is lost for good: its name, its followers and everything it signed.</li>
              <li><strong>Pasting a key into a web page is a risk of its own.</strong> Only do it on a BitLogin address you trust, and clear your clipboard afterward. BitLogin can't protect copies of this key that already exist elsewhere.</li>
            </ul>
          </div>
          ${this.renderError()}
          <form data-form="import-key">
            <label for="importKey">Your nsec or hex private key</label>
            <input type="password" name="importKey" id="importKey" autocomplete="off" placeholder="nsec1… or 64-character hex" required />
            <button class="secondary" type="submit" ${this.busy ? "disabled" : ""}>
              ${this.busy ? '<span class="spinner"></span>Checking…' : "Check key"}
            </button>
            <p class="small">Checking shows you which identity the key belongs to. Nothing is stored or sent until you finish setting up the account.</p>
          </form>
          ${e ? `<div class="notice info">This key's public identity:</div>
                 <div class="credential-box">${o(this.importPreviewNpub)}</div>
                 <label class="checkbox-row">
                   <input type="checkbox" id="import-ack-check" ${this.importAck ? "checked" : ""} />
                   I understand that an encrypted copy of this private key will be published to public relays, that it can't be taken back, and that my login password and recovery phrase are all that protect it.
                 </label>
                 <button class="primary" type="button" data-action="import-continue">This is my identity. Import it</button>` : ""}
        `;
      }
      case "create-name":
        return `
          ${this.renderScreenHead(this.guestFamily || this.pairedGuest ? "Make this your account" : this.importKey ? "Set up your login" : "Create your BitLogin")}
          <p class="sub">${this.importKey ? "Choose a login name for your imported identity. It's a convenience, not a secret." : "Choose a login name. It's a convenience, not a secret (it contributes no security)."}</p>
          ${this.renderError()}
          <form data-form="create-name">
            <label for="loginName">Login name</label>
            <input type="text" name="loginName" id="loginName" placeholder="adam" autocomplete="off" required minlength="3" maxlength="32" />
            <button class="primary" type="submit">Continue</button>
          </form>
        `;
      case "create-credential": {
        const e = this.busy ? `<span class="spinner"></span>${this.importKey ? "Importing…" : "Creating account…"}` : this.importKey ? "Import account" : "Create account";
        return `
          <h2>Your generated password</h2>
          <p class="sub">BitLogin generates your password because no server can rate-limit guesses against a downloadable encrypted file.</p>
          ${this.renderNewCredential("create-credential", this.generatedCredential, "Copy")}
          ${this.generatedCredential ? '<button class="secondary" type="button" data-action="regenerate-credential">Generate a different one</button>' : ""}
          ${this.renderError()}
          <form data-form="create-credential" autocomplete="on">
            ${this.renderSavableLogin(this.loginName, this.generatedCredential)}
            <label class="checkbox-row">
              <input type="checkbox" id="saved-check" ${this.savedCheckbox ? "checked" : ""} ${this.generatedCredential ? "" : "disabled"} />
              I have saved this password somewhere safe.
            </label>
            ${this.generatedCredential ? "" : '<p class="small" data-saved-wait>You can tick this once your password is shown above.</p>'}
            <button class="primary" type="submit" ${this.busy || !this.generatedCredential ? "disabled" : ""}>${e}</button>
          </form>
        `;
      }
      case "confirm-phrase":
        return `
          <h2>Save your 12 words</h2>
          ${this.phraseAgain ? `<div class="notice warn" role="status" data-words-first>Save your 12 words first. If you lose your ${this.phraseOfPasskey ? "passkey" : "password"}, they're the only way back in.</div>` : ""}
          <p class="sub">These 12 words can recover your identity if you forget your password or lose all your devices. We cannot recover these words for you.</p>
          <p class="small">${this.registeredByImport ? "Because you imported your own key, it is not contained in these words. The phrase can only find your account on the relays that store it, so after this you'll also confirm your private key is saved." : "Your identity is derived from these words, so they are a complete backup of it: they work even if every relay drops your account."}</p>
          <p class="small">Do not enter a Bitcoin or other cryptocurrency-wallet recovery phrase into BitLogin. This is a BitLogin-only phrase.</p>
          <div class="phrase-grid">
            ${this.recoveryPhrase.split(" ").map((e, t) => `<div class="phrase-word"><span>${t + 1}.</span>${o(e)}</div>`).join("")}
          </div>
          ${this.renderError()}
          ${this.renderPhraseWays()}
          ${this.renderLeaveStep()}
        `;
      case "verify-phrase":
        return `
          <h2>Check your 12 words</h2>
          <p class="sub">They're hidden now, so you can check that you saved them. Type the ones asked for below.</p>
          ${this.renderError()}
          <form data-form="verify-phrase">
            ${this.confirmSlots.map(
          (e) => `
              <label for="confirm-${e.index}">Word #${e.index + 1}</label>
              <input type="text" name="confirm-${e.index}" id="confirm-${e.index}" autocomplete="off" required />
            `
        ).join("")}
            <button class="primary" type="submit">Confirm and continue</button>
          </form>
          <button class="link" data-action="goto-confirm-phrase">Back to phrase</button>
        `;
      case "save-key":
        return `
          <h2>Keep your private key safe</h2>
          <p class="sub">Imported accounts are different. An account BitLogin creates can be rebuilt from its recovery phrase alone. Yours can't: this key (your <strong>nsec</strong>) came from outside, so the phrase only works while relays still hold your encrypted account, and relays can drop it. If that happens, this key is the only way back.</p>
          <p class="small">It's the key you just imported. Make sure the copy you have is stored safely, or save it again here.</p>
          <div class="credential-box" id="credential-box">${o(this.exportedNsec)}</div>
          <button class="secondary" type="button" data-action="copy-credential">Copy</button>
          <button class="secondary" type="button" data-action="download-key-backup">Download key file</button>
          <div class="notice warn">Anyone with this key controls your identity. Store it like your password: in a password manager or offline. Never paste it into a site you don't trust.</div>
          <button class="link" type="button" data-action="download-recovery-export">Also download the recovery export (safe to store anywhere; useless without your phrase)</button>
          ${this.renderError()}
          <form data-form="save-key">
            <label class="checkbox-row">
              <input type="checkbox" id="key-saved-check" ${this.keySavedCheckbox ? "checked" : ""} />
              I have saved both my recovery phrase and my private key.
            </label>
            <button class="primary" type="submit">Finish</button>
          </form>
          ${this.renderLeaveStep()}
        `;
      case "login":
        return `
          ${this.renderScreenHead("Sign in")}
          ${this.renderError()}
          ${this.phoneHere && this.phoneFirst ? `<button class="primary" type="button" data-action="goto-phone">Sign in using phone</button>
                 <p class="small">Nothing to type here: your phone signs this device in.</p>
                 <div class="divider"></div>` : ""}
          <form data-form="login" autocomplete="on">
            <label for="loginName">Login name</label>
            <input type="text" name="loginName" id="loginName" autocomplete="username" autocapitalize="none" spellcheck="false" required />
            <label for="password">Password</label>
            <input type="password" name="password" id="password" autocomplete="current-password" required />
            <div class="field-hint">
              <button class="link-inline" type="button" data-action="goto-recover">Forgot password?</button>
            </div>
            <button class="primary" type="submit" ${this.busy ? "disabled" : ""}>
              ${this.busy ? '<span class="spinner"></span>Signing in…' : "Sign in"}
            </button>
          </form>
          ${this.phoneHere && !this.phoneFirst ? '<button class="secondary" type="button" data-action="goto-phone">Sign in using phone</button>' : ""}
          ${this.startAtSignIn ? `<button class="secondary" type="button" data-action="goto-passkey" data-passkey-here ${this.passkeyHere === !0 ? "" : "hidden"}>Use a passkey instead</button>
                 <button class="link" type="button" data-action="goto-create">New here? Create an account</button>` : ""}
        `;
      case "recover-phrase":
        return `
          ${this.renderScreenHead("Recover with phrase")}
          <p class="sub">Enter your 12-word BitLogin recovery phrase.</p>
          <p class="small">Do not enter a Bitcoin or other cryptocurrency-wallet recovery phrase into BitLogin.</p>
          ${this.renderError()}
          <form data-form="recover-phrase">
            <label for="phrase">Recovery phrase</label>
            <input type="text" name="phrase" id="phrase" autocomplete="off" required placeholder="12 words separated by spaces" />
            <button class="secondary" type="button" data-action="words-file" ${this.busy ? "disabled" : ""}>Read them from my saved file</button>
            <input type="file" name="wordsFile" accept=".txt,.json,text/plain,application/json" hidden />
            <p class="small" data-phrase-read role="status"></p>
            <button class="primary" type="submit" ${this.busy ? "disabled" : ""}>
              ${this.busy ? '<span class="spinner"></span>Recovering…' : "Continue"}
            </button>
            <label for="offlineExportFile" style="margin-top:14px">Recovery export file, only if your account isn't found</label>
            <input type="file" name="offlineExportFile" id="offlineExportFile" accept=".json,application/json" />
            <p class="small">Needed if relays are unreachable or have dropped your account; the phrase above is still required either way. The file alone can never recover an account by itself.</p>
            <p class="small">If no relay holds your account any more, the phrase can still rebuild an identity BitLogin created. An imported key can't be rebuilt this way: go back and choose "Import a Nostr key" with your saved private key instead.</p>
            ${this.offlineExportFileNotice ? `<div class="notice ${this.offlineExportFile ? "info" : "warn"}">${o(this.offlineExportFileNotice)}</div>` : ""}
          </form>
        `;
      case "relays-slow": {
        const e = this.relaysSlow;
        return e ? `
          ${this.renderScreenHead("Your relays didn't all answer", "goto-welcome")}
          <div class="notice warn">${o(e.message)}</div>
          ${this.renderError()}
          <button class="primary" type="button" data-action="relays-retry" ${this.busy ? "disabled" : ""}>
            ${this.busy ? '<span class="spinner"></span>Trying again…' : "Try again"}
          </button>
          ${e.anyway ? `<p class="small">Only if you're sure there is no account to find:</p><button class="secondary" type="button" data-action="relays-anyway" ${this.busy ? "disabled" : ""}>${o(e.anyway.label)}</button>` : ""}
        ` : '<div class="notice error">Nothing is waiting here.</div>';
      }
      case "recover-rebuild": {
        const e = this.rebuildPreview;
        if (!e) return '<div class="notice error">No recovery is in progress.</div>';
        const t = e.profileFound || e.relayListFound ? `<div class="notice info">Relays still hold a public ${e.profileFound ? "profile" : "relay list"} signed by this identity, so it has been used before.</div>` : '<div class="notice warn">No trace of this identity was found on the relays. That is expected if they dropped everything, but check the identity above carefully.</div>';
        return `
          ${this.renderScreenHead("Rebuild your account", "goto-recover")}
          <p class="sub">The relays no longer hold an account for this phrase. Your phrase can still rebuild the identity BitLogin derived from it:</p>
          <div class="credential-box">${o(e.npub)}</div>
          ${t}
          <div class="notice warn"><strong>Only continue if this is your npub.</strong> If you imported your own key, or created the account before phrase-derived keys, this is a new, empty identity and not yours. Go back and use "Import a Nostr key" with your saved private key instead.</div>
          <p class="small">Rebuilding restores your identity and lets you set a new login. Saved wallet connections are not restored.</p>
          ${this.renderError()}
          <button class="primary" type="button" data-action="rebuild-confirm" ${this.busy ? "disabled" : ""}>
            ${this.busy ? '<span class="spinner"></span>Rebuilding…' : "This is my identity — rebuild"}
          </button>
        `;
      }
      case "recover-new-credentials": {
        const e = this.recoveredPreview?.chainWarning ? `<div class="notice warn">${o(this.recoveredPreview.chainWarning)}</div>` : "", t = this.busy ? '<span class="spinner"></span>Finishing recovery…' : "Finish recovery";
        return `
          <h2>${this.recoveredByRebuild ? "Identity rebuilt" : "Identity recovered"}</h2>
          <p class="sub">${this.recoveredByRebuild ? "Rebuilt your identity from your phrase." : "Found your account."} Restored ${this.recoveredPreview?.generalRelaysCount ?? 0} general relay(s) and ${this.recoveredPreview?.dmRelaysCount ?? 0} DM relay(s) from your public events.</p>
          ${e}
          <p class="sub">Now set a new login name. BitLogin generated a new high-entropy password for this account.</p>
          ${this.renderNewCredential("recover-new-credentials", this.newCredentialAfterRecovery, "Copy generated password")}
          ${this.renderError()}
          <form data-form="recover-new-credentials" autocomplete="on">
            <label for="newLoginName">New login name</label>
            <input type="text" name="newLoginName" id="newLoginName" autocomplete="username" autocapitalize="none" spellcheck="false" required />
            ${this.renderSavablePassword(this.newCredentialAfterRecovery)}
            <button class="primary" type="submit" ${this.busy || !this.newCredentialAfterRecovery ? "disabled" : ""}>${t}</button>
          </form>
        `;
      }
      case "dashboard": {
        const e = this.session?.method ?? "bitlogin", s = e !== "bitlogin" ? `<p class="small">${e === "nip07" ? "Signed in through your Nostr extension." : "Signed in through your remote signer — each signature is requested from it over relays."} Wallet connections, password rotation, and identity export are features of BitLogin accounts — create one to get your settings on every device.</p>` : `
          ${this.phoneHere ? '<button class="secondary" type="button" data-action="goto-pair">Sign in another device</button>' : ""}
          <button class="secondary" type="button" data-action="goto-vault-manage">Wallet connections</button>
          <button class="secondary" type="button" data-action="goto-health">Your relays</button>
          <button class="secondary" type="button" data-action="goto-change-password">Rotate password</button>
          <button class="secondary" type="button" data-action="goto-export">Export identity</button>
          ${this.bitrelay?.view.t === "offer" ? `<button class="secondary" type="button" data-action="bitrelay-begin" data-bitrelay-row>Get more storage on BitRelay</button><p class="small">Free: ${O()}. ${V}</p>` : this.bitrelay?.view.t === "has" ? `<p class="small" data-bitrelay-has>${xe}</p>` : this.bitrelay?.view.t === "no-answer" ? `<p class="small" data-bitrelay-no-answer>${Se}</p>` : ""}`, n = this.passkeySession ? `<p class="small">Signed in with a passkey — it unlocks this account from your device's password manager; your identity lives on the open Nostr network. Your recovery phrase works even if the passkey is lost.</p>` : "", r = e === "bitlogin" && !this.phraseRebuildsIdentity ? `<div class="notice warn" data-key-backup-notice>This account's key is not contained in its recovery phrase. If relays ever drop the account, only your private key can restore it. <button class="link-inline" type="button" data-action="goto-export">Save it from Export identity</button></div>` : "";
        return `
          <h2>Signed in</h2>
          ${this.renderWarnings()}
          ${this.renderWho()}
          ${e === "bitlogin" ? `<button class="link" type="button" data-action="goto-accounts">${this.accounts.length > 1 ? "Switch account" : "Add another account"}</button>` : ""}
          ${r}
          ${this.renderBitrelay(this.bitrelayFor()?.view ?? { t: "hidden" })}
          ${n}
          ${this.renderError()}
          <button class="secondary" type="button" data-action="sign-test-event">Sign a test event</button>
          ${this.lastSignedEventJson ? `<div class="credential-box" style="white-space:pre-wrap">${o(this.lastSignedEventJson)}</div>` : ""}
          <div class="divider"></div>
          ${s}
          ${e === "bitlogin" ? this.renderLockButtons() : ""}
          ${e === "bitlogin" && this.accounts.length > 1 ? '<p class="small">Only changing accounts? <button class="link-inline" type="button" data-action="goto-accounts">Switch account</button> keeps both here.</p>' : ""}
          <button class="secondary" type="button" data-action="logout" ${this.signingOut ? "disabled" : ""}>${this.signingOut ? `<span class="spinner"></span>${this.signingOutWords()}` : "Sign out"}</button>
        `;
      }
      case "sign-out-sites": {
        const e = this.leftSites.length, t = this.signingOut ? "disabled" : "";
        return `
          <h2>${e === 1 ? "One site here may still be signed in as you" : `${At(e)} sites here may still be signed in as you`}</h2>
          <p class="sub">${o(le(this.leftSites))}. There may be others you opened here.</p>
          ${this.renderError()}
          <button class="primary" type="button" data-action="sign-out-all" ${t}>${this.signingOut ? `<span class="spinner"></span>${this.signingOutWords()}` : e === 1 ? "Sign out of it too" : "Sign out of these too"}</button>
          <p class="small">Also on your other devices: there you press Allow once more.</p>
          <button class="secondary" type="button" data-action="sign-out-here" ${t}>${e === 1 ? "Leave it signed in" : "Leave them signed in"}</button>
          <p class="small">Only on your own computer.</p>
          <button class="link" type="button" data-action="sign-out-cancel" ${t}>Cancel</button>
        `;
      }
      case "signed-out": {
        const e = o(le(this.leftSites)), t = this.leftSites.length === 1;
        return this.leftTold === "waiting" ? `
          <h2>You're signed out of BitLogin here</h2>
          <p class="sub" role="status"><span class="spinner"></span>Wait a moment. ${e} ${t ? "is" : "are"} being told.</p>
        ` : this.leftTold === "told" ? `
          <h2>You're out</h2>
          <p class="sub" role="status">Close the ${t ? "tab" : "tabs"} of ${e}, then you can go.</p>
          <button class="secondary" type="button" data-action="signed-out-read">Done</button>
        ` : `
          <h2>${e} may still be signed in</h2>
          <p class="sub" role="alert">You're signed out of BitLogin here. The others couldn't be told. Open each one and sign out there.</p>
          ${this.leftSites.map((s) => `<p class="small"><a href="${o(s.href)}" target="_blank" rel="noopener noreferrer">Open ${o(s.name)}</a></p>`).join("")}
          <button class="secondary" type="button" data-action="signed-out-read">Done</button>
        `;
      }
      case "accounts":
        return `
          ${this.renderScreenHead("Accounts on this device", "goto-dashboard")}
          <p class="sub">Each is a separate account, with its own password and recovery phrase. Switching needs no password: they are kept on this device.</p>
          ${this.renderError()}
          ${this.renderSwitchWaits()}
          <div class="account-list">${this.renderAccountRows(!1)}</div>
          <button class="secondary" type="button" data-action="account-add" ${this.switchWaits ? "disabled" : ""}>Add another account</button>
          <p class="small">To remove the account that is signed in, sign out of it.</p>
        `;
      case "unlock":
        return `
          <h2>Unlock BitLogin</h2>
          <p class="sub">This browser is locked. Open it to carry on as the account that is signed in here.</p>
          ${this.renderError()}
          ${this.lock?.device ? `<button class="primary" type="button" data-action="lock-device-open" ${this.busy ? "disabled" : ""}>Unlock with this device</button>
                 <div class="divider"></div>` : ""}
          <form data-form="lock-open" autocomplete="off">
            <label for="lockPin">${this.lock?.device ? "Or your BitLogin PIN" : "Your BitLogin PIN"}</label>
            <input type="password" name="lockPin" id="lockPin" autocomplete="off" required />
            <button class="${this.lock?.device ? "secondary" : "primary"}" type="submit" ${this.busy ? "disabled" : ""}>
              ${this.busy ? '<span class="spinner"></span>Unlocking…' : "Unlock"}
            </button>
          </form>
          <p class="small">The PIN opens only what this browser kept. It is not your password, and it is never sent anywhere.</p>
          <button class="link" type="button" data-action="logout" ${this.signingOut ? "disabled" : ""}>${this.signingOut ? this.signingOutWords() : "Forgot it? Sign out of this browser, and sign in again"}</button>
          ${this.renderLeaveSaid("Unlock it to save them first. If you can't")}
        `;
      case "lock-settings": {
        const e = this.lock?.on === !0;
        return `
          ${this.renderScreenHead(e ? "Lock settings" : "Set up a lock", "goto-dashboard")}
          ${this.lockNote ? `<div class="notice info">${o(this.lockNote)}</div>` : ""}
          ${this.renderError()}
          <p class="sub">A lock keeps what this browser remembers sealed until you open it, with a PIN or with this device's own unlock. It is off unless you turn it on.</p>
          <div class="notice info">
            It stops someone who sits down at this browser. It does not stop malware on this device, or someone who copies this browser's data: a short PIN is quickly guessed.
            It is not your password or your recovery phrase, and opens nothing on any other device. Forgetting it costs one ordinary sign-in.
            While it is on, sites you allow are allowed for one visit at a time.
          </div>
          <form data-form="lock-enable" autocomplete="off">
            <label for="newLockPin">${e ? "A new PIN" : "Choose a PIN"} (six characters or more)</label>
            <input type="password" name="newLockPin" id="newLockPin" autocomplete="off" required minlength="6" maxlength="64" />
            <label for="newLockPinAgain">The same PIN again</label>
            <input type="password" name="newLockPinAgain" id="newLockPinAgain" autocomplete="off" required minlength="6" maxlength="64" />
            <button class="primary" type="submit" ${this.busy ? "disabled" : ""}>
              ${this.busy ? '<span class="spinner"></span>Sealing…' : e ? "Change the PIN" : "Turn the lock on"}
            </button>
          </form>
          ${e ? `<div class="divider"></div>
                 ${this.lock?.device ? `<button class="secondary" type="button" data-action="lock-device-remove">Stop using this device's unlock</button>` : `<button class="secondary" type="button" data-action="lock-device-add">Also open it with this device's unlock</button>
                        <p class="small">A fingerprint, a face, or the device's own PIN, asked for by your browser. It is tried first; your BitLogin PIN stays as the other way in.</p>`}
                 <button class="secondary" type="button" data-action="lock-off">Turn the lock off</button>` : ""}
        `;
      }
      case "vault-consent": {
        const e = this.vaultRequest, t = this.vaultCandidate;
        if (!e || !t) return '<div class="notice error">No wallet request is in progress.</div>';
        const s = new Date(t.createdAt * 1e3).toLocaleDateString();
        return `
          <h2 class="approval-title">Share a wallet with ${o(e.appName)}?</h2>
          <p class="wallet-origin" dir="ltr">${o(e.origin)}</p>
          ${e.reason ? `<p class="sub">Reason given: ${o(e.reason)}</p>` : ""}
          ${this.renderError()}
          <div class="credential-box">
            <strong>${o(t.label)}</strong><br />
            Connected ${o(s)} · wallet ${o((t.walletPubkey ?? "").slice(0, 10))}…
          </div>
          <div class="notice warn"><strong>Spending access</strong><br />The app receives this connection and can spend within your wallet’s budget until you revoke it at the wallet.</div>
          <button class="primary" type="button" data-action="vault-approve" ${this.busy ? "disabled" : ""}>
            ${this.busy ? '<span class="spinner"></span>Sharing…' : "Use this wallet"}
          </button>
          <button class="secondary" type="button" data-action="vault-different">Use a different wallet</button>
          <button class="link" type="button" data-action="vault-cancel">Cancel</button>
        `;
      }
      case "vault-import": {
        const e = this.vaultRequest;
        if (!e) return '<div class="notice error">No wallet request is in progress.</div>';
        const t = this.vaultUnsaved ? `<div class="notice warn">${this.vaultUnsavedReason === "no-vault" ? "This account predates the Connection Vault, so the connection will be handed to the app but not saved to your account. Enable the vault from your account manager (recovery phrase required) to make wallets portable." : "Sign in again to save connections to your account — until then the connection will be handed to the app but not saved."}</div>` : "";
        return `
          <h2 class="approval-title">Connect a wallet for ${o(e.appName)}</h2>
          <p class="wallet-origin" dir="ltr">${o(e.origin)}</p>
          ${e.reason ? `<p class="sub">Reason given: ${o(e.reason)}</p>` : ""}
          ${t}
          ${this.renderError()}
          <div class="notice warn"><strong>Spending access</strong><br />Set a budget at your wallet. Only the wallet can enforce it.</div>
          <button class="primary" type="button" data-action="vault-bc" ${this.busy ? "disabled" : ""}>
            ${this.busy ? '<span class="spinner"></span>Waiting for your wallet…' : "Connect a wallet"}
          </button>
          <div class="divider"></div>
          <form data-form="vault-import">
            <label for="vaultUri">Or paste an NWC connection</label>
            <input type="password" name="vaultUri" id="vaultUri" autocomplete="off" placeholder="nostr+walletconnect://…" />
            <label for="vaultLabel">Name this connection</label>
            <input type="text" name="vaultLabel" id="vaultLabel" autocomplete="off" maxlength="120" value="${o(`${e.appName} wallet`)}" />
            <button class="secondary" type="submit" ${this.busy ? "disabled" : ""}>
              ${this.vaultUnsaved ? "Share without saving" : "Save and share"}
            </button>
          </form>
          <button class="link" type="button" data-action="vault-cancel">Cancel</button>
        `;
      }
      case "vault-offer": {
        const e = this.vaultOffer;
        return e ? `
          <h2 class="approval-title">Save this wallet to BitLogin?</h2>
          <p class="sub">${o(e.appName)} connected a wallet on this device. Saving the connection makes it available on your other devices.</p>
          ${this.renderError()}
          <label for="vaultOfferLabel">Name this connection</label>
          <input type="text" name="vaultOfferLabel" id="vaultOfferLabel" autocomplete="off" maxlength="120" value="${o(e.label)}" />
          <button class="primary" type="button" data-action="vault-offer-save" ${this.busy ? "disabled" : ""}>
            ${this.busy ? '<span class="spinner"></span>Saving…' : "Save to BitLogin"}
          </button>
          <button class="link" type="button" data-action="vault-offer-decline" ${this.busy ? "disabled" : ""}>No thanks — keep it on this device only</button>
          <div class="notice info">Stored encrypted on your account; ${o(e.appName)} keeps working either way. Remove it any time from Wallet connections.</div>
        ` : '<div class="notice error">No wallet offer is in progress.</div>';
      }
      case "vault-manage": {
        const e = this.vaultConnections, t = e === null ? '<p class="sub">Loading…</p>' : e.length === 0 ? `<p class="sub">No connections stored yet. They're added when you connect a wallet inside an app.</p>` : e.map(
          (s) => `
          <div class="credential-box">
            <strong>${o(s.label)}</strong> <span class="sub">(${o(s.connectionType)})</span><br />
            ${s.origin ? `Linked to ${o(s.origin)}` : "Not linked to an app"}
            <div>
              ${s.origin ? `<button class="link" type="button" data-action="vault-unbind" data-id="${o(s.connectionId)}" ${this.busy ? "disabled" : ""}>Revoke app access</button>` : ""}
              <button class="link" type="button" data-action="vault-delete" data-id="${o(s.connectionId)}" ${this.busy ? "disabled" : ""}>Remove from BitLogin</button>
            </div>
          </div>`
        ).join("");
        return `
          ${this.renderScreenHead("Wallet connections", "goto-dashboard")}
          <p class="sub">Connections your apps use, stored encrypted on your account and restored on any device you sign in to.</p>
          ${this.renderError()}
          ${this.vaultIntegrityWarnings.map((s) => `<div class="notice warn">${o(s)}</div>`).join("")}
          ${t}
          <div class="notice info">"Remove from BitLogin" deletes the stored copy only — the connection itself keeps working for any app that already has it. To revoke spending authority, delete the connection inside your wallet app.</div>
        `;
      }
      case "rollback-confirm":
        return `
          <h2 class="approval-title">This looks like a stale or revoked credential</h2>
          <div class="notice warn">${o(this.rollbackMessage)}</div>
          <p class="sub">This usually means the password just entered was rotated away in an earlier session on this device, and a relay hasn't caught up with that change. If you rotated your password, use the new one instead. Only continue if you're confident this is relay lag, not a stale credential.</p>
          <button class="primary" type="button" data-action="rollback-retry">Try again</button>
          <button class="link" type="button" data-action="rollback-continue">I understand the risk — continue anyway</button>
          <button class="link" data-action="goto-welcome">Cancel</button>
        `;
      case "change-password":
        return `
          ${this.renderScreenHead("Rotate password", "goto-dashboard")}
          ${this.passkeySession ? '<div class="notice info">This takes over from passkey sign-in: your passkey stops unlocking this account, and from then on you sign in with the new password below — you hold it, nobody else. This is the graduation step.</div>' : ""}
          <p class="sub">Your old password's capsule will be tombstoned and a deletion request issued. This does not erase copies an attacker may already have downloaded, and a relay that hasn't processed the deletion may keep serving the old password's capsule until a device that has already seen the new generation refuses it.</p>
          ${this.renderNewCredential("change-password", this.changePasswordNewCredential, "Copy generated password")}
          ${this.renderError()}
          <form data-form="change-password" autocomplete="on">
            <label for="savedLoginName">Login name</label>
            <input type="text" name="username" id="savedLoginName" autocomplete="username" autocapitalize="none" spellcheck="false" value="${o(this.changePasswordName)}" required />
            <label for="oldPassword">Current password</label>
            <input type="password" name="oldPassword" id="oldPassword" autocomplete="current-password" required />
            ${this.renderSavablePassword(this.changePasswordNewCredential)}
            <button class="primary" type="submit" ${this.busy || !this.changePasswordNewCredential ? "disabled" : ""}>
              ${this.busy ? '<span class="spinner"></span>Rotating…' : "Confirm rotation"}
            </button>
          </form>
        `;
      case "health":
        return this.renderReplicaHealth();
      case "export":
        return `
          ${this.renderScreenHead("Export identity", "goto-dashboard")}
          <p class="sub">Your public identity (npub) is safe to share. Your private key (nsec) is not.</p>
          <p class="small">${this.renderBackupAdvice()}</p>
          <label>Public key (npub)</label>
          <div class="credential-box">${o(this.session?.npub ?? "")}</div>
          <button class="secondary" type="button" data-action="download-recovery-export">Download recovery export</button>
          <p class="small">To bring an account back with a file saved here: on the sign-in screen, open "More sign-in options" and choose "Restore from an export file". The recovery export needs your recovery phrase too; the key file does not.</p>
          ${this.renderError()}
          <button class="secondary" type="button" data-action="reveal-nsec">Reveal private key (nsec)</button>
          ${this.revealNeedsProof ? `<div class="notice warn" data-reveal-needs-proof>To show your private key here, prove it's you first: sign out, sign in again, and come back to this screen within five minutes. That way someone who finds this open can't read your key.</div>
                <button class="secondary" type="button" data-action="logout" ${this.signingOut ? "disabled" : ""}>${this.signingOut ? `<span class="spinner"></span>${this.signingOutWords()}` : "Sign out now"}</button>` : ""}
          ${this.exportedNsec ? `<div class="notice warn">Never share this. Anyone with it controls your identity.</div><div class="credential-box" id="credential-box">${o(
          this.exportedNsec
        )}</div>
                <button class="secondary" type="button" data-action="copy-credential">Copy</button>
                <button class="secondary" type="button" data-action="download-key-backup">Download key file</button>` : ""}
        `;
      default:
        return "";
    }
  }
}
function Ut(i, e) {
  const t = Array.from({ length: i }, (n, r) => r), s = [];
  for (let n = 0; n < e && t.length > 0; n++)
    s.push(t.splice(Le(t.length), 1)[0]);
  return s.sort((n, r) => n - r);
}
function o(i) {
  return i.replace(/[&<>"']/gu, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e]);
}
customElements.get("bitlogin-auth") || customElements.define("bitlogin-auth", _);
window.bitlogin = {
  version: "0.1.0",
  isActiveSigner() {
    return window.nostr?._bitlogin === !0;
  },
  releaseSigner() {
    const i = window;
    return i.nostr?._bitlogin === !0 ? (delete i.nostr, window.dispatchEvent(new CustomEvent("bitlogin-signer-released")), !0) : !1;
  },
  activeMethod() {
    return ae()?.method ?? null;
  },
  activeSession() {
    return ae();
  },
  readCachedSession: Ve
};
export {
  _ as BitLoginAuthElement,
  Ue as WorkerClient,
  Zt as createHeadlessSigner,
  jt as createNip07Provider,
  Ve as readCachedSession
};
