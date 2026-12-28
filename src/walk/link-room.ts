/**
 * A room of somebody's own: one named in the link they came by (`#room=`), or one they made here ("Make a private
 * room", which puts its name in the address the same way). It holds in the Room and in Cyberspace alike: they are asked
 * before they are in it, as in every world, and neither place puts them in its open room instead.
 */
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const KEY = "bitportal:room-in-link";
const session = (): Store | null => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};

/** The room named in an address's part behind the `#`, by the kit's own rule for it (its room-controls.ts), or null. */
export function roomInLink(hash: string): string | null {
  for (const part of hash.replace(/^#/, "").split("&")) {
    if (!part.startsWith("room=")) continue;
    try {
      const name = decodeURIComponent(part.slice(5));
      if (/^[A-Za-z0-9_-]{4,48}$/.test(name)) return name;
    } catch {
      /* not a name: the next one, as the kit reads it */
    }
  }
  return null;
}

/** That part alone, for the address of the other place here: walking between the two keeps it. */
export const roomPart = (hash: string): string => {
  const name = roomInLink(hash);
  return name ? `#room=${name}` : "";
};

/** The address's part behind the `#` without that room: what else is there stays. */
export const withoutRoom = (hash: string): string => {
  const rest = hash.replace(/^#/, "").split("&").filter((p) => p !== "" && !p.startsWith("room="));
  return rest.length ? `#${rest.join("&")}` : "";
};

/**
 * "Join everyone here" was pressed: from then on the room they had is no longer meant by a join, although the kit
 * remembers the invitation for as long as the page lives. Until the address names it again.
 */
export function givenUp(hash: () => string): { give(name: string): void; is(name: string): boolean } {
  let gone: string | null = null;
  return { give: (name) => void (gone = name), is: (name) => name === gone && roomInLink(hash()) !== name };
}

/** Written down in this tab: the page around brings a place back after a refresh by its address without what is behind the `#`. */
export function keepRoomInLink(hash: string, storage: Store | null = session()): void {
  try {
    const name = roomInLink(hash);
    if (name) storage?.setItem(KEY, name);
    else storage?.removeItem(KEY);
  } catch {
    /* a refresh then finds no room of their own */
  }
}

/** The address's part behind the `#` as it was before a refresh lost their room from it, or null where nothing was lost. */
export function hashAfterRefresh(hash: string, storage: Store | null = session()): string | null {
  if (roomInLink(hash)) return null;
  try {
    const part = roomPart(`#room=${storage?.getItem(KEY) ?? ""}`);
    if (!part) return null;
    const rest = hash.replace(/^#/, "");
    return rest ? `#${rest}&${part.slice(1)}` : part;
  } catch {
    return null;
  }
}

/** Whether the room they are in, or on the way to, or were asked about, is their own, and not a place's open one. */
export const isOwnRoom = (o: { going: string | null | undefined; open: string; joined: boolean; private: boolean; hash: string }): boolean => {
  if (o.going !== undefined) return o.going !== null && o.going !== o.open;
  return o.joined ? o.private : roomInLink(o.hash) !== null;
};

interface Row {
  id: string;
  hidden?: () => boolean;
  act: () => unknown;
}
/**
 * With a room in the link, the keys that work only in a room have their places on the bar before Join is pressed, faint,
 * and a press says what comes first: a key that comes later moves every other one.
 */
export function placeFromStart<R extends Row>(row: R, o: { waits: () => boolean; say: () => void }): R {
  const hidden = row.hidden;
  if ((row.id !== "room-chat" && row.id !== "room-mic") || !hidden) return row;
  const held = (): boolean => o.waits() && hidden();
  return { ...row, hidden: () => hidden() && !held(), act: () => (held() ? o.say() : row.act()) };
}
