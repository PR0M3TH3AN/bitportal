/**
 * The card that is up, which has every key first. Heard from when this file loads, before the kit's menu listens: its own
 * Escape, where the menu is open behind the card, closes that and lets nobody else hear, and the card would stay up.
 */
let up: HTMLDialogElement | null = null;
if (typeof addEventListener === "function")
  addEventListener(
    "keydown",
    (e: KeyboardEvent) => {
      if (!up) return;
      e.stopImmediatePropagation();
      if (e.key !== "Escape") return;
      e.preventDefault();
      up.close();
    },
    true,
  );

/**
 * For someone who pressed Sign in on this site's own page and came to the room where no panel can be shown: BitBrowser,
 * which has no page that keeps the screen, and a plain tab. BitLogin opens in a window there, and a browser opens one
 * only at a press on this page. So it has to be asked again, and it is asked in the middle of the view with one large
 * button, not as a row to find in a menu (the orchestrator, 2026-12-21: BitBrowser is where the headset visitors are).
 *
 * `signIn` is called inside the press itself, which is what lets the window open.
 *
 * What comes back puts the card away with nothing said, for a headset session that starts while it is up, where a page's
 * card can't be seen. It answers whether the card was still up.
 */
export function signInCard(o: { host: string; signIn(): void; notNow(): void }): () => boolean {
  const sheet = document.createElement("dialog");
  sheet.className = "sheet notice sign-in-card large";
  sheet.setAttribute("aria-labelledby", "sign-in-card-title");
  const title = document.createElement("h2");
  title.id = "sign-in-card-title";
  title.textContent = "Sign in";
  const words = document.createElement("p");
  words.textContent = `${o.host} opens in a window of its own and asks you there. This room sees who you are only once you allow it.`;
  const go = document.createElement("button");
  go.type = "button";
  go.className = "button primary";
  go.textContent = `Sign in, at ${o.host}`;
  const not = document.createElement("button");
  not.type = "button";
  not.className = "button";
  not.textContent = "Not now";
  let answered = false;
  go.addEventListener("click", () => {
    answered = true;
    o.signIn();
    sheet.close();
  });
  not.addEventListener("click", () => sheet.close());
  // Its keys are its own: none walks them about the room behind it, and Escape puts the card away without bringing the
  // menu up as well (above). What another key does by itself (Enter on a button, Tab) is the browser's, and still happens.
  up = sheet;
  // Escape and the browser's own way of closing it are "Not now" too.
  sheet.addEventListener("close", () => {
    if (up === sheet) up = null;
    sheet.remove();
    if (!answered) o.notNow();
  });
  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(go, not);
  sheet.append(title, words, actions);
  document.body.append(sheet);
  sheet.showModal();
  go.focus();
  return () => {
    if (!sheet.open) return false;
    answered = true;
    sheet.close();
    return true;
  };
}
