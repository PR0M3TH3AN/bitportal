// Loaded before a script (node --import): every relay it asks is one on this machine, which answers a question with
// nothing and never answers the closing of a connection. A real one did that on 2026-12-25, and the build stood behind it
// for minutes after everything was written. Nothing reaches the network. Used by test/build-ends.test.ts.
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { writeSync } from "node:fs";

// The script runs as anybody's would: a setting of whoever runs the tests (BITPORTAL_LISTS=off asks no relay) isn't its own.
for (const name of Object.keys(process.env)) if (name.startsWith("BITPORTAL_")) delete process.env[name];

const text = (words) => { const b = Buffer.from(words); return Buffer.concat([b.length < 126 ? Buffer.from([0x81, b.length]) : Buffer.from([0x81, 126, b.length >> 8, b.length & 255]), b]); };
const server = createServer();
server.on("upgrade", (req, socket) => {
  socket.on("error", () => {});
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${createHash("sha1").update(`${req.headers["sec-websocket-key"]}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest("base64")}\r\n\r\n`);
  let had = Buffer.alloc(0);
  socket.on("data", (more) => {
    had = Buffer.concat([had, more]);
    while (had.length >= 6) {
      const long = (had[1] & 127) === 126, size = long ? had.readUInt16BE(2) : had[1] & 127, from = long ? 4 : 2;
      if (had.length < from + 4 + size) return;
      const mask = had.subarray(from, from + 4), said = Buffer.from(had.subarray(from + 4, from + 4 + size).map((x, i) => x ^ mask[i % 4])), kind = had[0] & 15;
      had = had.subarray(from + 4 + size);
      if (kind === 8) writeSync(2, "relay: asked to close, and doesn't\n");
      if (kind !== 1) continue;
      const [what, id] = JSON.parse(said.toString());
      if (what === "REQ") socket.write(text(JSON.stringify(["EOSE", id])));
    }
  });
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
// The relay itself keeps nothing running: only what the script left open does.
server.unref();
const at = `ws://127.0.0.1:${server.address().port}/`;
const Real = globalThis.WebSocket;
globalThis.WebSocket = class extends Real { constructor() { super(at); } };
globalThis.fetch = () => Promise.reject(new Error("no network in this test"));
