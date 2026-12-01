import { StripeClient } from "./stripe.ts";

export class BillingService {
  async charge(customerId: string, cents: number): Promise<string> {
    if (cents <= 0) {
      throw new RangeError(`cents must be positive, got ${cents}`);
    }
    const stripe = new StripeClient(process.env.STRIPE_KEY ?? "");
    const charge = await stripe.charges.create({ customer: customerId, amount: cents });
    return charge.id;
  }
}
