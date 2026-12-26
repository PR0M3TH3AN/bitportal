interface Limit {minutes:number; used:number; reset:number}
export interface Usage {at:number; windows:Limit[]; exhausted?:boolean; reset?:number}

export function readUsage(raw: unknown): Usage | undefined {
  const u = raw as Usage | undefined;
  if (!u || !Number.isSafeInteger(u.at) || u.at < 1 || !Array.isArray(u.windows)) return;
  const windows = u.windows.slice(0,2).flatMap(w =>
    w && Number.isSafeInteger(w.minutes) && w.minutes > 0 && w.minutes <= 525600 &&
    Number.isFinite(w.used) && w.used >= 0 && w.used <= 100 &&
    Number.isSafeInteger(w.reset) && w.reset > u.at && w.reset <= u.at + 366*86400 ?
    [{minutes:w.minutes,used:w.used,reset:w.reset}] : []);
  if (!windows.length && u.exhausted !== true) return;
  return { at:u.at, windows, ...(u.exhausted === true ? {exhausted:true} : {}),
    ...(Number.isSafeInteger(u.reset) && u.reset! > u.at && u.reset! <= u.at + 366*86400 ? {reset:u.reset} : {}) };
}

/** When a used-up allowance comes back, in seconds; 0 where it isn't used up or nobody said when. */
export function backAt(usage?: Usage, now = Date.now()/1000): number {
  if (!allowance(usage, now).limited) return 0;
  const full = usage!.windows.filter(w => w.reset > now && w.used >= 100).map(w => w.reset);
  return Math.max(usage!.exhausted && usage!.reset || 0, ...full);
}

/** Until when it surely can't answer, in seconds; 0 wherever that isn't certain. A refusal counts until its own hour. A
 *  full window without one is only a figure: it counts for an hour after it was reported. No hour, no certainty. */
export function surelyOut(usage?: Usage, now = Date.now()/1000): number {
  if (!usage || usage.at > now + 300 || !usage.exhausted && now - usage.at > 3600) return 0;
  const full = usage.windows.filter(w => w.reset > now && w.used >= 100).map(w => w.reset);
  return Math.max(0, usage.exhausted && usage.reset && usage.reset > now ? usage.reset : 0, ...full);
}

export function allowance(usage?: Usage, now = Date.now()/1000) {
  const unavailable = { limited:false, text:"Subscription usage unavailable" };
  if (!usage || usage.at > now + 300) return unavailable;
  const stamp = (sec:number) => new Date(sec*1000).toLocaleString(undefined,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"});
  const parts = usage.windows.filter(w => w.reset > now);
  const limited = parts.some(w => w.used >= 100) || !!usage.exhausted && (usage.reset ? now < usage.reset : now - usage.at < 3600);
  const text = parts.map(w => {
    const label = w.minutes%1440 === 0 ? w.minutes/1440 + "d" : w.minutes%60 === 0 ? w.minutes/60 + "h" : w.minutes + "m";
    const left = 100 - w.used;
    return label + " · " + (left > 0 && left < 1 ? "<1" : Math.floor(left)) + "% left · resets " + stamp(w.reset);
  });
  if (usage.exhausted && !usage.reset) text.push("Last reported limit reached · reset unknown");
  if (limited && usage.reset) text.push("Resets " + stamp(usage.reset));
  if (!text.length) return unavailable;
  return { limited, text:(limited ? "Limit reached · " : "") + text.join(" / ") + " · as of " + stamp(usage.at) };
}
