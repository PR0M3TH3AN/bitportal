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
- `scripts/vendor.mjs` `BITLOGIN_LIVE`'s default: BitLogin's release is compared, file by file, with what
  login.bitportal.network serves, since that is what BitPortal's visitors get. (bitlogin.network serves the same files.)
- The shell's `frame-src` still has `https:` for what it frames, bitlogin.network included. Every other page frames
  login.bitportal.network only.

## The carry: one press, once per browser

`login.bitportal.network`'s store starts empty. Where nobody is signed in there, BitLogin's panel shows "Already have a
BitLogin account?". Its press opens BitLogin's own window at `https://bitlogin.network/connect/#bring`, which seals the
signed-in account, the accounts kept, the lock, bitportal.network's guest and its worlds' grants to the new address.
That is all BitLogin's. BitPortal frames the panel, and the press opens the window as any BitLogin window opens.
Nothing at bitlogin.network is deleted, and someone who never presses can sign in again with their name and password.

**In a headset, that press opens a window, which ends the immersive session.** That is the same drop out of VR the
owner saw signing in with a phone. A headset visitor who has a BitLogin account and isn't signed in at the new address
meets it once. For the orchestrator, with BitLogin: is the press offered in a headset at all, or saved for when they
are at a desk ("Bring your sign-in when you're next at a screen"), or done by the phone pairing that already exists?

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
