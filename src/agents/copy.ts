export function copyMessage(words:string) {
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "copy-message";
  copy.textContent = "Copy message";
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(words);
      copy.textContent = "Copied";
    } catch { copy.textContent = "Copy blocked"; }
    setTimeout(() => {copy.textContent = "Copy message";},1800);
  };
  return copy;
}
