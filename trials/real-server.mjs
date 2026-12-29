// A build served by a real https server on this machine (127.0.0.1 only), with the headers the build's own host would send
// (served.mjs), for a trial whose pages must get their files as they do live. A route answers only what Playwright is
// holding at that moment: a frame opened again right after the browser's own error page isn't, yet, and its files went to
// the name lookup, which is closed in a sealed browser. The certificate is made for the run, and its key is gone at once.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:https";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { servedFrom } from "./served.mjs";

/** `sealed(args)`: Chrome's sealed arguments (sealed.mjs), with `host`, and no other name, leading to this server. */
export async function realServer(dir, host) {
  const own = mkdtempSync(join(tmpdir(), "real-server-"));
  let pair;
  try {
    execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2", "-subj", `/CN=${host}`, "-keyout", join(own, "k.pem"), "-out", join(own, "c.pem")], { stdio: "ignore" });
    pair = { key: readFileSync(join(own, "k.pem")), cert: readFileSync(join(own, "c.pem")) };
  } finally {
    rmSync(own, { recursive: true, force: true });
  }
  const from = servedFrom(dir);
  const server = createServer(pair, (req, res) => from({ fulfill: ({ status, contentType, headers = {}, body }) => { res.writeHead(status, { "content-type": contentType, ...headers }); res.end(body); } }, new URL(req.url, "https://x").pathname));
  await new Promise((up) => server.listen(0, "127.0.0.1", up));
  const { port } = server.address();
  return {
    port,
    sealed: (args) => args.map((a) => a.replace("--host-resolver-rules=", `--host-resolver-rules=MAP ${host} 127.0.0.1:${port}, `)),
    close: () => server.close(),
  };
}
