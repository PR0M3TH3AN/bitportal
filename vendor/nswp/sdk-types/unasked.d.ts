/**
 * Whether an address someone else wrote may be fetched unasked from this page. It is read as the browser would fetch
 * it, against the page's own address: one on the page's own origin may always be; anything else (a whole address, or
 * `//name/…`, which goes to another site) is held to the public-name rule.
 */
export declare function mayFetchUnasked(url: string, host?: string, page?: string): boolean;
