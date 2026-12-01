type Status = "draft" | "review" | "live";

const LABELS: Record<Status, string> = { draft: "Draft", review: "In review", live: "Published" };

export function statusLabel(status: Status): string {
  return LABELS[status];
}

export function statusBadge(status: Status): string {
  return `<span class="badge">${statusLabel(status)}</span>`;
}
