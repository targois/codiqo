// Public entry point for the challenge validator system.
//
// `validateChallenge(challengeId, code)` is the only function pages should
// call — it dispatches to the per-challenge validator, falling back to a
// permissive default if a new challenge ships without one wired up.

import type { ChallengeValidator, ValidationResult } from "@/features/challenges/validators/types"
import { validateFizzBuzz } from "@/features/challenges/validators/fizzbuzz.validator"
import { validateReverseString } from "@/features/challenges/validators/reverse-string.validator"
import { validateSumEvens } from "@/features/challenges/validators/sum-evens.validator"

const REGISTRY: Record<string, ChallengeValidator> = {
  "python-fizzbuzz": validateFizzBuzz,
  "python-reverse-string": validateReverseString,
  "python-sum-evens": validateSumEvens,
}

// Used when a challenge has no validator yet. We surface a friendly notice
// rather than silently passing or failing — keeps future-author velocity
// honest about what's wired up.
const defaultValidator: ChallengeValidator = () => ({
  success: false,
  simulatedOutput: "(this challenge doesn't have an automated check yet)",
  checks: [
    {
      id: "missing-validator",
      label: "Validation not configured",
      passed: false,
      hint: "Ask your instructor to wire a validator for this challenge id.",
    },
  ],
})

export function validateChallenge(challengeId: string, code: string): ValidationResult {
  const validator = REGISTRY[challengeId] ?? defaultValidator
  return validator(code)
}

export function hasValidator(challengeId: string): boolean {
  return challengeId in REGISTRY
}

export type { ValidationResult, ValidationCheck, ChallengeValidator } from "@/features/challenges/validators/types"
