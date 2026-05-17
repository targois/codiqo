import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-lists",
  slug: "lists",
  title: "Lists",
  description: "Use lists as ordered, mutable collections of values.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "A list is an ordered collection of values stored under a single variable name. Lists can hold any mix of data types and can grow or shrink while a program runs. Lists are defined with square brackets []. Items are separated by commas. The list preserves the order of its items — the first item added stays first unless explicitly moved. Lists are essential whenever a program needs to store multiple related values: a leaderboard of scores, a list of completed lessons, a set of quiz answers, or a collection of user achievements.",
    },
    {
      type: "analogy",
      content:
        "A list is like a numbered playlist. Each track has a position, and you can add new songs, remove old ones, or rearrange the order. The playlist remembers every entry and its place.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `lessons = ['Variables', 'Data Types', 'Comments', 'print()']
scores = [85, 92, 78, 100, 67]
mixed = ['Maya', 3, True, 9.5]

print(lessons)          # entire list
print(len(scores))      # 5 — number of items`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "A list of strings representing lesson names." },
        { marker: "Line 2:", text: "A list of integers representing quiz scores." },
        { marker: "Line 3:", text: "A list mixing different data types — Python allows this." },
        { marker: "Line 6:", text: "len() returns the number of items in the list." },
      ],
    },
    {
      type: "mistake",
      content:
        "Confusing lists with strings. A list ['hello'] is not the same as the string 'hello'. len(['hello']) returns 1 (one item in the list), while len('hello') returns 5 (five characters in the string).",
    },
    {
      type: "quiz",
      question: "What does len(['apple', 'banana', 'cherry']) return?",
      options: [
        { id: "A", label: "19 (total characters)" },
        { id: "B", label: "3 (number of items)" },
        { id: "C", label: "0 (empty)" },
        { id: "D", label: "Error" },
      ],
      correctId: "B",
      explanation:
        "len() counts the number of items in the list, not the characters in the strings. There are 3 items in this list, so len() returns 3.",
    },
  ],
}
