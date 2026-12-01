export function invoiceHtml(items: LineItem[], taxRate: number): string {
  let html = "<table>";
  let total = 0;
  for (const item of items) {
    const line = item.price * item.qty;
    const tax = Math.round(line * taxRate * 100) / 100;
    total += line + tax;
    html += `<tr><td>${item.name}</td><td>${line.toFixed(2)}</td><td>${tax.toFixed(2)}</td></tr>`;
  }
  html += `<tr><th>Total</th><td colspan="2">${total.toFixed(2)}</td></tr></table>`;
  return html;
}

interface LineItem { name: string; price: number; qty: number }
