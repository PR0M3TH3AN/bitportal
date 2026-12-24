// packages/sdk/src/refused.ts
var FROM_YOUR_PHONE = "Do this from your phone.";
var ONE_MOMENT = "One moment, then try again.";
var PAYMENT_FIRST = "Finish the payment that's open first.";
var PAYMENT_ON_ITS_WAY = "A payment is still on its way. Try again in a moment.";
var onDevice = false;
var askedToWait = false;
var openWords = "";
var wordsFromSigner = "";
function tellRefused(o) {
  onDevice = o.device;
  if (o.words !== void 0) wordsFromSigner = o.words;
  if (!onDevice) wordsFromSigner = "";
}
function tellSlow(slow) {
  askedToWait = slow;
}
function tellOpen(words) {
  openWords = words;
}
var refusedForNow = () => askedToWait;
function refusedWords(otherwise) {
  if (openWords) return openWords;
  if (askedToWait) return ONE_MOMENT;
  return onDevice ? wordsFromSigner || FROM_YOUR_PHONE : otherwise;
}

export {
  FROM_YOUR_PHONE,
  ONE_MOMENT,
  PAYMENT_FIRST,
  PAYMENT_ON_ITS_WAY,
  tellRefused,
  tellSlow,
  tellOpen,
  refusedForNow,
  refusedWords
};
