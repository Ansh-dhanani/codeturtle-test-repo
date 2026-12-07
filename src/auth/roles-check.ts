export function hasRole(role: unknown, required: string): boolean {
  return typeof role === "string" && role === required;
}
