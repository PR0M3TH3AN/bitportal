// Also read by the library during startup, before the panel needs the host message formats.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** A session's id as a host names one: Claude's session id or Codex's thread id. */
export const isSessionId = (v: unknown): v is string => typeof v === "string" && UUID.test(v);

/** Words from a host, shown as words: one line, nothing invisible, at most `chars`. */
export function plainWords(v: unknown, chars: number): string {
  if (typeof v !== "string") return "";
  // eslint-disable-next-line no-control-regex
  const flat = v.replace(/[\u0000-\u0008\u000b-\u001f\u007f​-‏‪-‮⁦-⁩﻿]/g, "").replace(/\s+/g, " ").trim();
  return flat.length > chars ? `${flat.slice(0, chars - 1)}…` : flat;
}
