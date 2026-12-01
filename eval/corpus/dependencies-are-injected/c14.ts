export interface OrderRepo { get(id: string): Promise<Order>; save(order: Order): Promise<void> }
export interface Mailer { send(to: string, subject: string): Promise<void> }
export interface Order { id: string; email: string; shipped: boolean; status: string }

export class OrderService {
  constructor(private readonly repo: OrderRepo, private readonly mailer: Mailer) {}

  async cancel(orderId: string): Promise<void> {
    const order = await this.repo.get(orderId);
    if (order.shipped) {
      throw new Error(`order ${orderId} already shipped`);
    }
    await this.repo.save({ ...order, status: "cancelled" });
    await this.mailer.send(order.email, "Your order was cancelled");
  }
}
