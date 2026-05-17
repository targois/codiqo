import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-lambda",
  slug: "lambda",
  title: "Lambda Functions",
  description: "Write small, anonymous one-line functions with lambda.",
  difficulty: "ADVANCED",
  estimatedMinutes: 10,
  xpReward: 20,
  blocks: [
    {
      type: "theory",
      content:
        "A lambda function is a small, anonymous function defined in a single line using the lambda keyword. It can take any number of arguments but can only contain a single expression. Lambdas are not meant to replace full functions. They are used when you need a short, throwaway function — most often as an argument to another function like sorted(), map(), or filter(). The syntax is: lambda parameters: expression. The expression is evaluated and returned automatically.",
    },
    {
      type: "analogy",
      content:
        "A lambda is like a sticky note instruction rather than a printed manual. If someone asks you to sort a stack of cards by their number, you do not write a whole procedure — you just say 'by number'. That quick instruction is the lambda.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `# Regular function
def double(x):
    return x * 2

# Equivalent lambda
double = lambda x: x * 2
print(double(5))    # 10

# Lambda in sorted()
users = [('Maya', 350), ('Alex', 500), ('Sam', 200)]
sorted_users = sorted(users, key=lambda u: u[1])
print(sorted_users)    # sorted by XP ascending`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 2–3 vs 6:", text: "Identical functions — one defined with def, one with lambda." },
        { marker: "Line 11:", text: "sorted() uses the lambda to extract the XP value (u[1]) as the sort key." },
        { marker: "Output:", text: "Each user tuple is compared by its second element (XP) instead of the first (name)." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using lambda for complex, multi-step logic. Lambda accepts only one expression — no if/else blocks, no multiple lines. For anything beyond a simple transformation, define a proper function with def.",
    },
    {
      type: "quiz",
      question: "What does this code print?",
      code: `f = lambda x, y: x ** y
print(f(2, 10))`,
      options: [
        { id: "A", label: "20" },
        { id: "B", label: "12" },
        { id: "C", label: "1024" },
        { id: "D", label: "Error" },
      ],
      correctId: "C",
      explanation:
        "The lambda takes two arguments and raises x to the power of y. 2 ** 10 equals 1024.",
    },
  ],
}
