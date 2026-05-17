import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-text-strings",
  slug: "text-strings",
  title: "Working with Text",
  description: "Combine strings and format dynamic text using f-strings.",
  difficulty: "BEGINNER",
  estimatedMinutes: 10,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "A string in Python is a sequence of characters wrapped in single or double quotes. Strings are used everywhere in applications — for names, messages, labels, and user-facing content. Concatenation joins two strings together using the + operator. However, mixing a string and a non-string with + causes an error. The safer and more readable approach for dynamic text is the f-string. An f-string (formatted string literal) starts with the letter f before the opening quote. Inside the string, you can embed any Python expression inside curly braces {} and Python will evaluate and insert it automatically.",
    },
    {
      type: "analogy",
      content:
        "An f-string is like a form letter with blank fields. You write the template — 'Dear ____, you earned ____ XP' — and Python fills in the values from your variables automatically.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `first = 'Code'
second = 'iqo'
combined = first + second
print(combined)              # Codiqo

username = 'Maya'
xp = 250
message = f'Hello, {username}! You have {xp} XP.'
print(message)`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–4:", text: "String concatenation joins two strings with +." },
        { marker: "Lines 6–9:", text: "An f-string embeds the values of 'username' and 'xp' directly into the string." },
        { marker: "Output:", text: "Hello, Maya! You have 250 XP." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using + to join a string and a number. Writing 'Score: ' + 100 causes a TypeError. Use an f-string instead: f'Score: {100}' or convert explicitly: 'Score: ' + str(100).",
    },
    {
      type: "quiz",
      question: "Complete the f-string to display: 'Level 5 unlocked!'",
      code: `level = 5
print(f'Level _____ unlocked!')`,
      options: [
        { id: "A", label: "level" },
        { id: "B", label: "{level}" },
        { id: "C", label: "${level}" },
        { id: "D", label: "f{level}" },
      ],
      correctId: "B",
      explanation:
        "Inside an f-string, variable names are placed inside curly braces {}. Python replaces {level} with the value 5 at runtime.",
    },
  ],
}
