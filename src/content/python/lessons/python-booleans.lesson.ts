import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-booleans",
  slug: "booleans",
  title: "Boolean Values",
  description: "Use True and False as the foundation of decision-making.",
  difficulty: "BEGINNER",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Boolean is a data type with exactly two possible values: True and False. Every condition in an if statement, every comparison, and every logical expression ultimately produces one of these two values. Booleans are not just the words True and False. Many Python values are automatically treated as True or False in a Boolean context. Zero, empty strings, and empty lists are considered False. Non-zero numbers and non-empty collections are considered True. In real applications, Booleans are used to represent states: is the user logged in, has the lesson been completed, is the subscription active, is the streak maintained.",
    },
    {
      type: "analogy",
      content:
        "A Boolean is like a light switch — it is either on (True) or off (False). Your program's decisions are controlled by checking which switches are on at any given moment.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `is_completed = True
is_premium = False

print(bool(0))       # False
print(bool(1))       # True
print(bool(''))      # False  (empty string)
print(bool('hello')) # True

if is_completed:
    print('Lesson done! XP awarded.')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 4:", text: "bool() converts a value to its Boolean equivalent." },
        { marker: "Lines 4–5:", text: "0 is falsy; 1 is truthy." },
        { marker: "Lines 6–7:", text: "Empty string is falsy; any non-empty string is truthy." },
        { marker: "Line 9:", text: "if is_completed: is shorthand for if is_completed == True:." },
      ],
    },
    {
      type: "mistake",
      content:
        "Writing if is_completed == True: instead of simply if is_completed:. Both work, but the shorter form is more Pythonic. Worse is writing if is_completed == False: — use if not is_completed: instead.",
    },
    {
      type: "quiz",
      question: "Is this statement correct? In Python, the value 0 is treated as False in a Boolean context.",
      options: [
        { id: "A", label: "True — 0 is treated as False" },
        { id: "B", label: "False — 0 is treated as True" },
        { id: "C", label: "Only inside if statements" },
        { id: "D", label: "Raises an error" },
      ],
      correctId: "A",
      explanation:
        "Python treats 0, empty strings (''), empty lists ([]), and None as False (falsy values). Any non-zero number, non-empty string, or non-empty collection is treated as True.",
    },
  ],
}
