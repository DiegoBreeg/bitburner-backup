export class GrantRootAccess {
  #ns: NS;

  public constructor(ns:NS) {
    this.#ns = ns;
  }

  public execute(host: string, numPortsCanBeOpened: number = 0): boolean {
    if(this.#ns.hasRootAccess(host)) return true;
    if(this.#ns.getServerNumPortsRequired(host) > numPortsCanBeOpened) return false;
    return this.#ns.nuke(host);
  }

}