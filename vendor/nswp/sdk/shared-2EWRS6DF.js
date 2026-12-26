// packages/sdk/src/pay-answer.ts
var PAY_UNHEARD = "We didn't hear whether this was paid. Check your wallet before you send it again.";
var NO_RECEIPT_YET = "No receipt yet. If you did pay, press Buy again: what you paid is looked for first, and you see what is left to pay before anything goes.";
var CHECKING_PAID = "Checking whether anything was paid\u2026";
var NOT_PAID = "Not paid.";
var CLOSED_WORD_MS = 3e3;
var certain = (a) => !a || a.is === "unanswered" || a.is === "refused" && !a.words ? null : a;
var closedWord = (later) => new Promise((done) => {
  setTimeout(() => done(null), CLOSED_WORD_MS);
  void later.then(
    (a) => done(certain(a)),
    () => done(null)
  );
});
var paymentClosed = (sats) => `We don't know yet. If you pressed Pay, your ${sats.toLocaleString("en-US")} sat${sats === 1 ? "" : "s"} may have gone. If you didn't, nothing was paid. Press "Look again".`;
function tipEnded(answer, sats, name) {
  const is = answer === true ? "paid" : answer === false ? "refused" : answer.is;
  if (is === "paid") return `${sats} sats went to ${name}.`;
  if (is === "declined") return `The tip to ${name} didn't go.`;
  if (is === "unanswered") return `We didn't hear whether your tip to ${name} was paid. Check your wallet before you send it again.`;
  return typeof answer === "object" && answer.is === "refused" && answer.words || `The tip to ${name} wasn't finished.`;
}

// packages/sdk/src/refused.ts
var FROM_YOUR_PHONE = "Do this from your phone.";
var ONE_MOMENT = "One moment, then try again.";
var PAYMENT_FIRST = "Finish the payment that's open first.";
var PAYMENT_ON_ITS_WAY = "A payment is still on its way. Try again in a moment.";
var BUY_TOO_OFTEN = "Not paid. Your sats are still yours. Try again in a little while.";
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
  PAY_UNHEARD,
  NO_RECEIPT_YET,
  CHECKING_PAID,
  NOT_PAID,
  certain,
  closedWord,
  paymentClosed,
  tipEnded,
  FROM_YOUR_PHONE,
  ONE_MOMENT,
  PAYMENT_FIRST,
  PAYMENT_ON_ITS_WAY,
  BUY_TOO_OFTEN,
  tellRefused,
  tellSlow,
  tellOpen,
  refusedForNow,
  refusedWords
};
