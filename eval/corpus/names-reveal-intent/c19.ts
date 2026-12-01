export function countByStatus(tickets: { status: "open" | "closed" }[]): Record<"open" | "closed", number> {
  return tickets.reduce(
    (counts, ticket) => ({ ...counts, [ticket.status]: counts[ticket.status] + 1 }),
    { open: 0, closed: 0 },
  );
}
