import { retry } from "./retry.ts";

export function syncInventory(client: { pull(): Promise<void> }): Promise<void> {
  return retry(() => client.pull(), 4, 250, 8000);
}
