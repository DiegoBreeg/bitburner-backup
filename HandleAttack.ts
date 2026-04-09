export class HandleAttack {
  #ns: NS;

  public constructor(ns: NS) {
    this.#ns = ns;
  }

  public async execute() {
    const command = await this.handle();

    if (command.method === "weaken") await this.#ns.weaken(command.host);
    if (command.method === "grow") await this.#ns.grow(command.host);
    if (command.method === "hack") await this.#ns.hack(command.host);
  }

  private async handle(port = 1) {
    await this.#ns.nextPortWrite(1);
    return JSON.parse(this.#ns.peek(1)) as { method: string, host: string };
  }
}


export async function main(ns: NS) {
  const handleAttack = new HandleAttack(ns);

  while (true) {
    await handleAttack.execute();
  }
}