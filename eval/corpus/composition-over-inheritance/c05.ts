export class Stack<T> extends Array<T> {
  peek(): T | undefined {
    return this[this.length - 1];
  }

  isEmpty(): boolean {
    return this.length === 0;
  }
}
