// Public contract every challenge validator implements.
//
// Validators are intentionally heuristic (string includes / regex) — they
// give the user fast, deterministic feedback without shipping a Python
// runtime. They run entirely in-browser on every "Run Check" click.

export interface ValidationCheck {
  /** Stable id used as React key and for tests. */
  id: string
  /** Short human-readable label, shown in error and success cards. */
  label: string
  /** True when this aspect of the solution is satisfied. */
  passed: boolean
  /** Optional one-line tip surfaced when the check fails. */
  hint?: string
}

export interface ValidationResult {
  /** True when every check passed. */
  success: boolean
  /** Always present — used for the "Your Output" panel preview. */
  simulatedOutput: string
  /** Per-aspect breakdown, in display order. */
  checks: ValidationCheck[]
}

export type ChallengeValidator = (code: string) => ValidationResult
