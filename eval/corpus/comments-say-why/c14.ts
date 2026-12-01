export class RingBuffer<T> {
  private readonly items: (T | undefined)[];
  private head = 0;
  private size = 0;

  constructor(private readonly capacity: number) {
    this.items = new Array(capacity);
  }

  push(item: T): void {
    // head always points at the oldest item, so a full buffer overwrites it and advances.
    this.items[(this.head + this.size) % this.capacity] = item;
    if (this.size === this.capacity) {
      this.head = (this.head + 1) % this.capacity;
    } else {
      this.size += 1;
    }
  }
}
