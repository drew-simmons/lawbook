export async function loadOrders(api: Api, customer: string): Promise<Order[]> {
  const orders = await api.orders(customer);
  // const legacy = await api.legacyOrders(customer);
  // orders.push(...legacy.map(convertLegacy));
  return orders.filter((order) => order.status !== "cancelled");
  // return orders.sort((a, b) => a.placedAt - b.placedAt);
}

interface Order { id: string; status: string; placedAt: number }
interface Api { orders(customer: string): Promise<Order[]> }
