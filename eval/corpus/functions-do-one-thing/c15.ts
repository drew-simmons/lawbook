export class Stopwatch {
  private started: number | undefined;
  private elapsed = 0;

  constructor(private readonly now: () => number) {}

  start(): void {
    this.started ??= this.now();
  }

  stop(): void {
    if (this.started === undefined) return;
    this.elapsed += this.now() - this.started;
    this.started = undefined;
  }

  total(): number {
    return this.elapsed + (this.started === undefined ? 0 : this.now() - this.started);
  }
}
