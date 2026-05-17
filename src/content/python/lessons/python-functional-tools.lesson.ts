import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-functional-tools",
  slug: "functional-tools",
  title: "map, filter, sorted",
  description: "Transform, filter, and order collections using built-in tools.",
  difficulty: "ADVANCED",
  estimatedMinutes: 12,
  xpReward: 20,
  blocks: [
    {
      type: "theory",
      content:
        "map(function, iterable) applies a function to every item in an iterable and returns an iterator of results. It is the functional equivalent of a list comprehension without a filter. filter(function, iterable) keeps only the items for which the function returns True. It is the functional equivalent of a list comprehension with an if condition. sorted(iterable, key=..., reverse=...) returns a new sorted list without modifying the original. The key parameter accepts a function (often a lambda) that extracts the comparison value from each item.",
    },
    {
      type: "analogy",
      content:
        "map is an assembly line that transforms each product. filter is a quality check that keeps only products meeting a standard. sorted is a distribution center that arranges products before shipping.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `scores = [45, 82, 91, 38, 76]

# map — apply a function to every item
boosted = list(map(lambda s: round(s * 1.1), scores))
print(boosted)

# filter — keep items matching a condition
passing = list(filter(lambda s: s >= 60, scores))
print(passing)    # [82, 91, 76]

# sorted — order without modifying original
top = sorted(scores, reverse=True)
print(top)        # descending`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 4:", text: "map() with a lambda applies a 10% increase and rounds each score." },
        { marker: "Line 8:", text: "filter() keeps only scores >= 60." },
        { marker: "Line 12:", text: "sorted(reverse=True) orders from highest to lowest." },
        { marker: "Note:", text: "map() and filter() return iterators — wrap with list() to see the results." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting to wrap map() and filter() in list(). Without it, you get a map or filter object, not a list. These objects are lazy — they only compute values when iterated.",
    },
    {
      type: "quiz",
      question: "Which tool returns a NEW ordered list without modifying the original?",
      options: [
        { id: "A", label: "map()" },
        { id: "B", label: "filter()" },
        { id: "C", label: "sorted()" },
        { id: "D", label: "list()" },
      ],
      correctId: "C",
      explanation:
        "sorted() returns a new sorted list. map() transforms each item, filter() keeps matching items. Only sorted() arranges items into a new ordered list while leaving the original unchanged.",
    },
  ],
}
