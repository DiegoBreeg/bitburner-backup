import {ScanHosts} from "scripts/ScanHosts.ts"
import {GrantRootAccess} from "scripts/GrantRootAccess.ts"
import {Zombify} from "scripts/Zombify.ts"

export class CommandAttack {
  #ns: NS;
  #scanHosts: ScanHosts;
  #grantRootAccess: GrantRootAccess;
  #zombify: Zombify;

  public constructor(
    ns:NS,
    scanHosts: ScanHosts,
    grantRootAccess: GrantRootAccess,
    zombify: Zombify) {
    this.#ns = ns;
    this.#scanHosts = scanHosts;
    this.#grantRootAccess = grantRootAccess;
    this.#zombify = zombify;
  }

  public execute() {
    const hostList = this.#scanHosts.execute({excludedHostList: ["home"]});

    hostList.forEach( host => {
      const hasAccess = this.#grantRootAccess.execute(host);
      if(!hasAccess) return;

      this.#zombify.execute(host);
      const sent = this.sendCommand(host);
      this.#ns.disableLog("ALL");
      this.#ns.print(sent);
    });
  }

  private sendCommand(host: string, port = 1) {
    if(this.needWeaken(host)) return this.writeOnPort(host, "weaken");
    if(this.needGrow(host)) return this.writeOnPort(host, "grow");

    this.#ns.hack(host);
    return {host, method: "hack"};
  }

  private writeOnPort(host: string, method: string, port = 1) {
    this.#ns.clearPort(port);
    this.#ns.writePort(port, JSON.stringify({method, host}));
    return {method, host};
  }

  private needWeaken(host: string): boolean {
    return  this.#ns.getServerSecurityLevel(host) !== this.#ns.getServerMinSecurityLevel(host);
  }

  private needGrow(host: string): boolean {
    return this.#ns.getServerMaxMoney(host) !== this.#ns.getServerMoneyAvailable(host);
  }

}

export async function main(ns: NS) {
  const scanHosts = new ScanHosts(ns);
  const grantRootAccess = new GrantRootAccess(ns);
  const zombify = new Zombify(ns);
  const commandAttack = new CommandAttack(
    ns,
    scanHosts,
    grantRootAccess,
    zombify
  );

  while(true) {
    commandAttack.execute();
    await ns.sleep(10);
  }
}