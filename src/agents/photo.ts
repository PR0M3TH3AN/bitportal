// A picture made ready to send: small enough for a temporary file, and without what a camera writes beside it (where it
// was taken, which phone). Done here, before it is encrypted, so the original never leaves the device.
const MOST_SIDE = 2000;
const MOST_IN = 80_000_000;
const PICTURE = /\.(png|jpe?g|webp|heic|heif)$/i;
export const isPicture = (file: Pick<File, "name" | "type">) => PICTURE.test(file.name) || /^image\/(png|jpeg|webp|hei[cf])$/.test(file.type);
const isHeic = (file: File) => /\.hei[cf]$/i.test(file.name) || /^image\/hei[cf]/.test(file.type);

/** A PNG without what is written beside its picture (camera details, notes); the picture itself is untouched. Null where it can't be read. */
export function plainPng(bytes: Uint8Array): Uint8Array<ArrayBuffer> | null {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 20 || view.getUint32(0) !== 0x89504e47) return null;
  const out = new Uint8Array(bytes.length);
  out.set(bytes.subarray(0, 8));
  let size = 8;
  for (let at = 8; at + 12 <= bytes.length;) {
    const type = String.fromCharCode(...bytes.subarray(at + 4, at + 8)), next = at + 12 + view.getUint32(at);
    if (next > bytes.length) return null;
    if (!["eXIf", "iTXt", "tEXt", "zTXt", "tIME"].includes(type)) {
      out.set(bytes.subarray(at, next), size);
      size += next - at;
    }
    if (type === "IEND") return out.slice(0, size);
    at = next;
  }
  return null;
}

/** The size to draw it at: its long side no more than `most`, never larger than it is. */
export function fitted(width: number, height: number, most = MOST_SIDE) {
  const by = Math.min(1, most / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * by)), height: Math.max(1, Math.round(height * by)) };
}

async function decoded(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    if (!image.naturalWidth || !image.naturalHeight) throw Error();
    return image;
  } catch {
    throw Error(isHeic(file) ? "This browser can’t open HEIC photos. Save it as a JPEG, then choose that." : "Couldn’t open that picture.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** The picture to send, no larger than `limit` bytes, and one short line on what was done to it ("" for nothing). */
export async function photoToSend(file: File, limit: number): Promise<{ file: File; said: string }> {
  if (!isPicture(file)) return { file, said: "" };
  if (!file.size || file.size > MOST_IN) throw Error("Choose a picture under 80 MB.");
  const png = /\.png$/i.test(file.name) || file.type === "image/png";
  // A screenshot that fits keeps its picture exactly: its small writing stays sharp.
  const plain = png && file.size <= limit ? plainPng(new Uint8Array(await file.arrayBuffer())) : null;
  if (plain) {
    await decoded(file);
    return { file: plain.length === file.size ? file : new File([plain], file.name, { type: "image/png" }), said: "" };
  }
  const image = await decoded(file);
  const canvas = document.createElement("canvas");
  const draw = canvas.getContext("2d");
  if (!draw) throw Error("This browser can’t make that picture smaller.");
  for (const [side, quality] of [[MOST_SIDE, .86], [MOST_SIDE, .72], [1500, .72], [1000, .6]] as const) {
    Object.assign(canvas, fitted(image.naturalWidth, image.naturalHeight, side));
    // JPEG has no see-through parts: they come out white, not black.
    draw.fillStyle = "#fff";
    draw.fillRect(0, 0, canvas.width, canvas.height);
    draw.drawImage(image, 0, 0, canvas.width, canvas.height);
    const made = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
    if (!made || made.type !== "image/jpeg") break;
    if (made.size > limit) continue;
    const name = (file.name.replace(/\.[^.]*$/, "") || "photo").slice(0, 100) + ".jpg";
    const smaller = canvas.width < image.naturalWidth;
    canvas.width = canvas.height = 0;
    return { file: new File([made], name, { type: "image/jpeg" }), said: (smaller ? "Made smaller here" : "Copied here") + ", without where it was taken" };
  }
  throw Error("Couldn’t make that picture small enough.");
}
