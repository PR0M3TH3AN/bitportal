export function available(project: "bitportal"): boolean;
export function submission(project: "bitportal", metrics: { fps: number; peakMs: number; slowFrames: number }):
  ((event: MouseEvent, signal: AbortSignal) => Promise<string | undefined>) | undefined;
