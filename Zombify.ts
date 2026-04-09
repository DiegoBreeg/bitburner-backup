export class Zombify {
  #ns: NS;

  public constructor(ns: NS) {
    this.#ns = ns;
  }

  public execute(host: string, script = "scripts/HandleAttack.ts", threads = 0): boolean {
    if (!this.#ns.hasRootAccess(host)) return false;
    if (this.#ns.scriptRunning(script, host)) return true;
    if (!this.#ns.fileExists(script, host)) this.#ns.scp(script, host);

    const avaliableThreads = this.calculeThreads(script, host);

    if(!avaliableThreads) return false;
    if(threads) return !!this.#ns.exec(script, host, threads);

    return !!this.#ns.exec(script, host, avaliableThreads);
  }

  private calculeThreads(script: string, host: string) {
    const cost = this.#ns.getScriptRam(script, host);
    const avaliableRAM = this.#ns.getServerMaxRam(host) - this.#ns.getServerUsedRam(host);
    return Math.floor(avaliableRAM / cost);
  }

}