import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-list-comprehension",
  slug: "list-comprehension",
  title: "List Comprehension",
  description: "Build lists in a single line with concise comprehension syntax.",
  difficulty: "ADVANCED",
  estimatedMinutes: 12,
  xpReward: 20,
  blocks: [
    {
      type: "theory",
      content:
        "List comprehension is a compact way to create a new list by transforming or filtering an existing iterable in a single line. It replaces a for loop that builds a list step by step. The syntax is: [expression for item in iterable] or [expression for item in iterable if condition]. Python evaluates the expression for each item (optionally filtered) and collects the results into a new list. List comprehensions are valued for their readability when the transformation is simple. For complex multi-step logic, a regular for loop is often clearer.",
    },
    {
      type: "analogy",
      content:
        "List comprehension is like a factory conveyor belt with a filter. Items go in, a transformation is applied to each one that passes the filter, and the processed items come out as a new collection — all in one automated pass.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `scores = [45, 82, 91, 38, 76, 60]

# Regular loop approach
passing = []
for s in scores:
    if s >= 60:
        passing.append(s)

# List comprehension — same result
passing = [s for s in scores if s >= 60]
print(passing)    # [82, 91, 76, 60]

# Transform: multiply each score by 1.1
boosted = [round(s * 1.1) for s in scores]
print(boosted)`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 4–7:", text: "Traditional loop that filters and builds a list manually." },
        { marker: "Line 10:", text: "Equivalent list comprehension — more concise." },
        { marker: "Line 14:", text: "Transforms every score by multiplying and rounding — no if condition needed." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using list comprehension for very complex logic with multiple conditions or nested operations. When the expression grows long, a regular loop is more readable and maintainable.",
    },
    {
      type: "quiz",
      question: "What does this code print?",
      code: `words = ['hello', 'world', 'codiqo']
result = [w.upper() for w in words if len(w) > 5]
print(result)`,
      options: [
        { id: "A", label: "['HELLO', 'WORLD', 'CODIQO']" },
        { id: "B", label: "['CODIQO']" },
        { id: "C", label: "['WORLD', 'CODIQO']" },
        { id: "D", label: "['HELLO', 'CODIQO']" },
      ],
      correctId: "B",
      explanation:
        "Only 'codiqo' has more than 5 characters (6). 'hello' and 'world' each have 5 characters, which does not satisfy len(w) > 5. 'codiqo'.upper() becomes 'CODIQO'.",
    },
  ],
}
