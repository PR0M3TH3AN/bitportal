/**
 * The sheet and its conversation are one interaction as far as a framed world is concerned.
 * The kit closes the sheet just before opening the chat. A close in between tells mouse-look
 * to capture the pointer and takes Send away from the visitor. Let the kit finish the switch
 * before reporting a close, and leave all focus changes to the kit.
 */
export function conversationSignals(forward: (name: string) => void, busy: () => boolean) {
  let pending = false;
  const settle = (): void => {
    if (!pending || busy()) return;
    pending = false;
    forward("menuClose");
  };
  const signal = (name: string): void => {
    if (name === "menuClose") {
      pending = true;
      queueMicrotask(settle);
      return;
    }
    if (name === "menuOpen") pending = false;
    forward(name);
    if (name === "chatClose" && pending) queueMicrotask(settle);
  };
  return { signal, settle };
}
