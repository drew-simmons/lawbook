import axios from "axios";

const INVENTORY_TIMEOUT_MS = 4000;
const api = axios.create({ baseURL: "https://inventory.internal", timeout: INVENTORY_TIMEOUT_MS });

export async function stockLevel(sku: string): Promise<number> {
  const { data } = await api.get<{ available: number }>(`/stock/${sku}`);
  return data.available;
}
