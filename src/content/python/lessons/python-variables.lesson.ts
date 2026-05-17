import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-variables",
  slug: "variables",
  title: "Variables",
  description: "Use variables as named containers for storing values.",
  difficulty: "BEGINNER",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "A variable is a named location in memory where a program stores a value. Instead of using a raw number or text every time you need it, you give the value a name — and use that name throughout your code. In Python, you create a variable by writing its name, then an equals sign (=), then the value. This is called assignment. The variable now holds that value until it is reassigned. Variable names should be meaningful. Using score instead of x tells the reader (and your future self) exactly what the value represents. Python variable names are case-sensitive: Score and score are two different variables.",
    },
    {
      type: "analogy",
      content:
        "Imagine a label maker. You write a name on a label, stick it on a box, and put something inside. Later, when you need the contents, you just find the box by its label. Variables are labels for boxes of data in your program's memory.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `username = 'alex'
score = 120
level = 3

print(username)
print('Level:', level)
print('Score:', score)`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–3:", text: "Three variables are created and assigned values." },
        { marker: "Line 5:", text: "Prints the contents of 'username' — outputs alex." },
        { marker: "Line 6:", text: "Prints a label and the value of 'level' — outputs Level: 3." },
        { marker: "Line 7:", text: "Outputs Score: 120." },
      ],
    },
    {
      type: "mistake",
      content:
        "Confusing = (assignment) with == (comparison). Writing score == 120 does not store 120 in score — it checks whether score already equals 120. Always use a single = to assign a value.",
    },
    {
      type: "quiz",
      question: "Complete the code so it stores the player's name 'Maya' in a variable and prints it.",
      code: `_____ = 'Maya'
print(_____)`,
      options: [
        { id: "A", label: "name = 'Maya' / print(name)" },
        { id: "B", label: "'Maya' = name / print('Maya')" },
        { id: "C", label: "var name = 'Maya' / print(name)" },
        { id: "D", label: "Maya = name / print(Maya)" },
      ],
      correctId: "A",
      explanation:
        "The variable named 'name' is assigned the string 'Maya'. The same name is then used inside print() to display its value.",
    },
  ],
}
