// packages/sdk/src/programs-running.ts
var programs = /* @__PURE__ */ new Set();
function addProgram(running) {
  programs.add(running);
  return () => void programs.delete(running);
}
var programsRunning = () => [...programs].some((running) => running());

export {
  addProgram,
  programsRunning
};
