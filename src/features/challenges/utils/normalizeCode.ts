// Whitespace- and quote-tolerant normalisation for validator heuristics.
// Keeps the original code intact (the editor still displays user input
// verbatim); validators run their `includes`/regex checks against the
// normalised form so trivial style differences don't fail the user.

export function normalizeCode(code: string): string {
  return code
    // Collapse all whitespace runs (tabs, multiple spaces, newlines around
    // operators) so `n % 15` and `n%15` are equivalent.
    .replace(/\s+/g, " ")
    // Treat single and double quotes the same.
    .replace(/['"]/g, "'")
    .trim()
}

export function hasAny(code: string, needles: (string | RegExp)[]): boolean {
  const normalised = normalizeCode(code)
  return needles.some((n) =>
    typeof n === "string" ? normalised.includes(n) : n.test(normalised),
  )
}

export function hasAll(code: string, needles: (string | RegExp)[]): boolean {
  const normalised = normalizeCode(code)
  return needles.every((n) =>
    typeof n === "string" ? normalised.includes(n) : n.test(normalised),
  )
}

// True when `first` appears before `second` in the normalised code.
// Used for "FizzBuzz must come before Fizz" style ordering checks.
export function appearsBefore(code: string, first: string | RegExp, second: string | RegExp): boolean {
  const normalised = normalizeCode(code)
  const firstIdx =
    typeof first === "string"
      ? normalised.indexOf(first)
      : (normalised.match(first)?.index ?? -1)
  const secondIdx =
    typeof second === "string"
      ? normalised.indexOf(second)
      : (normalised.match(second)?.index ?? -1)
  if (firstIdx === -1 || secondIdx === -1) return false
  return firstIdx < secondIdx
}
