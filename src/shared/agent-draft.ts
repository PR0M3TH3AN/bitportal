// Only an explicit button activation delivers a message. In particular, a
// keyboard's implicit form submit must never send a draft or an attachment.
export function agentDraft(draft: HTMLTextAreaElement, send: HTMLButtonElement, accept: () => boolean) {
  send.type = "button";
  draft.enterKeyHint = "enter";
  draft.form!.onsubmit = e => e.preventDefault();
  draft.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      // Keep Return in the native multiline editor, away from menu shortcuts.
      e.stopPropagation();
      return;
    }
    if (e.key !== " " || e.isComposing || e.keyCode === 229 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!draft.value && !e.repeat && accept()) {
      e.preventDefault();
      e.stopPropagation();
    }
  });
  // Software keyboards may only emit beforeinput. Pasting or composing a
  // space, or a space in an existing draft, stays ordinary text.
  draft.addEventListener("beforeinput", e => {
    if (!draft.value && e.cancelable && !e.isComposing && e.inputType === "insertText" && e.data === " " && accept())
      e.preventDefault();
  });
}
