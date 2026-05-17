import type { DailyChallenge } from "@/content/daily-challenges/types"

export const challenge: DailyChallenge = {
  id: "python-fizzbuzz",
  title: "Classic FizzBuzz",
  description: "Print numbers from 1 to 15 with a twist.",
  prompt:
    "For each number from 1 to 15, print the number — but if it is a multiple of 3 print 'Fizz' instead, if it is a multiple of 5 print 'Buzz' instead, and if it is a multiple of both print 'FizzBuzz'.",
  language: "python",
  starterCode: `for n in range(1, 16):
    # your code here
    print(n)`,
  hint: "Check the multiple-of-15 case first; otherwise the FizzBuzz line is unreachable.",
  expectedOutput: `1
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
FizzBuzz`,
  difficulty: "BEGINNER",
  estimatedMinutes: 5,
  xpReward: 25,
}
