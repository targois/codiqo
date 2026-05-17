import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-indexes-slices",
  slug: "indexes-slices",
  title: "Indexes and Slices",
  description: "Access list items by index and extract sub-lists with slicing.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "Every item in a list has a numeric position called an index. Python indexes start at 0, not 1. The first item is at index 0, the second at index 1, and so on. You access an item by placing its index in square brackets after the list name. Python also supports negative indexes: -1 refers to the last item, -2 to the second to last. Slicing extracts a portion of a list using the syntax list[start:end]. The slice includes items from start up to (but not including) end.",
    },
    {
      type: "analogy",
      content:
        "Indexes work like seat numbers in a cinema. If the first row is row 0, seat 0 is the leftmost seat. Slicing is like booking a range of seats — 'give me seats 2 through 5' — where Python counts from the start index up to but not including the end.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `lessons = ['print()', 'Variables', 'Data Types', 'Comments', 'Math']

print(lessons[0])      # print()
print(lessons[2])      # Data Types
print(lessons[-1])     # Math  (last item)

print(lessons[1:4])    # ['Variables', 'Data Types', 'Comments']
print(lessons[:3])     # first 3 items
print(lessons[2:])     # from index 2 to end`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 3:", text: "lessons[0] accesses the first item." },
        { marker: "Line 4:", text: "lessons[2] accesses the third item." },
        { marker: "Line 5:", text: "lessons[-1] accesses the last item without needing to know the length." },
        { marker: "Line 7:", text: "lessons[1:4] returns items at indexes 1, 2, 3 — not 4." },
      ],
    },
    {
      type: "mistake",
      content:
        "Off-by-one errors. Since indexing starts at 0, lessons[5] on a 5-item list raises an IndexError. The last valid index is always len(list) - 1.",
    },
    {
      type: "quiz",
      question: "What does this code print?",
      code: `scores = [70, 85, 90, 55, 100]
print(scores[-2])`,
      options: [
        { id: "A", label: "55" },
        { id: "B", label: "100" },
        { id: "C", label: "90" },
        { id: "D", label: "85" },
      ],
      correctId: "A",
      explanation:
        "Negative indexes count from the end. -1 is 100 (last), -2 is 55 (second to last). So scores[-2] returns 55.",
    },
  ],
}
