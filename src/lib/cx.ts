export function cx(...names: unknown[]) {
  return names.filter(Boolean).join(" ") || undefined;
}
