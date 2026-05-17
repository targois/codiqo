import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-sets",
  slug: "sets",
  title: "Sets",
  description: "Store unique values and test membership efficiently.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "A set is an unordered collection of unique values. Unlike lists, sets cannot contain duplicates — if you add the same value twice, only one copy is kept. Sets are defined with curly braces {} or the set() function. Because they are unordered, you cannot access items by index. Sets are extremely efficient for checking whether a value exists (using in), for removing duplicates from a list, and for performing mathematical set operations like union, intersection, and difference.",
    },
    {
      type: "analogy",
      content:
        "A set is like a guest list where each person can only appear once. If you try to add the same person twice, the list stays the same. When you need to know if someone is on the list, checking is instant.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `completed = {'lesson_1', 'lesson_2', 'lesson_3'}
completed.add('lesson_4')
completed.add('lesson_1')   # duplicate — ignored

print(len(completed))       # 4
print('lesson_2' in completed)   # True

# Deduplicate a list
scores = [85, 90, 85, 70, 90]
unique_scores = set(scores)
print(unique_scores)        # {85, 90, 70}`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "completed is a set with three lesson IDs." },
        { marker: "Lines 2–3:", text: "Adding 'lesson_1' again has no effect — the set stays at 4 items after adding 'lesson_4'." },
        { marker: "Line 6:", text: "in checks membership in O(1) time — extremely fast regardless of set size." },
        { marker: "Line 10:", text: "set() applied to a list removes all duplicate values." },
      ],
    },
    {
      type: "mistake",
      content:
        "Expecting a set to maintain insertion order. Sets are unordered — print() may display items in any order. If order matters, use a list instead.",
    },
    {
      type: "quiz",
      question: "What is the length of the set after this code runs?",
      code: `s = {1, 2, 3}
s.add(2)
s.add(4)`,
      options: [
        { id: "A", label: "3" },
        { id: "B", label: "4" },
        { id: "C", label: "5" },
        { id: "D", label: "Error" },
      ],
      correctId: "B",
      explanation:
        "The set starts with {1, 2, 3}. Adding 2 has no effect because 2 is already present. Adding 4 brings the count to 4 unique values: {1, 2, 3, 4}.",
    },
  ],
}
