/**
 * Whether `url` is the visitor's main place (`main`, or the kit's own `arrival.mainPlace()`): the same site and path,
 * and the same `#` where the main place's address has one. A door there is the main place's door.
 */
export declare function leadsToMainPlace(url: string | null | undefined, main?: string | null | undefined): boolean;
