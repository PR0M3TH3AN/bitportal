/**
 * A page's code files named in the page itself. A browser otherwise learns of them only from the page's first script,
 * once that has come: one more wait on the line before most of the code is even asked for. Named with `modulepreload`,
 * they are asked for with the page. They are the same files at the same addresses, so what a browser keeps between
 * visits is untouched. Only what the page's script always loads is named: never what is loaded when it is needed.
 */

/** What an entry loads as it starts, from esbuild's own account of the build: its files' paths there, itself left out. */
export function loadedAtStart(outputs, entry) {
  if (!outputs[entry]) throw new Error(`Not built: ${entry}`);
  const found = new Set([entry]);
  for (const file of found) for (const i of outputs[file]?.imports ?? []) if (i.kind === "import-statement" && !i.external && outputs[i.path]) found.add(i.path);
  found.delete(entry);
  return [...found];
}

/** The page with those files named right before its own script, so whatever stands ahead of that script stays first. */
export function nameCode(html, script, files) {
  const tag = `<script type="module" src="${script}"></script>`;
  if (html.split(tag).length !== 2) throw new Error(`The page must load ${script} once`);
  return html.replace(tag, () => files.map((f) => `<link rel="modulepreload" href="${f}">`).join("") + tag);
}
