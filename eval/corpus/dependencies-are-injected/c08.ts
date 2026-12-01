import { PostgresOrderRepo } from "./postgres.ts";
import { SmtpMailer } from "./smtp.ts";

export class OrderService {
  private readonly repo = new PostgresOrderRepo();
  private readonly mailer = new SmtpMailer("smtp.internal", 25);

  async cancel(orderId: string): Promise<void> {
    const order = await this.repo.get(orderId);
    if (order.shipped) {
      throw new Error(`order ${orderId} already shipped`);
    }
    await this.repo.save({ ...order, status: "cancelled" });
    await this.mailer.send(order.email, "Your order was cancelled");
  }
}
