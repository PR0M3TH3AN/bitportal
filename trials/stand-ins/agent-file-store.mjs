// The sealed test host can only store and retrieve ciphertext inside this trial.
import {createHash} from "node:crypto";
import fs from "node:fs";
import path from "node:path";
const dir = process.env.NSWP_STANDIN_DIR;
if (dir) {
  const sealedFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    if (String(url)==="https://blossom.bitblocks.network/upload") {
      const proof=JSON.parse(Buffer.from(options.headers.Authorization.slice(6),"base64url")), keep=proof.tags.find(t=>t[0]==="retention")[1];
      if (options.method==="HEAD") return new Response(null,{headers:{"X-Agent-Retention":keep}});
      if (options.method!=="PUT" || options.body.length>2000000) return new Response(null,{status:400});
      const hash=createHash("sha256").update(options.body).digest("hex");
      if (options.headers["X-SHA-256"]!==hash) return new Response(null,{status:400});
      fs.appendFileSync(path.join(dir,"signers.jsonl"),JSON.stringify({hash,by:proof.pubkey,keep,files:proof.tags.filter(t=>t[0]==="x").map(t=>t[1])})+"\n");
      fs.writeFileSync(path.join(dir,hash),options.body,{flag:"wx"});
      return Response.json({sha256:hash,size:options.body.length,expires:Math.floor(Date.now()/1000)+Number(keep)});
    }
    const hash = /^https:\/\/blossom\.bitblocks\.network\/([a-f0-9]{64})$/.exec(String(url))?.[1];
    if (!hash) return sealedFetch(url, options);
    if (options?.method==="DELETE") {
      fs.unlinkSync(path.join(dir,hash));
      return new Response(null,{status:204});
    }
    const data = fs.readFileSync(path.join(dir,hash));
    return new Response(data,{headers:{"Content-Length":String(data.length)}});
  };
}
