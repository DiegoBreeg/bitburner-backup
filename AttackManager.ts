export class AttackManager {
  #hostnameList: string[];
  readonly #ns: NS;

  public constructor(ns: NS) {
    this.#ns = ns;
    this.#hostnameList = this.scanHostnames();
  }

  private scanHostnames() {
    const edgeHostnames = this.#ns.scan();
    for (let i = 0; i <= edgeHostnames.length; i++) {
      const hostname = edgeHostnames[i];
      const nextHostnames = [...this.#ns.scan(hostname)];
      const unstoredHostnames = nextHostnames.filter((nextHost) => edgeHostnames.every((storedHost) => nextHost !== storedHost));
      edgeHostnames.push(...unstoredHostnames);
    }
    return edgeHostnames;
  }


  public sendCommand(command: string, target: string) {
    this.#ns.clearPort(1);
    this.#ns.writePort(1, JSON.stringify({ command, target, timestamp: new Date() }));
    this.#ns.tprint(`[${new Date().toLocaleTimeString()}] ${command} ${target}`);
  }

  public commandAttack() {
    this.#hostnameList.forEach(host => {
      const minHackingLevel = this.#ns.getServerRequiredHackingLevel(host);
      const hackingLevel = this.#ns.getHackingLevel();
      const minServerMinSecurityLevel = this.#ns.getServerMinSecurityLevel(host);
      const serverMinSecurityLevel = this.#ns.getServerSecurityLevel(host);
      const serverMaxMoney = this.#ns.getServerMaxMoney(host);
      const serverMoneyAvaliable = this.#ns.getServerMoneyAvailable(host);

      if(host === "home") return;
      if (minHackingLevel > hackingLevel) return;

      if (!this.#ns.hasRootAccess(host)) return;

      if (serverMinSecurityLevel !== minServerMinSecurityLevel) {
        this.sendCommand("WEAKEN", host);
        return;
      }

      if (serverMoneyAvaliable !== serverMaxMoney) {
        this.sendCommand("GROW", host);
        return;
      }

      this.sendCommand("HACK", host);
    });
  }

}

export async function main(ns: NS) {
  const attackManager = new AttackManager(ns);

  while(true) {
    attackManager.commandAttack();
    ns.tprint(ns.readPort(1));
    await ns.sleep(1000);
  }
}

const backup = {
  "hostname": "n00dles",
  "ip": "23.4.3.0",
  "sshPortOpen": false,
  "ftpPortOpen": false,
  "smtpPortOpen": false,
  "httpPortOpen": false,
  "sqlPortOpen": false,
  "hasAdminRights": true,
  "cpuCores": 1,
  "isConnectedTo": false,
  "ramUsed": 0,
  "maxRam": 4,
  "organizationName": "Noodle Bar",
  "purchasedByPlayer": false,
  "backdoorInstalled": false,
  "baseDifficulty": 1,
  "hackDifficulty": 1,
  "minDifficulty": 1,
  "moneyAvailable": 70000,
  "moneyMax": 1750000,
  "numOpenPortsRequired": 0,
  "openPortCount": 0,
  "requiredHackingSkill": 1,
  "serverGrowth": 3000
}