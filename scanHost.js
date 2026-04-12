/** @param {NS} ns */
export function scanHost(ns, filters = {}) {
  const hostList = ns.scan();
  const myHackingLevel = ns.getHackingLevel();
  const ownServers = ["home", ...ns.getPurchasedServers()]

  let myOpenCapabilities = 0;
  if (ns.fileExists("BruteSSH.exe", "home")) myOpenCapabilities++;
  if (ns.fileExists("FTPCrack.exe", "home")) myOpenCapabilities++;
  if (ns.fileExists("relaySMTP.exe", "home")) myOpenCapabilities++;
  if (ns.fileExists("HTTPWorm.exe", "home")) myOpenCapabilities++;
  if (ns.fileExists("SQLInject.exe", "home")) myOpenCapabilities++;

  for (let i = 0; i < hostList.length; i++) {
    hostList.push(
      ...ns.scan(hostList[i]).filter(deepHost => !hostList.includes(deepHost))
    );
  }

  return hostList.filter(host => {
    if (filters.ownServers !== undefined) {
      if(ownServers.includes(host) !== filters.ownServers) return false;
    }

    if (filters.rootAccess !== undefined) {
      if (ns.hasRootAccess(host) !== filters.rootAccess) return false;
    }

    if (filters.canNuke !== undefined) {
      const portsOk = ns.getServerNumPortsRequired(host) <= myOpenCapabilities;
      if (portsOk !== filters.canNuke) return false;
    }

    if (filters.canHack !== undefined) {
      const hackLevelOk = ns.getServerRequiredHackingLevel(host) <= myHackingLevel;
      const portsOk = ns.getServerNumPortsRequired(host) <= myOpenCapabilities;
      const canReallyHack = hackLevelOk && portsOk;

      if (canReallyHack !== filters.canHack) return false;
    }

    return true;
  });
}