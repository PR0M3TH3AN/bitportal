/**
 * How BitLogin's sign-in window is asked for, by the browser's own word for itself: wide in a headset's browser, where
 * the account and what is allowed fit side by side and it is read from a metre away; the usual narrow one elsewhere.
 * BitLogin's client opens its own windows by the same rule (test/sign-in-window-size.test.ts holds the two together). In
 * a headset BitPortal opens the window itself, in the press (`signInWindow`, session.ts), so it needs the rule too.
 */
export function signInWindowFeatures(userAgent: string = navigator.userAgent): string {
  const headset = /\b(?:Wolvic|OculusBrowser|PicoBrowser)\//u.test(userAgent) || /\bQuest\b/u.test(userAgent);
  return headset ? "popup,width=1140,height=760" : "popup,width=480,height=760";
}
