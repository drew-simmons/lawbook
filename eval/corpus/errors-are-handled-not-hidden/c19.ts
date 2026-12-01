export class NotFoundError extends Error {
  constructor(readonly resource: string) {
    super(`${resource} was not found`);
  }
}

export function getOrder(api: Api, id: string): Promise<Order> {
  return api.get<Order>(`/orders/${id}`).catch((error: { status?: number }) => {
    if (error.status === 404) {
      throw new NotFoundError(`order ${id}`);
    }
    throw error;
  });
}

interface Order { id: string; total: number }
interface Api { get<T>(path: string): Promise<T> }
