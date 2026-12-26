function e(t) {
  return /\b(?:Wolvic|OculusBrowser|PicoBrowser)\//u.test(t) || /\bQuest\b/u.test(t);
}
function o(t) {
  return e(t) ? "popup,width=1140,height=760" : "popup,width=480,height=760";
}
export {
  o as a,
  e as i
};
