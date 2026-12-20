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
