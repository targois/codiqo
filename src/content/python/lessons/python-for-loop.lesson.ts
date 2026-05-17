import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-for-loop",
  slug: "for-loop",
  title: "for Loop",
  description: "Repeat actions for every item in a sequence.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "A for loop iterates over a sequence — a list, string, or range — and runs its block of code once for each item. You do not need to know in advance how many items there are. The loop variable (often named item, element, or something descriptive) takes on the value of each item in turn, from first to last. range() is commonly used with for loops when you need a specific number of repetitions. range(5) produces the values 0, 1, 2, 3, 4.",
    },
    {
      type: "analogy",
      content:
        "A for loop is like a teacher calling out names on an attendance list. For each name on the list, they call it out and mark it. They do not stop to count how many names are left — they just work through the list until it is done.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `lessons = ['Variables', 'Loops', 'Functions']

for lesson in lessons:
    print(f'Studying: {lesson}')

# Loop with range
for i in range(3):
    print(f'Round {i + 1}')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 3:", text: "lesson takes the value of each item in 'lessons' in turn." },
        { marker: "Line 4:", text: "Runs once per item, printing each lesson name." },
        { marker: "Lines 7–8:", text: "range(3) generates 0, 1, 2. i + 1 converts to 1, 2, 3 for display." },
      ],
    },
    {
      type: "mistake",
      content:
        "Modifying the list you are iterating over inside the loop. This causes unpredictable behavior. If you need to modify a list while looping, iterate over a copy: for item in lessons[:].",
    },
    {
      type: "quiz",
      question: "Which snippet correctly sums every score in the list?",
      options: [
        { id: "A", label: "scores = [80, 90, 70]; total = 0; for score in scores: total += score; print(total)" },
        { id: "B", label: "scores = [80, 90, 70]; for score in scores: print(score + total)" },
        { id: "C", label: "scores = [80, 90, 70]; total = sum scores; print(total)" },
        { id: "D", label: "scores = [80, 90, 70]; total = scores.sum(); print(total)" },
      ],
      correctId: "A",
      explanation:
        "Initialise total to 0, loop over scores adding each to total, then print total after the loop completes.",
    },
  ],
}
