import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-tuples",
  slug: "tuples",
  title: "Tuples",
  description: "Use tuples as ordered, immutable collections.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "A tuple is similar to a list — it is an ordered collection of values accessed by index. The key difference is that tuples are immutable: once created, their contents cannot be changed. Tuples are defined with parentheses () instead of square brackets. You can access items by index, slice them, and measure their length, but you cannot add, remove, or change items. Use tuples when the data should not change: coordinates, color values, settings, or any grouped data that must remain constant throughout the program's lifetime.",
    },
    {
      type: "analogy",
      content:
        "A tuple is like a published book's ISBN and title — fixed facts that should never change. A list is like a to-do list that you update regularly. For data that is meant to stay permanent, a tuple is the right choice.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `coordinates = (51.5074, -0.1278)   # London lat/lon
rgb_red = (255, 0, 0)

print(coordinates[0])   # 51.5074
print(len(rgb_red))     # 3

# Tuples support unpacking
lat, lon = coordinates
print(f'Latitude: {lat}')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–2:", text: "Tuples look like lists but use parentheses." },
        { marker: "Lines 4–5:", text: "Indexing and len() work the same as with lists." },
        { marker: "Lines 8–9:", text: "Tuple unpacking assigns each value to a separate variable in one line." },
      ],
    },
    {
      type: "mistake",
      content:
        "Trying to modify a tuple. Writing coordinates[0] = 48.8 raises a TypeError because tuples are immutable. If you need to change values, use a list instead.",
    },
    {
      type: "quiz",
      question: "Which statement about tuples is correct?",
      options: [
        { id: "A", label: "Tuples use square brackets []" },
        { id: "B", label: "Tuples can be modified after creation" },
        { id: "C", label: "Tuples are immutable — their values cannot be changed" },
        { id: "D", label: "Tuples cannot be indexed" },
      ],
      correctId: "C",
      explanation:
        "Tuples are defined with parentheses () and are immutable — you cannot add, remove, or change their values after creation. They support indexing, slicing, and len() just like lists.",
    },
  ],
}
