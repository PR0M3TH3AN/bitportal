// packages/sdk/src/leaving.ts
var onPurposeUntil = 0;
var LAST_WORDS_MS = 1e3;
var lastWords = /* @__PURE__ */ new Set();
function beforeLeaving(send) {
  lastWords.add(send);
  return () => void lastWords.delete(send);
}
function sendLastWords() {
  if (!lastWords.size) return null;
  return new Promise((done) => {
    const timer = setTimeout(done, LAST_WORDS_MS);
    void Promise.allSettled([...lastWords].map(async (send) => send())).then(() => {
      clearTimeout(timer);
      done();
    });
  });
}
function leavingOnPurpose() {
  onPurposeUntil = Date.now() + 5e3;
}
var leftOnPurpose = () => Date.now() < onPurposeUntil;

export {
  beforeLeaving,
  sendLastWords,
  leavingOnPurpose,
  leftOnPurpose
};
