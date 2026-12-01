export interface Ticket { id: string; title: string; priority: "low" | "high"; openedAt: string }

export function openTicket(title: string, urgent: boolean): Ticket {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    priority: urgent ? "high" : "low",
    openedAt: new Date().toISOString(),
  };
}
