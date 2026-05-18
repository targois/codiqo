// Some backend list endpoints return a bare array, others wrap the rows in
// an object like `{ users: [...] }`, `{ badges: [...] }`, etc. To survive
// the inconsistency, callers funnel the raw response through this helper —
// it returns the array no matter which shape the server happened to send.
export function unwrapList<T>(value: unknown, ...keys: string[]): T[] {
  if (Array.isArray(value)) return value as T[];
  if (value && typeof value === "object") {
    for (const key of keys) {
      const candidate = (value as Record<string, unknown>)[key];
      if (Array.isArray(candidate)) return candidate as T[];
    }
  }
  return [];
}
