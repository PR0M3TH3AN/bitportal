// packages/sdk/src/unasked.ts
import { isTryingHost, publicAddressProblem } from "@nswp/core";
var pageHost = () => {
  try {
    return globalThis.location?.hostname ?? "";
  } catch {
    return "";
  }
};
var pageHref = () => {
  try {
    return globalThis.location?.href ?? "";
  } catch {
    return "";
  }
};
var pageBase = () => {
  try {
    return globalThis.document?.baseURI || pageHref();
  } catch {
    return pageHref();
  }
};
function mayFetchUnasked(url, host = pageHost(), page = pageHref(), base = page ? pageBase() || page : "") {
  if (typeof url !== "string" || !url) return false;
  let resolved;
  try {
    resolved = base ? new URL(url, base) : new URL(url);
  } catch {
    return false;
  }
  try {
    if (page && resolved.origin !== "null" && resolved.origin === new URL(page).origin) return !resolved.username && !resolved.password;
  } catch {
  }
  const problem = publicAddressProblem(resolved.href);
  if (!problem) return true;
  return problem !== "address" && !!host && isTryingHost(host);
}

export {
  mayFetchUnasked
};
