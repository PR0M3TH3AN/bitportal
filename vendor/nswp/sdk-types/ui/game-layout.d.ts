/** Closed, portable presentation data. All mutable values belong to the viewer. */
export declare const gameRoles: readonly ["health", "stamina", "other", "toolbar", "inventory", "map", "craft", "menu"];
export declare const corners: readonly ["top left", "top right", "bottom left", "bottom right"];
export declare const pigments: {
    mint: string;
    ice: string;
    honey: string;
    rose: string;
};
export declare const gameActions: readonly ["inventory", "map", "refill", "signal"];
export type GameRole = (typeof gameRoles)[number];
export type GameRow = {
    label: string;
    action: (typeof gameActions)[number];
    channel?: number;
};
export type GamePiece = {
    id: GameRole;
    label: string;
    slot: (typeof corners)[number];
    style: keyof typeof pigments;
    size: "small" | "regular" | "large";
    show: "always" | "diving" | "signal";
    channel: number;
    value?: "health" | "stamina" | "oxygen" | "signal" | "filters";
    low?: number;
    segments?: boolean;
    rows?: GameRow[];
};
export type GameLayout = {
    schema: "game-layout/1";
    pieces: GamePiece[];
};
export declare function gamePiece(id: GameRole): GamePiece;
export declare function decodeGameLayout(data: unknown): GameLayout;
export type GameReading = {
    current: number;
    maximum: number;
};
export type GameView = {
    diving: boolean;
    signal: (channel: number) => boolean;
    read: (value: NonNullable<GamePiece["value"]>, channel: number) => GameReading | undefined;
};
export declare function displayed(p: GamePiece, v: GameView): boolean;
export declare function gauge(p: GamePiece, v: GameView): {
    percent: number;
    low: boolean;
    text: string;
} | undefined;
