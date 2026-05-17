import type { DailyChallenge } from "@/content/daily-challenges/types"

export const challenge: DailyChallenge = {
  id: "python-sum-evens",
  title: "Sum of Even Numbers",
  description: "Add up only the even values from a list of integers.",
  prompt:
    "Given a list of integers, compute the sum of all even values. Use a list comprehension or a for loop — your choice.",
  language: "python",
  starterCode: `numbers = [3, 8, 12, 5, 7, 2, 11, 4]

# your code here — store the result in a variable called total
total = 0

print(total)`,
  hint: "n is even when n % 2 == 0. sum() can take any iterable, including a comprehension.",
  expectedOutput: "26",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 5,
  xpReward: 30,
}
