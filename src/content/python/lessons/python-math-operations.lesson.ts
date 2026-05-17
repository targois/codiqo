import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-math-operations",
  slug: "math-operations",
  title: "Mathematical Operations",
  description: "Practice Python's arithmetic operators and how each one behaves.",
  difficulty: "BEGINNER",
  estimatedMinutes: 10,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Python supports all standard arithmetic operations: addition (+), subtraction (-), multiplication (*), and division (/). It also has two operators that beginners often overlook: integer division (//) and remainder (%). Regular division (/) always returns a float, even when dividing two integers that divide evenly. Integer division (//) discards the decimal part and returns only the whole number. The modulo operator (%) returns the remainder after division. It is extremely useful for checking whether a number is even or odd, or for cycling through values.",
    },
    {
      type: "analogy",
      content:
        "Integer division is like splitting a pizza. If you have 7 slices among 2 people, each gets 3 slices (7 // 2 = 3), and there is 1 leftover (7 % 2 = 1).",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `print(10 + 3)    # 13
print(10 - 3)    # 7
print(10 * 3)    # 30
print(10 / 3)    # 3.3333...
print(10 // 3)   # 3
print(10 % 3)    # 1
print(2 ** 8)    # 256  (exponentiation)`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–3:", text: "Standard arithmetic — addition, subtraction, and multiplication." },
        { marker: "Line 4:", text: "10 / 3 returns a float (3.333...)." },
        { marker: "Line 5:", text: "10 // 3 returns an int (3) — integer division discards the remainder." },
        { marker: "Line 6:", text: "10 % 3 returns 1 — the remainder after dividing." },
        { marker: "Line 7:", text: "** is exponentiation — 2 ** 8 means 2 to the power of 8." },
      ],
    },
    {
      type: "mistake",
      content:
        "Expecting / to behave like //. In Python 3, 10 / 2 returns 5.0 (a float), not 5 (an int). If you need a whole number result, use 10 // 2.",
    },
    {
      type: "quiz",
      question: "What does this code print?",
      code: `print(17 % 5)`,
      options: [
        { id: "A", label: "3" },
        { id: "B", label: "2" },
        { id: "C", label: "3.4" },
        { id: "D", label: "0" },
      ],
      correctId: "B",
      explanation:
        "17 divided by 5 equals 3 with a remainder of 2. The modulo operator (%) returns only the remainder, so the result is 2.",
    },
  ],
}
