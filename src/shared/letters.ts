/**
 * The site's own letters on a sign drawn by hand (a canvas in a 3D place). A page's text asks for a letter's file by itself
 * and is drawn again once it has come; a canvas is neither. Most letters are in the files every page waits for; Greek and
 * rarer Latin ones are in the whole files (public/bitportal.css), which have to be asked for here.
 */

type Fonts = Pick<FontFaceSet, "check" | "load">;
/** As long as a browser holds a page's own text back for its letters (`font-display: block`). */
const WAIT_MS = 3000;
/** A letter that is only in the whole files, as the style says it to the browser (scripts/letters.json; test/letters.test.ts). */
export const ONLY_IN_THE_WHOLE = /[\u0180-\u0217\u021c-\u024f\u0384-\u0386\u0388-\u038a\u038c\u038e-\u03a1\u03a3-\u03ce]/u;
/** The files a text needs, of the two each way of writing has. */
const filesFor = (font: string, text: string): string[] => {
  const letters = [...text];
  return [letters.some((c) => !ONLY_IN_THE_WHOLE.test(c)) ? `small ${font}` : "", letters.some((c) => ONLY_IN_THE_WHOLE.test(c)) ? `whole ${font}` : ""].filter(Boolean);
};
/** Each file that was waited for, whether or not it came: never waited for twice. One having come says nothing of the other. */
const waited = new WeakMap<object, Set<string>>();

/**
 * Whether `text` can be drawn now in `font` (a canvas's `font`, by its first family). If not, its letters are asked for
 * and `again` is called once they are here, or can't be had in good time: drawn then, the text has whatever letters the
 * device has, as any letter the site's own files don't hold. Until then the sign is better left without it than drawn in
 * other letters that change.
 */
export function lettersHere(font: string, text: string, again: () => void, fonts: Fonts | undefined = globalThis.document?.fonts): boolean {
  if (!fonts) return true;
  let done = waited.get(fonts);
  if (!done) waited.set(fonts, (done = new Set()));
  const files = filesFor(font, text);
  if (files.every((f) => done.has(f))) return true;
  try {
    if (fonts.check(font, text)) return true;
    let told = false;
    const now = (): void => {
      if (told) return;
      told = true;
      for (const f of files) done.add(f);
      again();
    };
    void fonts.load(font, text).then(now, now);
    setTimeout(now, WAIT_MS);
    return false;
  } catch {
    return true;
  }
}
