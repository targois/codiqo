import type { LocalModule, LocalTrack } from "@/content/python/types"

const MODULES: LocalModule[] = [
  {
    id: "python-module-1",
    title: "First Steps in Python",
    level: "BEGINNER",
    order: 1,
    lessonIds: [
      "python-print-first-output",
      "python-variables",
      "python-data-types",
      "python-comments",
      "python-math-operations",
      "python-text-strings",
      "python-user-input",
    ],
  },
  {
    id: "python-module-2",
    title: "Program Logic",
    level: "BEGINNER",
    order: 2,
    lessonIds: [
      "python-if-else",
      "python-elif",
      "python-comparison-operators",
      "python-logical-operators",
      "python-booleans",
      "python-score-calculator-mini",
    ],
  },
  {
    id: "python-module-3",
    title: "Data Collections",
    level: "INTERMEDIATE",
    order: 3,
    lessonIds: [
      "python-lists",
      "python-indexes-slices",
      "python-list-methods",
      "python-for-loop",
      "python-while-loop",
      "python-dictionaries",
      "python-tuples",
      "python-sets",
    ],
  },
  {
    id: "python-module-4",
    title: "Functions and Code Structure",
    level: "INTERMEDIATE",
    order: 4,
    lessonIds: [
      "python-functions",
      "python-function-parameters",
      "python-return",
      "python-scope",
      "python-try-except",
      "python-xp-tracker-mini",
    ],
  },
  {
    id: "python-module-5",
    title: "Writing Code Like a Developer",
    level: "ADVANCED",
    order: 5,
    lessonIds: [
      "python-list-comprehension",
      "python-lambda",
      "python-functional-tools",
      "python-files",
      "python-modules",
      "python-classes",
      "python-class-methods",
      "python-inheritance",
    ],
  },
]

export const pythonTrack: LocalTrack = {
  language: "python",
  modules: MODULES,
}
