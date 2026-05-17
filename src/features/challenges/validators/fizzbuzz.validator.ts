import type { ChallengeValidator, ValidationCheck } from "@/features/challenges/validators/types"
import { appearsBefore, hasAll, hasAny, normalizeCode } from "@/features/challenges/utils/normalizeCode"

const FIZZBUZZ_OUTPUT = `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz`

const NUMBERS_ONLY = Array.from({ length: 15 }, (_, i) => String(i + 1)).join("\n")

export const validateFizzBuzz: ChallengeValidator = (code) => {
  const handlesFifteen =
    hasAny(code, [/%\s*15\b/]) ||
    (hasAll(code, [/%\s*3\b/]) && hasAll(code, [/%\s*5\b/]))

  const hasFizzBuzzString = hasAny(code, ["'FizzBuzz'"])
  const hasFizzString = hasAny(code, ["'Fizz'"]) || /'Fizz[^B]/.test(normalizeCode(code))
  const hasBuzzString = hasAny(code, ["'Buzz'"])
  const usesElif = hasAny(code, ["elif"])

  // FizzBuzz branch must be checked before Fizz/Buzz, otherwise 15 prints "Fizz".
  const orderingOk =
    !hasFizzBuzzString || !hasFizzString
      ? true
      : appearsBefore(code, "'FizzBuzz'", "'Fizz'")

  const checks: ValidationCheck[] = [
    {
      id: "handles-fifteen",
      label: "Handles multiples of 15",
      passed: handlesFifteen,
      hint: "Check `n % 15 == 0` first — or combine `n % 3 == 0` and `n % 5 == 0` with `and`.",
    },
    {
      id: "prints-fizzbuzz",
      label: "Prints 'FizzBuzz'",
      passed: hasFizzBuzzString,
      hint: "Don't forget to actually print the string 'FizzBuzz' (capital B).",
    },
    {
      id: "prints-fizz",
      label: "Prints 'Fizz' for multiples of 3",
      passed: hasFizzString,
      hint: "Add an `elif n % 3 == 0:` branch that prints 'Fizz'.",
    },
    {
      id: "prints-buzz",
      label: "Prints 'Buzz' for multiples of 5",
      passed: hasBuzzString,
      hint: "Add an `elif n % 5 == 0:` branch that prints 'Buzz'.",
    },
    {
      id: "uses-elif",
      label: "Uses elif so branches don't overlap",
      passed: usesElif,
      hint: "Use `elif` rather than separate `if`s — otherwise a number could print twice.",
    },
    {
      id: "fizzbuzz-first",
      label: "FizzBuzz case comes before Fizz / Buzz",
      passed: orderingOk,
      hint: "Check the FizzBuzz condition first; otherwise 15 matches 'Fizz' and never reaches FizzBuzz.",
    },
  ]

  const success = checks.every((c) => c.passed)

  // Pick a plausible "what your code would print" preview based on which
  // pieces are missing — gives the user a tangible sense of failure rather
  // than an abstract error list.
  let simulatedOutput: string
  if (success) {
    simulatedOutput = FIZZBUZZ_OUTPUT
  } else if (!handlesFifteen && (hasFizzString || hasBuzzString)) {
    // Common bug: FizzBuzz case missing → 15 prints "Fizz".
    simulatedOutput = FIZZBUZZ_OUTPUT.replace("FizzBuzz", "Fizz")
  } else if (!hasFizzString && !hasBuzzString) {
    simulatedOutput = NUMBERS_ONLY
  } else {
    simulatedOutput = "(your loop ran, but the output doesn't match the brief)"
  }

  return { success, simulatedOutput, checks }
}
