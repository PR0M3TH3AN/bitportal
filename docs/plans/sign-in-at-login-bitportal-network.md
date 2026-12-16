# BitPortal signs in at login.bitportal.network

- **Asked:** the owner, 2026-12-09: "one login across all bitportal. Why cant it be done?". BitLogin's design and build:
  BitLogin `docs/one-site-login.md`, released in BitLogin PR 166 (beta 80eb9ed). This switch waits for that release to
  be live at login.bitportal.network (the DNS record and the Vercel domain are the owner's).
- **Why:** BitLogin's frames at an address under bitportal.network are first-party to bitportal.network and to every
  world at `<world>.bitportal.network`. No browser keeps them apart, so there is no storage-access press there.

## What changes in BitPortal

- `src/shared/instance.ts` `signer`: `https://login.bitportal.network/`. Everything reads the sign-in address from it:
  the room's signer frame, the shell's panel, the Airlock's arrival (`signer`), and the built rules' `frame-src`
  (`scripts/build.mjs` reads it from there, so the two can't drift).
- `src/shared/session.ts` `SIGN_IN_ADDRESS`, the fallback where a host names none: the same.
- `scripts/vendor.mjs` `BITLOGIN_LIVE`'s default follows the instance's `signer`, as the build reads it: BitLogin's
  release is compared, file by file, with what the named sign-in address serves, since that is what BitPortal's
  visitors get. On main that is still bitlogin.network; with this switch it becomes login.bitportal.network, and never
  before it (the orchestrator, 2026-12-10: "make it follow the switch, not lead it").
- The shell's `frame-src` still has `https:` for what it frames, bitlogin.network included. Every other page frames
  login.bitportal.network only.

## The carry: one press, once per browser

`login.bitportal.network`'s store starts empty. Where nobody is signed in there, BitLogin's panel shows "Already have a
BitLogin account?". Its press opens BitLogin's own window at `https://bitlogin.network/connect/#bring`, which seals the
signed-in account, the accounts kept, the lock, bitportal.network's guest and its worlds' grants to the new address.
That is all BitLogin's. BitPortal frames the panel, and the press opens the window as any BitLogin window opens.
Nothing at bitlogin.network is deleted, and someone who never presses can sign in again with their name and password.

**In a headset, the line is never hidden** (the orchestrator, 2026-12-10). The kit draws no panel in VR, so the room's
You keeps it as a row of its own, "Already have a BitLogin account?", shown in a headset to nobody signed in wherever
the sign-in address isn't bitlogin.network (`src/walk/you.ts`, `identity-bring`). Its press:

- where the browser shows a page's windows in VR (`nswp.can("windows")`, BitBrowser; the kit's `windowsShownInVr`,
  NSWP 1461): BitLogin's window, as Sign in opens it in a headset, VR kept;
- elsewhere (the Quest's own browser): the phone pairing that exists (`signInFromPhone`, BitLogin's `/headset/`), so
  the visitor stays in the room. Its phone half is at `bitlogin.network/pair/`, where their account already is;
- where the address can do neither, it says to bring it at a screen, never nothing.

**What this needs of BitLogin** (passed on by the orchestrator):

1. login.bitportal.network serves `/headset/`, and its client's `signInFromPhone` works there, opened by a page of
   bitportal.network.
2. The code's QR and link there point at `https://bitlogin.network/pair/`, where existing accounts are, and the phone's
   answer from bitlogin.network signs in the signer at login.bitportal.network (its offer's `to`).
3. `/headset/`'s first line names the address it is really at ("Check that the address bar says
   login.bitportal.network"), and the phone's question names it too.
4. BitLogin's sign-in window at login.bitportal.network shows "Already have a BitLogin account?" as its panel does, for
   BitBrowser, where that window is what a headset gets.

## What else is someone else's

- **Worlds' own kit setting:** a bitportal.network world built on the kit takes BitLogin's address from the kit. Until
  the kit names `https://login.bitportal.network` for bitportal.network worlds, such a world signs in at
  bitlogin.network, and the shell's panel (now login.bitportal.network's) isn't offered to it: it uses its own window,
  as before. The builder's change.
- **bitblocks.network's worlds** keep bitlogin.network, and their one press, until they move.
- **The old address** (portal.bitblocks.network) hands a visitor over to bitportal.network once. login.bitportal.network
  is a third-party frame there, which is moot after the hand-over.

## Checked

- `test/policy.test.ts` and `test/session.test.ts` pin the new address.
- `trials/sign-in-at-login-bitportal.mjs`, at a desk with real presses, BitLogin's side sending its live headers by
  path (its vercel.json at 80eb9ed), 7/7:
  - BitPortal's built rules let the room frame login.bitportal.network and not bitlogin.network;
  - the room's signer frame loads from the new address;
  - the menu's Sign in brings up the new address's panel, under the panel's own frame-ancestors;
  - the panel's "Already have a BitLogin account?" opens BitLogin's window at bitlogin.network (#bring);
  - BitPortal's pages ask nothing else of bitlogin.network.
- `trials/headset-bring.mjs`, in a made-up Quest 3 (iwer), nobody signed in, real input only: Enter VR by a mouse press;
  the left palm turned up, and the menu's arch, the You tab and the row pressed with the right trigger, the hands placed
  from the camera (iwer's camera sits 3.15 cm off the head). 28/28, in three headsets:
  - windows shown in VR (`nswp.can("windows")`): BitLogin's sign-in window at login.bitportal.network, the session kept;
  - the Quest's own browser: BitLogin's `/headset/` there, out of VR for a moment, in the same room;
  - a client without the phone's ways: no window, the words of what to do, the session kept.
- `trials/carry-real-signer.mjs`, against login.bitportal.network live (BitLogin 166 on both addresses), with
  `BITPORTAL_MOVED_TO=https://bitportal.network`: a guest made at the old address is the same key at the new one, at a
  desk and on an upright phone, 10/10.

## When the kit's leave-VR line names the way (the builder, 2026-12-10)

The coming kit says which way sign-in goes in its leave-VR line (a window, or the phone). When it is vendored,
`phoneSignInHere` must pass the reason `"phone"`, or the phone rows will say the window's line.

## Put back to bitlogin.network, 2026-12-16, until the move

The owner signed in through BitBrowser's Settings › BitLogin and through the world's "Sign In using Phone", and the
world stayed a guest. Every sign-in he made was at bitlogin.network, and BitBrowser lets only bitlogin.network keep
what it holds, while the world's signer was login.bitportal.network. From portal.bitblocks.network that is a third
party's store, empty, and no sign-in ever reached it. It is first-party only to pages under bitportal.network, and
the portal isn't there yet. So `INSTANCE.signer` is bitlogin.network again (the owner: "then do that"), and the
fallbacks in session.ts, the shell and the build follow it. vendor.mjs compares BitLogin's release with whatever the
instance names, so it follows too.

What stays: the room's "Already have a BitLogin account?" line (`bringOffered`) still shows wherever the sign-in
address isn't bitlogin.network, so it comes back with login.bitportal.network after the move. At bitlogin.network
there is nothing to bring from, and the line is hidden. Someone who made an account at login.bitportal.network
brings it over in BitLogin's own window there. The trials follow the instance's signer: sign-in-at-login-bitportal,
headset-sign-in and headset-sign-in-press. headset-bring says "not tried" (exit 2) while the signer is
bitlogin.network.
