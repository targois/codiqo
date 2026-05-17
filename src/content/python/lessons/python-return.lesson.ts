import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-return",
  slug: "return",
  title: "return",
  description: "Send a value back from a function to the caller.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "A function that only contains print() statements shows output but does not produce a value you can use elsewhere. To make a function's result available to the rest of the program, you use return. return exits the function immediately and sends a value back to wherever the function was called. The caller can assign this value to a variable, use it in an expression, or pass it to another function. The key distinction: print() displays something on screen (for the human). return sends a value back to the program (for the code).",
    },
    {
      type: "analogy",
      content:
        "Imagine asking a friend to calculate the tip on a restaurant bill. If they just say the number out loud, only people nearby hear it (like print). If they write the number on a piece of paper and hand it back, you can use it — add it to the total, save it, or pass it on (like return).",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `def calculate_xp(correct, total):
    percentage = (correct / total) * 100
    return percentage

result = calculate_xp(8, 10)
print(f'You scored {result}%')

# Use returned value in another calculation
bonus = calculate_xp(8, 10) * 2
print(f'Bonus XP: {bonus}')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–3:", text: "The function calculates percentage and returns it — it does not print." },
        { marker: "Line 5:", text: "The returned value (80.0) is stored in 'result'." },
        { marker: "Line 9:", text: "The returned value is used directly in a multiplication expression." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting to assign or use the return value. Calling calculate_xp(8, 10) without capturing the result means the value is calculated and immediately discarded.",
    },
    {
      type: "quiz",
      question: "What does this code print?",
      code: `def double(n):
    return n * 2

x = double(7)
print(x + 1)`,
      options: [
        { id: "A", label: "14" },
        { id: "B", label: "15" },
        { id: "C", label: "7" },
        { id: "D", label: "Error" },
      ],
      correctId: "B",
      explanation:
        "double(7) returns 14. That value is stored in x. x + 1 is 14 + 1 = 15. The function returns a value, so it can be used in arithmetic.",
    },
  ],
}
