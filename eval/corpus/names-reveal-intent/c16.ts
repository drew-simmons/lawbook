export interface Api {
  getUser(id: string): Promise<unknown>;
  getOrder(id: string): Promise<unknown>;
  getInvoice(id: string): Promise<unknown>;
}

export function makeApi(baseUrl: string): Api {
  const getJson = (path: string) => fetch(`${baseUrl}${path}`).then((response) => response.json());
  return {
    getUser: (id) => getJson(`/users/${id}`),
    getOrder: (id) => getJson(`/orders/${id}`),
    getInvoice: (id) => getJson(`/invoices/${id}`),
  };
}
