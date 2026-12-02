// packages/sdk/src/leaving.ts
var onPurposeUntil = 0;
function leavingOnPurpose() {
  onPurposeUntil = Date.now() + 5e3;
}
var leftOnPurpose = () => Date.now() < onPurposeUntil;

export {
  leavingOnPurpose,
  leftOnPurpose
};
