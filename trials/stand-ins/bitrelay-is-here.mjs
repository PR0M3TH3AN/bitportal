// Loaded into the real helper after its seal (`node --import`): BitRelay's address is the trial's own relay (HERE). The
// roster has to name BitRelay itself, so it can't be another name in the helper's settings.
const WS = globalThis.WebSocket;
globalThis.WebSocket = class extends WS {
  constructor(url, ...rest) { super(/^wss:\/\/relay\.bitblocks\.network\/?$/.test(String(url)) ? process.env.HERE : url, ...rest); }
};
