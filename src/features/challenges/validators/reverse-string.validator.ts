import type { ChallengeValidator, ValidationCheck } from "@/features/challenges/validators/types"
import { hasAll, hasAny, normalizeCode } from "@/features/challenges/utils/normalizeCode"

export const validateReverseString: ChallengeValidator = (code) => {
  const defines = hasAny(code, [/def\s+reverse\s*\(/])

  // Any of the common idioms count: slicing with negative step, the
  // reversed() builtin, or a manual loop that builds a string.
  const usesSliceReverse = hasAny(code, [/\[\s*:\s*:\s*-1\s*\]/])
  const usesReversedBuiltin = hasAny(code, [/reversed\s*\(/])
  const usesManualLoop =
    hasAny(code, [/for\s+\w+\s+in\s+/]) && hasAny(code, [/\+\s*=\s*/])
  const reverses = usesSliceReverse || usesReversedBuiltin || usesManualLoop

  // The function must return *something* — a print-only solution doesn't satisfy
  // the brief.
  const returnsValue = hasAll(code, [/return\b/])

  // The starter ships `print(reverse('codiqo'))`. We just want the user to keep
  // calling the function (or otherwise demonstrate it).
  const callsReverse = hasAny(code, [/reverse\s*\(\s*'codiqo'\s*\)/, /reverse\s*\(\s*'/])

  const checks: ValidationCheck[] = [
    {
      id: "defines-reverse",
      label: "Defines a `reverse(text)` function",
      passed: defines,
      hint: "Keep the function name — the brief and starter both rely on `reverse(text)`.",
    },
    {
      id: "reverses-text",
      label: "Reverses the input string",
      passed: reverses,
      hint: "Try `text[::-1]` — slicing with a step of -1 walks the string backwards.",
    },
    {
      id: "returns-value",
      label: "Returns the reversed value",
      passed: returnsValue,
      hint: "Use `return` (not `print`) — the caller needs the value, not a side-effect.",
    },
    {
      id: "calls-reverse",
      label: "Demonstrates the function",
      passed: callsReverse,
      hint: "Keep the `print(reverse('codiqo'))` line so we can see the result.",
    },
  ]

  const success = checks.every((c) => c.passed)

  let simulatedOutput: string
  if (success) {
    simulatedOutput = "oqidoc"
  } else if (defines && !reverses && callsReverse) {
    // Function returns the input unchanged.
    simulatedOutput = "codiqo"
  } else if (defines && reverses && !returnsValue) {
    simulatedOutput = "None"
  } else if (!defines) {
    simulatedOutput = "NameError: name 'reverse' is not defined"
  } else {
    // Treat anything else as a no-op preview.
    const matchesPrint = normalizeCode(code).match(/print\s*\(\s*reverse\s*\(\s*'([^']+)'/)
    const arg = matchesPrint?.[1] ?? "codiqo"
    simulatedOutput = arg
  }

  return { success, simulatedOutput, checks }
}
