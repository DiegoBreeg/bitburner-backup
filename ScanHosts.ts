type Args = {
  initialHost?: string;
  excludedHostList?: string[];
}
export class ScanHosts {
  #ns: NS;

  public constructor(ns: NS) {
    this.#ns = ns;
  }

  public execute(args: Args = {}) {
    const initialHost = args.initialHost || "home";
    const excludedHostList = args.excludedHostList || [];

    const hostList = this.#ns.scan(initialHost);

    for (let i = 0; i < hostList.length; i++) {
      const host = hostList[i];
      const nextHostlist = this.#ns.scan(host);
      const unstoredHostList = nextHostlist.filter(newHost => hostList.every(storedHost => storedHost !== newHost));
      hostList.push(...unstoredHostList);
    }

    return hostList.filter(host => !excludedHostList.includes(host));
  }
}