import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-functions",
  slug: "functions",
  title: "What is a Function?",
  description: "Define reusable named blocks of code with def.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "A function is a named block of code that performs a specific task. Instead of writing the same logic repeatedly, you define it once as a function and call it whenever you need it. Functions are defined using the def keyword, followed by the function name, parentheses, and a colon. The code inside the function is indented. The benefits of functions are: they reduce repetition (DRY — Don't Repeat Yourself), they make code easier to read by giving operations meaningful names, and they make programs easier to test and maintain.",
    },
    {
      type: "analogy",
      content:
        "A function is like a recipe. You write the recipe once — 'bake a cake: mix ingredients, pour into tin, bake 35 minutes'. Then whenever you want a cake, you follow the recipe rather than reinventing it. The function is the recipe; calling it is following the steps.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `def greet_user():
    print('Welcome to Codiqo!')
    print('Start your learning streak today.')

# Call the function
greet_user()
greet_user()   # call it again — no rewriting needed`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "def greet_user(): defines the function. Nothing runs yet." },
        { marker: "Lines 2–3:", text: "The indented lines are the function body — they only run when called." },
        { marker: "Line 6:", text: "greet_user() calls the function and executes its body." },
        { marker: "Line 7:", text: "Calling it again runs the same code without duplicating it." },
      ],
    },
    {
      type: "mistake",
      content:
        "Defining a function but not calling it. A function definition only stores the code — it does not execute it. You must call the function by writing its name followed by parentheses.",
    },
    {
      type: "quiz",
      question: "Which keyword defines a function in Python?",
      code: `_____ show_score():
    print('Your score is 90')`,
      options: [
        { id: "A", label: "func" },
        { id: "B", label: "function" },
        { id: "C", label: "def" },
        { id: "D", label: "fn" },
      ],
      correctId: "C",
      explanation:
        "The def keyword is used to define (create) a function in Python. Without def, Python does not know you are creating a function and raises a SyntaxError.",
    },
  ],
}
