export class Order {
  constructor(
    readonly orderId: string,
    readonly orderItems: string[],
    private orderStatus: string,
  ) {}

  orderShip(): void {
    this.orderStatus = "shipped";
  }

  orderIsShipped(): boolean {
    return this.orderStatus === "shipped";
  }
}
