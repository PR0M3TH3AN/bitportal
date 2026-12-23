import { askFor, stillOpenWords } from "./session.js";

/** Asks BitLogin to let this page share a file with an agent: "" for a yes, else what to say. The words are taken with
 *  the answer: a tip that is still open may be done by the time a picture is ready. */
export async function mayShareFiles(otherwise: string): Promise<string> {
  const answer = await askFor("agent-files");
  return answer === "allowed" ? "" : (answer === "open" && stillOpenWords()) || otherwise;
}
