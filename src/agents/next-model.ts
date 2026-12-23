// The model someone chose for their next message, by "computer/session". A message to another model has another price,
// so the choice stays with its thread, as unsent words do, until it is used or they change it, and it is said when it
// can't be kept. The field in the page only shows it.
export function nextModels() {
  const chosen = new Map<string, string>(), gone = new Map<string, string>();
  return {
    get size(): number { return chosen.size; },
    of: (key: string): string => chosen.get(key) ?? "",
    /** Their own choice; "" is the session's own model. */
    pick(key: string, name: string): void {
      gone.delete(key);
      if (name) chosen.set(key, name);
      else chosen.delete(key);
    },
    /** What this thread's computer offers, as it now says. */
    offered(key: string, names: readonly string[]): void {
      const name = chosen.get(key);
      if (!name || names.includes(name)) return;
      chosen.delete(key);
      gone.set(key, name);
    },
    /** A message was delivered with `name`. */
    used(key: string, name: string): void {
      gone.delete(key);
      if (chosen.get(key) === name) chosen.delete(key);
    },
    /** What to say under the message box; "" for nothing. */
    words(key: string): string {
      const name = chosen.get(key), was = gone.get(key);
      return name ? `Next message uses ${name}. Your provider’s rates may differ.` :
        was ? `${was} is no longer offered here. Next message uses the session’s own model.` : "";
    },
    /** Only the threads for which `stays` says yes. */
    keep(stays: (key: string) => boolean): void {
      for (const map of [chosen, gone]) for (const key of map.keys()) if (!stays(key)) map.delete(key);
    },
    clear(): void { chosen.clear(); gone.clear(); },
    /** For a page that loads itself again, and back after it, under what they have chosen since. */
    all: (): [string, string][] => [...chosen],
    back(was: readonly [string, string][] | undefined): void {
      for (const [key, name] of was ?? []) if (!chosen.has(key) && !gone.has(key)) chosen.set(key, name);
    },
  };
}
