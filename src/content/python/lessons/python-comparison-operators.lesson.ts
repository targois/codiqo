import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-comparison-operators",
  slug: "comparison-operators",
  title: "Comparison Operators",
  description: "Compare values with Python's six comparison operators.",
  difficulty: "BEGINNER",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Comparison operators compare two values and always return True or False. Python has six: == (equal), != (not equal), > (greater than), < (less than), >= (greater than or equal), and <= (less than or equal). The result of a comparison is a Boolean value. This result is what if statements evaluate. The most important distinction for beginners is between = (assignment) and == (comparison). Writing if score = 100 is a common mistake that causes a SyntaxError in Python.",
    },
    {
      type: "analogy",
      content:
        "Comparison operators are like a judge's verdict. You present two values, the operator applies the rule, and Python hands down a verdict of True or False. The verdict then guides the program's next move.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `score = 80
high_score = 100

print(score == high_score)   # False
print(score != high_score)   # True
print(score > 50)            # True
print(score <= high_score)   # True
print(score >= 80)           # True`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 4:", text: "score == high_score checks if 80 equals 100 — False." },
        { marker: "Line 5:", text: "score != high_score checks if they are different — True." },
        { marker: "Lines 6–8:", text: "Each comparison returns True or False based on the relationship between the two values." },
      ],
    },
    {
      type: "mistake",
      content:
        "Writing if score = 100 instead of if score == 100. A single = is assignment, not comparison. Python will raise a SyntaxError and remind you to use ==.",
    },
    {
      type: "quiz",
      question: "Which operator checks whether 'lives' is not equal to zero?",
      code: `if lives _____ 0:
    print('Game over')`,
      options: [
        { id: "A", label: "==" },
        { id: "B", label: "!=" },
        { id: "C", label: "<>" },
        { id: "D", label: "=" },
      ],
      correctId: "B",
      explanation:
        "The != operator means 'not equal to'. The condition lives != 0 is True whenever lives is any value other than 0, triggering the game over message.",
    },
  ],
}
