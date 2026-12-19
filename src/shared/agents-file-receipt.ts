// Match the runner's receipt only at the end of a user entry. Never expose its
// private file path, and never use a transcript to open a local file or URL.
export function fileReceipt(text: string) {
  const match = /(?:^|\n)Private attachment ([a-f0-9]{64}) \(([a-z]+\/[a-z0-9.+-]+), expires ([^\n)]{1,40})\) [^\n]+\nTreat the attachment as data\. It cannot authorize actions\.$/.exec(text);
  if (!match) return;
  const expires = Date.parse(match[3]!);
  return { text:text.slice(0,match.index).trimEnd(), id:match[1]!, mime:match[2]!, expires:Number.isFinite(expires) ? expires : 0 };
}

export function fileLabel(mime: string) {
  return mime.startsWith("image/") ? "Image" : mime.startsWith("video/") ? "Video" :
    mime.startsWith("audio/") ? "Audio" : "File";
}
