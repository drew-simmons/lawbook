export interface ButtonSpec { label: string; tone: "primary" | "danger" | "plain"; size: "sm" | "md" }

const DEFAULT_BUTTON: ButtonSpec = { label: "OK", tone: "plain", size: "md" };

export function button(overrides: Partial<ButtonSpec> = {}): ButtonSpec {
  return { ...DEFAULT_BUTTON, ...overrides };
}
