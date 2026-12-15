/**
 * Does the room's address say the visitor left a headset session to come (`#back&xr=1`, or `#look&xr=1`)? The way
 * home from a world (the Airlock, `go/airlock.ts`) writes it, as do the account pages going back to the room.
 *
 * One reading for both of the room's uses: the kit's ask on the arrival alone (`arriveImmersive({ immersive })`, kit
 * 0.159.3: the session asked for at once, with no grant, held as at a grant), and the way back into a headset offered
 * first and alone where that ask came to nothing.
 */
export function cameFromHeadset(hash: string): boolean {
  const parts = hash.replace(/^#/, "").split("&");
  return (parts.includes("back") || parts.includes("look")) && parts.includes("xr=1");
}
