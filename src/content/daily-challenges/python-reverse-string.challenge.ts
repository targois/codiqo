import type { DailyChallenge } from "@/content/daily-challenges/types"

export const challenge: DailyChallenge = {
  id: "python-reverse-string",
  title: "Reverse a String",
  description: "Build a one-line function that flips a string end-to-end.",
  prompt:
    "Define a function `reverse(text)` that returns the input string reversed. `reverse('codiqo')` should return `'oqidoc'`. Try to keep it to a single expression.",
  language: "python",
  starterCode: `def reverse(text):
    # your code here
    return text

print(reverse('codiqo'))`,
  hint: "Slicing supports a step argument: text[start:stop:step]. A negative step walks backwards.",
  expectedOutput: "oqidoc",
  difficulty: "BEGINNER",
  estimatedMinutes: 4,
  xpReward: 20,
}
