import { expect, it } from "vitest";
import { renderInvoice } from "./invoice.ts";

it("renders one row per line item and a total", () => {
  const html = renderInvoice([
    { name: "Widget", price: 2, qty: 3 },
    { name: "Gadget", price: 5, qty: 1 },
  ]);

  expect(html).toMatchInlineSnapshot(
    `"<tr><td>Widget</td><td>6.00</td></tr><tr><td>Gadget</td><td>5.00</td></tr><tr><th>Total</th><td>11.00</td></tr>"`,
  );
});
