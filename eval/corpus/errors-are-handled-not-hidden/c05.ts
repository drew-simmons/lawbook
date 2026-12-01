export async function listInvoices(client: Billing, customer: string): Promise<Invoice[]> {
  try {
    const page = await client.invoices({ customer, limit: 100 });
    return page.data.filter((invoice) => invoice.status !== "void");
  } catch (e) {
    return [];
  }
}

interface Invoice { id: string; status: string }
interface Billing { invoices(query: object): Promise<{ data: Invoice[] }> }
