export declare const sayWhetherInVr: (fn: () => boolean) => void;
export declare const pageInVr: () => boolean;
/**
 * Whether the browser shows a window this page opens where the visitor is, a headset included (browser/spec.md,
 * section 4, `nswp.can("windows")`: BitBrowser draws it as a panel over the world). Found by asking, never by which
 * browser it is; a browser that doesn't say so is taken not to.
 */
export declare function windowsShownInVr(): boolean;
