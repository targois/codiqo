import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-function-parameters",
  slug: "function-parameters",
  title: "Function Parameters",
  description: "Pass data into functions using parameters and default values.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "Parameters are variables listed inside the parentheses of a function definition. They act as placeholders for the values that will be passed in when the function is called. When you call a function and provide values, those values are called arguments. The argument is assigned to the parameter inside the function. A function can have multiple parameters. You can also give parameters default values, making them optional — if the caller does not provide that argument, the default is used.",
    },
    {
      type: "analogy",
      content:
        "A function with parameters is like a coffee order form. The form has fields: size, milk type, extra shots. Each time someone fills in the form, the barista uses those specific values to make that customer's drink. The form (function) is the same — only the filled-in values (arguments) change.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `def award_xp(username, xp_earned):
    print(f'{username} earned {xp_earned} XP!')

award_xp('Maya', 50)
award_xp('Alex', 100)

# Default parameter
def level_up(username, new_level=1):
    print(f'{username} reached level {new_level}')

level_up('Sam')        # uses default: level 1
level_up('Sam', 5)     # overrides default: level 5`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "award_xp has two parameters: username and xp_earned." },
        { marker: "Lines 4–5:", text: "Each call passes different arguments, producing a different message." },
        { marker: "Line 8:", text: "new_level=1 sets a default — if not provided, 1 is used." },
      ],
    },
    {
      type: "mistake",
      content:
        "Passing arguments in the wrong order. award_xp(50, 'Maya') would assign 50 to username and 'Maya' to xp_earned. Python matches arguments to parameters by position.",
    },
    {
      type: "quiz",
      question: "What does this function call print?",
      code: `def greet(name, points=10):
    print(f'{name}: {points} pts')

greet('Leo')`,
      options: [
        { id: "A", label: "Leo: pts" },
        { id: "B", label: "Leo: 10 pts" },
        { id: "C", label: "Error — points not provided" },
        { id: "D", label: "Leo: 0 pts" },
      ],
      correctId: "B",
      explanation:
        "Since no argument is provided for 'points', Python uses the default value of 10. The output is 'Leo: 10 pts'.",
    },
  ],
}
