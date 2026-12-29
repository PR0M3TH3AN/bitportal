import {
  clientBelieved
} from "./shared_RNP6YJ24.js";
import {
  clientMouse,
  onClientMouseWord
} from "./shared_KC445JCP.js";

// packages/sdk/src/mouse-free.ts
var toolFreesMouse = false;
var toolFreeWatchers = /* @__PURE__ */ new Set();
function freeMouseForTool(free) {
  if (free === toolFreesMouse) return;
  toolFreesMouse = free;
  for (const fn of [...toolFreeWatchers]) fn();
}
var clientFreesMouse = () => {
  const word = clientMouse();
  return toolFreesMouse || word.free && clientBelieved(word.origin);
};
function onClientFreesMouse(fn) {
  let was = clientFreesMouse();
  const looked = () => {
    const now = clientFreesMouse();
    if (now === was) return;
    was = now;
    fn(now);
  };
  toolFreeWatchers.add(looked);
  const stopClient = onClientMouseWord(looked);
  return () => {
    toolFreeWatchers.delete(looked);
    stopClient();
  };
}

export {
  freeMouseForTool,
  clientFreesMouse,
  onClientFreesMouse
};
