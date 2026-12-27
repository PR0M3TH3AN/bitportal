// Protocol and display lines use seconds. Format only at the edge, in the
// viewer's locale and time zone, keeping timestamps out of message content.
const clock = new Intl.DateTimeFormat(undefined, { hour:"numeric", minute:"2-digit" });
const day = new Intl.DateTimeFormat(undefined, { month:"short", day:"numeric" });
const full = new Intl.DateTimeFormat(undefined, { dateStyle:"long", timeStyle:"long" });

// The headset may ask for every visible line on each redraw.
export function messageClock(at: number) {
  return Number.isSafeInteger(at) && at > 0 && at <= 8_640_000_000_000 ? clock.format(at * 1000) : "";
}

export function messageTime(at: number, today = new Date()) {
  const time = messageClock(at);
  if (!time) return null;
  const date = new Date(at * 1000);
  const older = date.getFullYear() !== today.getFullYear();
  const prefix = older ? date.toLocaleDateString() : date.toDateString() !== today.toDateString() ? day.format(date) : "";
  return { label: prefix ? prefix + " · " + time : time, time, iso:date.toISOString(), full:full.format(date) };
}

const weekday = new Intl.DateTimeFormat(undefined, { weekday:"long" });
/** When something is due: the time of day, with the day where that isn't today. "" for no time. */
export function untilTime(at: number, now = Date.now() / 1000): string {
  const time = messageClock(at), date = new Date(at * 1000), today = new Date(now * 1000);
  if (!time || date.toDateString() === today.toDateString()) return time;
  return (at - now < 6 * 86_400 ? weekday : day).format(date) + ", " + time;
}

/** The same after "can go on": "at 18:30", or "from Sunday, 18:30" where that isn't today. */
export function fromTime(at: number, now = Date.now() / 1000): string {
  const time = untilTime(at, now);
  return time && (time === messageClock(at) ? "at " : "from ") + time;
}

/** The day of `at` (seconds), as the person writes dates: "Dec 3". "" for no time. */
export function dayOf(at: number): string {
  return messageClock(at) && day.format(at * 1000);
}

/** How long since `at` (seconds), in a word or two for a row: "now", "4 min", "2 h", "3 d". "" for no time. */
export function since(at: number, now = Date.now() / 1000) {
  if (!messageClock(at)) return "";
  const min = Math.floor(Math.max(0, now - at) / 60);
  return min < 1 ? "now" : min < 60 ? min + " min" : min < 1440 ? Math.floor(min / 60) + " h" : Math.floor(min / 1440) + " d";
}

/** How long ago, in a few words. Both in seconds. */
export function ago(at: number, now = Date.now() / 1000): string {
  const d = Math.max(0, now - at);
  if (d < 90) return "just now";
  if (d < 3600) return `${Math.round(d / 60)} min ago`;
  if (d < 86400 * 2) return `${Math.round(d / 3600)} h ago`;
  return `${Math.round(d / 86400)} days ago`;
}

export function noAnswer(name: string, seenAt: number, nowMs: number) {
  const last = seenAt ? `It last answered ${ago(seenAt, Math.floor(nowMs / 1000))}.` : "It hasn't answered here yet.";
  return `${name}: no answer. Is it on, with BitAgents running? ${last}`;
}

/** A working session that has written nothing for this long says so: it may be stuck, or on one long step. */
export const QUIET_S = 15 * 60;

/** A row's time: when the session last wrote, and for a working one that has gone silent, how long it has been quiet. */
export function rowTime(at: number, working: boolean, now = Date.now() / 1000) {
  const time = since(at, now);
  return time && working && now - at >= QUIET_S ? "quiet " + time : time;
}

export function messageHeading(author: HTMLElement, at: number) {
  const box = document.createElement("div");
  box.className = "message-heading";
  const stamp = messageTime(at);
  if (stamp) {
    const time = document.createElement("time");
    time.dateTime = stamp.iso;
    time.textContent = stamp.label;
    time.title = stamp.full;
    time.setAttribute("aria-label",stamp.full);
    box.append(time);
  }
  box.append(author);
  return box;
}

/** The same for a screen reader, which would read "2 min" as a length: "2 minutes ago", "quiet for 15 minutes". */
export function spokenTime(text: string) {
  const words = text.replace(/(\d+) (min|h|d)$/, (_, n, unit) =>
    `${n} ${{ min: "minute", h: "hour", d: "day" }[unit as "min" | "h" | "d"]}${n === "1" ? "" : "s"}`);
  return !text || text === "now" ? text && "just now" : text.startsWith("quiet ") ? words.replace("quiet", "quiet for") : words + " ago";
}
