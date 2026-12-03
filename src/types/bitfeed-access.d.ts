// The small part of the vendored BitFeed access lists (vendor/bitfeed/bitfeed-access.js, BitFeed 0.2.0) that
// BitPortal uses. The release ships no type declarations; these are kept by hand until it does.
import type { Enforce, Registry, BitFeedContext } from "bitfeed";

/** How one list read: the operators' allow and block lists, and the curation sets that are allow lists. */
export interface AccessListStatus {
  list: string;
  signer: string;
  d: string;
  status: "ok" | "empty" | "not_found" | "unreadable";
  reason?: string;
  id?: string;
  entries: number;
  skipped: number;
  /** Copies dated too far ahead of this clock, by id: not read. */
  futureDated: string[];
  warnings: string[];
}
/** What the operators' lists say, resolved: plain data, the same wherever it is resolved. */
export interface AccessSnapshot {
  v: 1;
  namespace: string;
  operators: string[];
  people: { allow: string[]; deny: string[] };
  addresses: { allow: string[]; deny: string[] };
  lists: AccessListStatus[];
  hash: string;
}
export interface AccessOptions {
  events: readonly unknown[];
  operators: readonly string[];
  namespace: string;
  allowList?: string;
  curationSets?: readonly string[];
  verify(event: unknown): boolean;
  now: number;
}
export function resolveAccess(options: AccessOptions): AccessSnapshot;
export function listFilters(o: { operators: readonly string[]; namespace: string; allowList?: string; curationSets?: readonly string[] }): Record<string, unknown>[];
export function registerAccessProviders(registry: Registry): Registry;
export function accessEnforce(options?: { allowOnly?: boolean; address?: readonly string[]; people?: readonly string[] }): Enforce;
export function withAccess<C extends BitFeedContext>(context: C, snapshot: AccessSnapshot): C;
export const ACCESS_FILTER_ID: string;
export const GOVERNANCE_KIND: number;
