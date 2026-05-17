import type { ChallengeValidator, ValidationCheck } from "@/features/challenges/validators/types"
import { hasAll, hasAny } from "@/features/challenges/utils/normalizeCode"

// Starter list: [3, 8, 12, 5, 7, 2, 11, 4]
const EVENS = [8, 12, 2, 4]
const ALL = [3, 8, 12, 5, 7, 2, 11, 4]
const SUM_OF_EVENS = String(EVENS.reduce((a, b) => a + b, 0))
const SUM_OF_ALL = String(ALL.reduce((a, b) => a + b, 0))

export const validateSumEvens: ChallengeValidator = (code) => {
  const filtersEvens = hasAny(code, [/%\s*2\s*==\s*0/, /%\s*2\s*!=\s*1/])

  // Any of: sum(...), explicit accumulator, += in a loop body.
  const sumsThem =
    hasAny(code, [/\bsum\s*\(/]) ||
    hasAll(code, [/total\s*\+=/]) ||
    hasAll(code, [/total\s*=\s*total\s*\+/])

  const writesToTotal = hasAny(code, [/total\s*=/, /total\s*\+=/])

  const printsTotal = hasAny(code, [/print\s*\(\s*total\s*\)/])

  const checks: ValidationCheck[] = [
    {
      id: "filters-evens",
      label: "Filters even values with `% 2 == 0`",
      passed: filtersEvens,
      hint: "A number `n` is even when `n % 2 == 0`. Use that as your filter.",
    },
    {
      id: "sums-values",
      label: "Sums the matching values",
      passed: sumsThem,
      hint: "Either call `sum(...)` on a comprehension, or accumulate with `total += n` inside a loop.",
    },
    {
      id: "stores-in-total",
      label: "Stores the result in `total`",
      passed: writesToTotal,
      hint: "The brief asks for the result in a variable called `total`.",
    },
    {
      id: "prints-total",
      label: "Prints `total`",
      passed: printsTotal,
      hint: "Keep the `print(total)` line so we can see your answer.",
    },
  ]

  const success = checks.every((c) => c.passed)

  let simulatedOutput: string
  if (success) {
    simulatedOutput = SUM_OF_EVENS
  } else if (writesToTotal && !sumsThem) {
    simulatedOutput = "0"
  } else if (sumsThem && !filtersEvens) {
    // Sums every value, not just evens.
    simulatedOutput = SUM_OF_ALL
  } else {
    simulatedOutput = "(your code didn't produce a number — see the checks below)"
  }

  return { success, simulatedOutput, checks }
}
