export declare const askWindowShown: (win: {
    closed: boolean;
}) => void;
export declare const askWindow: () => {
    closed: boolean;
} | null;
/** Tell `gone` once `win` has been closed. Returns what stops the looking. */
export declare function watchWindowGone(win: {
    readonly closed: boolean;
}, gone: () => void): () => void;
