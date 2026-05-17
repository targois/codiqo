import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-print-first-output",
  slug: "print-first-output",
  title: "print() and First Output",
  description: "Understand how Python displays information using the print() function.",
  difficulty: "BEGINNER",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Every program needs a way to communicate results. In Python, the simplest form of communication is output — text or values shown to the user. The print() function is Python's built-in way of displaying information. When Python encounters print(), it evaluates whatever is inside the parentheses and sends it to the standard output — typically your terminal or the platform's output panel. You can print plain text (called a string), numbers, or even the result of a calculation. print() always adds a newline at the end, so each call starts on a new line.",
    },
    {
      type: "analogy",
      content:
        "Think of print() as a megaphone. Your program runs silently inside the computer, and print() is how it shouts its results out to the world. Without it, the program would finish its work without you ever seeing the result.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `print('Hello, world!')
print(42)
print(3 + 5)
print('Welcome to Codiqo!')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "Prints the string 'Hello, world!' — the classic first program." },
        { marker: "Line 2:", text: "Prints the integer 42 directly." },
        { marker: "Line 3:", text: "Evaluates the expression 3 + 5 first, then prints 8." },
        { marker: "Line 4:", text: "Prints a motivational message — useful for user-facing programs." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting the parentheses. Writing print 'Hello' works in very old Python 2 but causes a SyntaxError in Python 3. Always use print('Hello') with parentheses.",
    },
    {
      type: "quiz",
      question: "What will the following code print?",
      code: `print(10 + 5)
print('Codiqo')`,
      options: [
        { id: "A", label: "10 + 5 and Codiqo" },
        { id: "B", label: "15 and Codiqo on separate lines" },
        { id: "C", label: "15Codiqo on one line" },
        { id: "D", label: "An error" },
      ],
      correctId: "B",
      explanation:
        "Python evaluates 10 + 5 to 15 first, then prints it. The second print call outputs 'Codiqo' on a new line because print() always adds a newline.",
    },
  ],
}
