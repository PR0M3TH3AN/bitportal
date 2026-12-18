import * as T from "three";
import type { Controls } from "./ui/model.js";
export interface MonitorDetail {
    surface?: string;
    saved?: number | null;
    reduced?: number;
    instances?: string;
    plants?: {
        high: number;
        mid: number;
        low: number;
    };
}
export interface MonitorReading {
    fps: number;
    peakMs: number;
    hz?: number;
    triangles: number;
    calls: number;
    views: number;
    detail?: MonitorDetail;
}
export interface MonitorOptions {
    /** Local LOD rows, sampled only when the display refreshes. */
    detail?: () => MonitorDetail | undefined;
    blocked?: () => boolean;
    /** Optional trusted host hook. No geometry, pose or identity leaves the panel. */
    sample?: (elapsedMs: number, appFps: number, sessionHz?: number) => void;
}
/** Install at most once per renderer. Only wrap scene callbacks while the visitor has the display on. */
export declare function createPerformanceMonitor(renderer: T.WebGLRenderer, scene: T.Scene, options?: MonitorOptions): {
    toggle: () => void;
    stop: () => void;
    options: MonitorOptions;
    readonly active: boolean;
    readonly reading: MonitorReading | undefined;
    readonly panel: T.Mesh<T.PlaneGeometry, T.MeshBasicMaterial, T.Object3DEventMap> | undefined;
};
export type PerformanceMonitor = ReturnType<typeof createPerformanceMonitor>;
export declare function addPerformanceControl(controls: Controls, renderer: T.WebGLRenderer, monitor: PerformanceMonitor): void;
