import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-try-except",
  slug: "try-except",
  title: "Error Handling with try / except",
  description: "Catch exceptions to prevent program crashes.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "When Python encounters an error during execution, it raises an exception — a signal that something went wrong. Without handling, the exception crashes the program and displays a traceback. A try/except block lets you intercept exceptions before they crash the program. Code that might fail goes inside the try block. If an exception occurs, Python jumps to the matching except block instead of crashing. You can catch specific exception types (like ValueError, TypeError, or ZeroDivisionError) or use a bare except to catch any exception. Catching specific types is better practice.",
    },
    {
      type: "analogy",
      content:
        "try/except is like a safety net under a tightrope walker. The performer (the code) attempts the crossing (the try block). If they fall (an exception occurs), the net (the except block) catches them safely instead of letting them hit the ground.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `try:
    age = int(input('Enter your age: '))
    print(f'You are {age} years old.')
except ValueError:
    print('Please enter a valid number.')

# Multiple except blocks
try:
    result = 10 / int(input('Divisor: '))
    print(result)
except ValueError:
    print('Not a number!')
except ZeroDivisionError:
    print('Cannot divide by zero!')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–3:", text: "The try block attempts to convert input to int." },
        { marker: "Lines 4–5:", text: "If conversion fails, ValueError is caught and the friendly message is shown." },
        { marker: "Lines 11–14:", text: "Multiple except blocks handle different exception types independently." },
      ],
    },
    {
      type: "mistake",
      content:
        "Catching Exception or using a bare except: without logging. This swallows all errors silently, making debugging extremely difficult. Always catch specific exceptions.",
    },
    {
      type: "quiz",
      question: "The user types 'abc' when a number is expected. Which except block handles it?",
      code: `try:
    x = int(input('Number: '))
except _____:
    print('Invalid input')`,
      options: [
        { id: "A", label: "ZeroDivisionError" },
        { id: "B", label: "TypeError" },
        { id: "C", label: "ValueError" },
        { id: "D", label: "IndexError" },
      ],
      correctId: "C",
      explanation:
        "int('abc') raises a ValueError because 'abc' cannot be converted to an integer. ValueError is the correct exception to catch for invalid type conversion from user input.",
    },
  ],
}
