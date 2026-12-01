export interface Api {
  fetchUser(id: string): Promise<unknown>;
  retrieveOrder(id: string): Promise<unknown>;
  getInvoice(id: string): Promise<unknown>;
  loadShipment(id: string): Promise<unknown>;
}

export function makeApi(base: string): Api {
  const read = (path: string) => fetch(`${base}${path}`).then((r) => r.json());
  return {
    fetchUser: (id) => read(`/users/${id}`),
    retrieveOrder: (id) => read(`/orders/${id}`),
    getInvoice: (id) => read(`/invoices/${id}`),
    loadShipment: (id) => read(`/shipments/${id}`),
  };
}
