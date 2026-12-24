// The window that asks which session a comment goes to (choose-session.ts), under a name the build takes for a script
// fetched only when it is needed: such a script is kept for good by browsers, and its name may have no hyphen
// (scripts/kept-for-good.mjs).
export { chooseSession } from "./choose-session.js";
