/**
 * Whether an address someone else wrote may be fetched unasked from this page. It is read as the browser would fetch
 * it, against the document's base address (`base`): one that lands on the page's own origin (`page`'s) may always be,
 * unless it names a user or password; anything else (a whole address, `//name/…`, or a relative one where a `<base>`
 * points at another site) is held to the public-name rule.
 */
export declare function mayFetchUnasked(url: string, host?: string, page?: string, base?: string): boolean;
