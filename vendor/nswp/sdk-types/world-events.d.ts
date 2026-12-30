export declare const worldEvents: {
    readonly app: "world";
    readonly causes: readonly ["new-shader", "new-texture", "new-shape", "model", "sound", "picture", "person", "world-code"];
    readonly events: {
        readonly open: {
            readonly step: readonly ["page", "menu", "place", "world-code", "doors", "room", "headset", "shaders", "ready", "entrance"];
            readonly result: readonly ["ok", "failed", "slow"];
            readonly ms: 600000;
        };
        readonly arrival: {
            readonly drawn: 600000;
            readonly headset: 600000;
            readonly busy: 10000;
        };
        readonly view: {
            readonly on: readonly ["screen", "headset"];
            readonly route: readonly ["base", "projection"];
            readonly width: 8192;
            readonly height: 8192;
            readonly samples: 16;
            readonly depth: 32;
            readonly hz: 500;
        };
        readonly headset: {
            readonly state: readonly ["started", "hidden", "visible", "ended"];
        };
        readonly graphics: {
            readonly state: readonly ["lost", "restored"];
        };
        readonly file: {
            readonly kind: readonly ["model", "sound", "picture", "music"];
            readonly result: readonly ["arrived", "refused", "failed"];
            readonly ms: 600000;
        };
        readonly part: {
            readonly stopped: readonly ["world-code", "drawing", "hands", "menu", "panels", "crossing", "walking", "doors", "seats", "people", "place", "other"];
        };
        readonly door: {
            readonly how: readonly ["chosen", "walked", "main", "home", "link"];
            readonly result: readonly ["went", "stayed", "unreachable", "failed", "unanswered", "walked-away"];
            readonly ms: 600000;
        };
        readonly asked: {
            readonly for: readonly ["names", "scores", "items", "listing", "saves", "bag", "lists", "other"];
            readonly result: readonly ["found", "none", "unreached"];
            readonly ms: 600000;
        };
        readonly room: {
            readonly state: readonly ["connecting", "open", "no-relays", "full", "closed"];
            readonly people: 99;
            readonly ms: 600000;
        };
        readonly line: {
            readonly state: readonly ["open", "never-opened", "dropped"];
            readonly ms: 600000;
        };
    };
};
