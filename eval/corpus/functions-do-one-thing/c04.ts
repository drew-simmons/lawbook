export function createInvoice(
  customerId: string,
  items: LineItem[],
  currency: string,
  taxRate: number,
  dueDays: number,
  notes: string,
): Invoice {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { customerId, items, currency, total: subtotal * (1 + taxRate), dueDays, notes };
}

interface LineItem { price: number; qty: number }
interface Invoice { customerId: string; items: LineItem[]; currency: string; total: number; dueDays: number; notes: string }
