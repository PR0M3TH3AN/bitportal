type Info = {
    programs: {
        readonly length: number;
    } | null;
    memory: {
        textures: number;
        geometries: number;
    };
    render: {
        calls: number;
        triangles: number;
    };
};
type Log = {
    readonly on: boolean;
    causeId(name: string): number;
    cause(id: number): void;
    frame(now: number, level?: number, draws?: number, triangles?: number): void;
};
/** Causes this can see. Put them in the app's list, with the app's own. */
export declare const drawCauses: readonly ["new-shader", "new-texture", "new-shape"];
/** Call once a frame, after the main picture is drawn. Makes no garbage. */
export declare function watchFrames(log: Log, info: Info): (now: number, level?: number, draws?: number, triangles?: number) => void;
export {};
