import { scanHost } from "./scanHost.js";

/** @param {NS} ns */
export async function main(ns) {
  const g_file = "grow.js";
  const h_file = "hack.js";
  const w_file = "weaken.js";

  const hostList = scanHost(ns, {
    ownServers: false,
    canHack: true,
    rootAccess: true
  });

  /*   const botList = hostList.filter(host => {
      if (ns.fileExists("BruteSSH.exe", "home")) ns.brutessh(target);
      if (ns.fileExists("FTPCrack.exe", "home")) ns.ftpcrack(target);
      if (ns.fileExists("relaySMTP.exe", "home")) ns.relaysmtp(target);
      if (ns.fileExists("HTTPWorm.exe", "home")) ns.httpworm(target);
      if (ns.fileExists("SQLInject.exe", "home")) ns.sqlinject(target);
      ns.nuke(host);
  
      if (!ns.fileExists(g_file, host)) ns.scp(g_file, host);
      if (!ns.fileExists(h_file, host)) ns.scp(h_file, host);
      if (!ns.fileExists(w_file, host)) ns.scp(w_file, host);
    }); */

  ns.print(hostList)
}