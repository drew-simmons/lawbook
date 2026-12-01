import axios from "axios";

const api = axios.create({ baseURL: "https://inventory.internal" });

export async function stockLevel(sku: string): Promise<number> {
  const { data } = await api.get<{ available: number }>(`/stock/${sku}`);
  return data.available;
}
