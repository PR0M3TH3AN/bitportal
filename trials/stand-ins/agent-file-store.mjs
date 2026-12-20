// The sealed test host can retrieve only ciphertext captured in this trial.
import fs from "node:fs";
import path from "node:path";
const dir = process.env.NSWP_STANDIN_DIR;
if (dir) {
  const sealedFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    const hash = /^https:\/\/blossom\.bitblocks\.network\/([a-f0-9]{64})$/.exec(String(url))?.[1];
    if (!hash) return sealedFetch(url, options);
    const data = fs.readFileSync(path.join(dir,hash));
    return new Response(data,{headers:{"Content-Length":String(data.length)}});
  };
}
