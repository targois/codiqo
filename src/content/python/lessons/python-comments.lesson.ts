import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-comments",
  slug: "comments",
  title: "Comments in Code",
  description: "Write comments that explain code without affecting how it runs.",
  difficulty: "BEGINNER",
  estimatedMinutes: 6,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "A comment is a line in your code that Python completely ignores when running the program. Comments exist only for humans — to explain what the code does, why a decision was made, or to leave a reminder. In Python, a comment starts with the # symbol. Everything after # on that line is treated as a comment. Comments are especially important in team projects, when revisiting old code, and when learning — they force you to articulate your understanding in plain language.",
    },
    {
      type: "analogy",
      content:
        "Think of comments as sticky notes on a recipe. The cooking instructions (the code) stay the same, but the sticky notes help the chef (the developer) remember why a step is done in a particular way.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `# This program greets the user
username = 'Alex'     # store the player name

# Display the greeting
print('Hello,', username)`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "A standalone comment describing the program's purpose." },
        { marker: "Line 2:", text: "An inline comment after the code on the same line." },
        { marker: "Line 4:", text: "A comment above the print call explaining what follows." },
        { marker: "Line 5:", text: "The actual code — the comments have no effect on output." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using comments to hide broken or unnecessary code for long periods. Commented-out code clutters files and confuses other developers. Use comments to explain, not to archive.",
    },
    {
      type: "quiz",
      question: "Which line correctly adds a comment in Python?",
      options: [
        { id: "A", label: "// This is a comment" },
        { id: "B", label: "/* This is a comment */" },
        { id: "C", label: "# This is a comment" },
        { id: "D", label: "-- This is a comment" },
      ],
      correctId: "C",
      explanation:
        "Python uses # for single-line comments. The // and /* */ styles are used in JavaScript and C-family languages. -- is used in SQL. Only # works in Python.",
    },
  ],
}
