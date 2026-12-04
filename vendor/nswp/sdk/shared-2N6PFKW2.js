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
function mayFetchUnasked(url, host = pageHost(), page = pageHref()) {
  if (typeof url !== "string" || !url) return false;
  let resolved;
  try {
    resolved = page ? new URL(url, page) : new URL(url);
  } catch {
    return false;
  }
  try {
    if (page && resolved.origin !== "null" && resolved.origin === new URL(page).origin) return true;
  } catch {
  }
  const problem = publicAddressProblem(resolved.href);
  if (!problem) return true;
  return problem !== "address" && !!host && isTryingHost(host);
}

export {
  mayFetchUnasked
};
