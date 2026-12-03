/** @param {string | null | undefined} s */
const clean = (s) => (s ?? "").replace(/^[^\p{L}\p{N}]+/u, "").trim();

/**
 * @param {{ program?: { name?: string, key?: string }, title?: string, app?: string } | null | undefined} agent
 */
export function title(agent) {
  const prog = agent.program?.name;
  const live = clean(agent.title);
  const generic = [prog, agent.program?.key, agent.app].filter(Boolean).map(name => name.toLowerCase());
  const telling = live && !generic.includes(live.toLowerCase())
    && !/^[~/]|^[A-Za-z]:\\/.test(live) && !live.includes("@");
  return telling ? live : prog || agent.app || "Agent";
}
