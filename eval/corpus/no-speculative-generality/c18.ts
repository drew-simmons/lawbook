export type Payment = { kind: "card"; last4: string } | { kind: "bank"; iban: string };

export function describePayment(payment: Payment): string {
  switch (payment.kind) {
    case "card":
      return `card ending ${payment.last4}`;
    case "bank":
      return `bank account ${payment.iban.slice(-4)}`;
  }
}
