type Status = "draft" | "review" | "live";

export function statusLabel(status: Status): string {
  switch (status) {
    case "draft":
      return "Draft";
    case "review":
      return "In review";
    case "live":
      return "Published";
  }
}

export function statusBadge(status: Status): string {
  switch (status) {
    case "draft":
      return `<span class="badge">Draft</span>`;
    case "review":
      return `<span class="badge">In review</span>`;
    case "live":
      return `<span class="badge">Published</span>`;
  }
}
