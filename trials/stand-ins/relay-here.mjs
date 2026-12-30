// A small relay on this machine, for a trial whose browser, BitLogin and helper are all real: it checks each signature,
// keeps the newest of a replaceable record, tells open subscriptions, and gives at most 500 records for one question, as
// BitRelay does. `bring` takes records as BitRelay's import does: the same rules, and no open subscription hears of it.
export async function relayHere({ WebSocketServer, verify, most = 500 }) {
  const kept = new Map(), open = new Map();
  const d = (e) => e.tags.find((t) => t[0] === "d")?.[1] ?? "";
  const place = (e) => (e.kind >= 30000 && e.kind < 40000 ? `${e.kind}:${e.pubkey}:${d(e)}` : e.kind === 0 || e.kind === 3 || (e.kind >= 10000 && e.kind < 20000) ? `${e.kind}:${e.pubkey}` : e.id);
  const fits = (e, f) => (!f.ids || f.ids.includes(e.id)) && (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) &&
    (f.since === undefined || e.created_at >= f.since) && (f.until === undefined || e.created_at <= f.until) &&
    Object.entries(f).every(([k, v]) => k[0] !== "#" || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
  /** "" where it was taken; else why not. */
  const take = (e) => {
    if (!verify(e)) return "invalid";
    const was = kept.get(place(e));
    if (was?.id === e.id) return "duplicate";
    if (was && (was.created_at > e.created_at || (was.created_at === e.created_at && was.id < e.id))) return "superseded";
    kept.set(place(e), e);
    return "";
  };
  const wss = new WebSocketServer({ port: 0, host: "127.0.0.1" });
  await new Promise((ok) => wss.on("listening", ok));
  wss.on("connection", (socket) => {
    const mine = new Map();
    open.set(socket, mine);
    socket.on("close", () => open.delete(socket));
    socket.on("message", (raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      const say = (...x) => socket.readyState === 1 && socket.send(JSON.stringify(x));
      if (m[0] === "EVENT") {
        const no = take(m[1]);
        say("OK", m[1]?.id, no === "" || no === "duplicate", no && `${no}: not kept`);
        if (!no) for (const [s, subs] of open) for (const [id, filters] of subs) if (filters.some((f) => fits(m[1], f)) && s.readyState === 1) s.send(JSON.stringify(["EVENT", id, m[1]]));
      } else if (m[0] === "REQ") {
        const filters = m.slice(2), sent = new Set();
        for (const f of filters)
          for (const e of [...kept.values()].filter((e) => fits(e, f)).sort((a, b) => b.created_at - a.created_at || (a.id < b.id ? -1 : 1)).slice(0, Math.min(f.limit ?? most, most)))
            if (!sent.has(e.id)) sent.add(e.id), say("EVENT", m[1], e);
        say("EOSE", m[1]);
        mine.set(m[1], filters);
      } else if (m[0] === "CLOSE") mine.delete(m[1]);
    });
  });
  return { url: `ws://127.0.0.1:${wss.address().port}`, kept: () => [...kept.values()], bring: (events) => events.map((e) => ({ id: e.id, status: take(e) || "stored" })),
    close: () => { for (const s of wss.clients) s.terminate(); wss.close(); } };
}
