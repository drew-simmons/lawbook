export class InvoiceMailer {
  constructor(private readonly send: (to: string, subject: string) => Promise<void>) {}

  remindOverdue(invoice: { customerEmail: string; number: string; daysLate: number }): Promise<void> {
    return this.send(invoice.customerEmail, `Invoice ${invoice.number} is ${invoice.daysLate} days late`);
  }
}
