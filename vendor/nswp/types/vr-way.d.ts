/** The parts of BitLogin a signer may hand the kit to draw in VR. */
export declare const VR_PARTS: readonly ["wallet", "files", "buy", "post", "lists"];
export type VrPart = (typeof VR_PARTS)[number];
/** The parts named, each once, in the list's own order; anything else is passed over. */
export declare function cleanVr(input: unknown): VrPart[];
/** How soon a `confirm` may be answered, and until when. */
export declare const VR_CONFIRM: {
    /** The press that says yes can't be made sooner than this after the question is shown. */
    readonly guardMs: 900;
    /** Nor later than this: the signer takes no answer after a minute. */
    readonly withinMs: 60000;
    /** The most lines of words one question carries; more are left off. */
    readonly lines: 40;
    /** The most files a pick offers; more are left off. */
    readonly files: 200;
    /** One line of BitLogin's words. */
    readonly lineChars: 300;
    /** The most accounts an Allow offers to answer as; more are left off. */
    readonly accounts: 12;
    /** An account's picture on an Allow: a PNG or JPEG sent whole, at most this many bytes... */
    readonly pictureBytes: number;
    /** ...and at most this many pixels on a side (checked where it is drawn: a larger one isn't drawn). */
    readonly picturePx: 96;
};
/**
 * What a question is for. "allow" is BitLogin's Allow (its VS2): a site asks to do things as the visitor, and they
 * allow it as one of their accounts, or say Not now. Running out counts as Not now: nothing is granted.
 */
export declare const VR_CONFIRM_WHATS: readonly ["pay", "take", "save", "buy", "have", "pick", "sign", "list", "allow"];
export type VrConfirmWhat = (typeof VR_CONFIRM_WHATS)[number];
/** One of the visitor's files at their sign-in address, as it lists them. */
export interface VrFile {
    id: string;
    name: string;
    size: number;
    type: string;
    private: boolean;
    folder: string;
}
/**
 * One thing an Allow would let the site do, in BitLogin's own words. `group` is BitLogin's own heading: one is drawn
 * wherever it changes. A sensitive one is marked, and drawn after the rest, under its own heading.
 */
export interface VrAllowLine {
    group: string;
    words: string;
    sensitive: boolean;
}
/** One of the visitor's accounts an Allow may be answered as, by its number (`n`) and nothing else. */
export interface VrAllowAccount {
    n: number;
    name: string;
    /** Its key, short, as BitLogin shows it. */
    short: string;
    /** A PNG or JPEG sent whole (`data:image/png;base64,...`), within `VR_CONFIRM.pictureBytes`. Never fetched. */
    picture?: string;
    /** Its colour (`#rrggbb`), drawn where there is no picture. */
    color?: string;
}
/** A careful question, in BitLogin's own words and amounts, for the kit to draw exactly. */
export interface VrConfirm {
    /** The question's own id, made by the signer, to answer it by. */
    confirm: string;
    what: VrConfirmWhat;
    title?: string;
    warning?: string;
    words?: string[];
    starting?: boolean;
    sats?: number;
    fee?: number;
    total?: number;
    mint?: string;
    name?: string;
    size?: number;
    private?: boolean;
    seller?: string;
    sellerKey?: string;
    service?: string;
    /** How long a purchase lasts, in seconds, where it ends. */
    lasts?: number;
    lines?: {
        role: string;
        sats: number;
        paid: boolean;
        label?: string;
    }[];
    files?: VrFile[];
    /** An Allow's site, as the browser reported it, and its family and name where BitLogin knows them. */
    site?: string;
    family?: string;
    siteName?: string;
    /** An Allow's lines (sent as `lines`; a purchase's `lines` are its prices). Sensitive ones last. */
    allows?: VrAllowLine[];
    /** An Allow's one line on where the rest (paying) is allowed instead. */
    more?: string;
    /** The accounts an Allow may be answered as, and the one chosen first. */
    accounts?: VrAllowAccount[];
    chosen?: number;
}
/** An account's picture as an Allow sends it: a PNG or JPEG, whole, within its bytes; anything else is "". */
export declare function cleanVrPicture(v: unknown): string;
/** One file as a pick lists it, or null. */
export declare function cleanVrFile(input: unknown): VrFile | null;
/** Read a `confirm` the signer sent, as words and amounts to draw. Null where it can't be drawn as it is. */
export declare function readVrConfirm(d: Record<string, unknown>): VrConfirm | null;
/** What the visitor's wallet holds, as BitLogin read it: in all, and at each of their mints. */
export interface VrWallet {
    balance: number;
    mints: {
        mint: string;
        sats: number;
    }[];
    /** Answering a claim: whether the invoice was paid, and its sats are now in the wallet. */
    claimed?: boolean;
}
/** The most mints a wallet's state lists; more are left off. */
export declare const VR_WALLET_MINTS = 20;
/** A cashu token as BitLogin takes it (`walletTake`). */
export declare const VR_TOKEN: RegExp;
/** Read a wallet's state, or null. */
export declare function readVrWallet(d: Record<string, unknown>): VrWallet | null;
