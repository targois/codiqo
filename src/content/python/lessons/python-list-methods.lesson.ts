import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-list-methods",
  slug: "list-methods",
  title: "List Methods",
  description: "Modify lists using append, remove, pop, insert, sort, and reverse.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 12,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "Python lists have built-in methods that let you modify them in place. The most common are: append() to add an item to the end, remove() to delete a specific value, pop() to remove an item by index and return it, and insert() to add an item at a specific position. These methods modify the original list. They do not create a new list. This is called mutation. sort() and reverse() are also useful: sort() arranges items in ascending order (alphabetical for strings, numerical for numbers), and reverse() flips the order.",
    },
    {
      type: "analogy",
      content:
        "List methods are like the controls on a music queue. append() adds a song to the end. insert() puts a song at a specific position. remove() deletes a track by name. pop() removes the last item and hands it back to you.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `achievements = ['first_login', 'lesson_1']

achievements.append('streak_3')
print(achievements)    # adds to end

achievements.insert(1, 'quiz_pass')
print(achievements)    # inserts at index 1

achievements.remove('first_login')
print(achievements)    # removes by value

last = achievements.pop()
print(last)            # removed item returned`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 3:", text: "append() adds 'streak_3' to the end of the list." },
        { marker: "Line 6:", text: "insert(1, 'quiz_pass') places the value at index 1, shifting others right." },
        { marker: "Line 9:", text: "remove() finds and deletes the first occurrence of 'first_login'." },
        { marker: "Line 12:", text: "pop() removes and returns the last item by default." },
      ],
    },
    {
      type: "mistake",
      content:
        "Calling remove() with a value that is not in the list. This raises a ValueError. Always check if the value exists first using: if 'item' in my_list: before removing.",
    },
    {
      type: "quiz",
      question: "Which method adds 'badge_gold' to the end of the achievements list?",
      code: `achievements._____('badge_gold')`,
      options: [
        { id: "A", label: "add" },
        { id: "B", label: "append" },
        { id: "C", label: "insert" },
        { id: "D", label: "push" },
      ],
      correctId: "B",
      explanation:
        "append() is the standard method to add a single item to the end of a list. The full call is achievements.append('badge_gold').",
    },
  ],
}
