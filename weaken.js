/** @param {NS} ns */
export async function main(ns) {
  const [host, delay] = ns.args;

  if(delay > 0) await ns.sleep(delay);

  ns.weaken(host);
}