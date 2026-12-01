export class Scheduler {
  private readonly queue: { at: number; run: () => void }[] = [];

  constructor(private readonly now: () => number) {}

  /** Runs `task` once `delayMs` has passed, the next time `tick` is called. */
  schedule(delayMs: number, task: () => void): void {
    const at = this.now() + delayMs;
    const index = this.queue.findIndex((entry) => entry.at > at);
    this.queue.splice(index === -1 ? this.queue.length : index, 0, { at, run: task });
  }

  /** Runs every task that is due, in the order they fall due. */
  tick(): number {
    let ran = 0;
    while (this.queue.length > 0 && this.queue[0]!.at <= this.now()) {
      this.queue.shift()!.run();
      ran += 1;
    }
    return ran;
  }
}
