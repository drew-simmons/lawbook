type Action = { type: "add"; amount: number } | { type: "reset" } | { type: "noop" };

export function counter(state: number, action: Action): number {
  if (action.type === "reset") {
    return 0;
  }
  if (action.type === "noop") {
    return state;
  }
  if (action.amount < 0) {
    throw new RangeError(`amount must be positive, got ${action.amount}`);
  }
  return state + action.amount;
}
