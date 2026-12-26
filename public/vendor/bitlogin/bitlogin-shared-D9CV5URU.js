function e(t) {
  return /\b(?:BitBrowser|Wolvic|OculusBrowser|PicoBrowser)\//u.test(t) || /\bQuest\b/u.test(t);
}
function r(t) {
  return e(t) ? "popup,width=1140,height=760" : "popup,width=480,height=760";
}
export {
  r as a,
  e as i
};
