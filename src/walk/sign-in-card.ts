/**
 * For someone who pressed Sign in on this site's own page and came to the room where no panel can be shown: BitBrowser,
 * which has no page that keeps the screen, and a plain tab. BitLogin opens in a window there, and a browser opens one
 * only at a press on this page. So it has to be asked again, and it is asked in the middle of the view with one large
 * button, not as a row to find in a menu (the orchestrator, 2026-12-21: BitBrowser is where the headset visitors are).
 *
 * `signIn` is called inside the press itself, which is what lets the window open.
 */
export function signInCard(o: { host: string; signIn(): void; notNow(): void }): HTMLDialogElement {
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
  let pressed = false;
  go.addEventListener("click", () => {
    pressed = true;
    o.signIn();
    sheet.close();
  });
  not.addEventListener("click", () => sheet.close());
  // Its keys are its own: none walks them about the room behind it, and Escape puts the card away without bringing the
  // menu up as well. Heard at the window, since a key goes to the page itself when nothing in the card has the focus.
  // What a key does by itself (Enter on a button, Tab, Escape) is the browser's, and still happens.
  const keepKeys = (e: KeyboardEvent): void => e.stopImmediatePropagation();
  addEventListener("keydown", keepKeys, true);
  // Escape and the browser's own way of closing it are "Not now" too.
  sheet.addEventListener("close", () => {
    removeEventListener("keydown", keepKeys, true);
    sheet.remove();
    if (!pressed) o.notNow();
  });
  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(go, not);
  sheet.append(title, words, actions);
  document.body.append(sheet);
  sheet.showModal();
  go.focus();
  return sheet;
}
