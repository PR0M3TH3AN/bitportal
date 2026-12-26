/**
 * A file loaded only when it is wanted (`import()`), that can be asked for again. When one fails to arrive, Chromium,
 * Firefox and WebKit all remember it for as long as the page is open: the same address gives the same failure back, with
 * no second request (measured by BitLogin, 2026-12-22). Under a new address it is fetched anew.
 *
 * The first go is the plain `import()`. After a failure, each further go asks for the same file with `?again=2`, `3`, ….
 * The file that failed never ran, so there is no second copy of it, and what it imports keeps its own addresses: whatever
 * the page already has of that is shared as ever. Where a file IT imports is the one that failed, Chrome and Firefox ask
 * for that one again too, and WebKit never does within the page (measured 2026-12-22, trials/ask-again.mjs). So a second
 * go may still fail until the page is opened again, and where somebody is waiting that is offered (`Reload`, on the front
 * page).
 *
 *   const cyberspace = askAgain(() => import("./cyberspace.js"), import.meta.url);
 *   const { createCyberspace } = await cyberspace();
 *
 * `load` holds one `import()` with its address written in it, and nothing else: the build puts the file's built address
 * there, and it is read from the function's own text, as nothing else in the page knows it. `from` is the address of the
 * file asking, which the built address is written from.
 */
export function askAgain<T>(load: () => Promise<T>, from: string, fetchAt: (address: string) => Promise<T> = (address) => import(/* @vite-ignore */ address) as Promise<T>): () => Promise<T> {
  const written = addressIn(String(load));
  let failed = 0;
  return async () => {
    try {
      return await (failed && written ? fetchAt(`${new URL(written, from).href}?again=${failed + 1}`) : load());
    } catch (e) {
      failed++;
      throw e;
    }
  };
}

/** The address in a function's one `import("…")`, or null. */
export const addressIn = (text: string): string | null => /\bimport\(\s*(["'`])([^"'`]+)\1\s*\)/.exec(text)?.[2] ?? null;
