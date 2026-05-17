import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-dictionaries",
  slug: "dictionaries",
  title: "Dictionaries",
  description: "Store named data as key-value pairs.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 12,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "A dictionary stores data as key-value pairs. Instead of accessing items by index number, you access them by a meaningful key name. This makes dictionaries ideal for representing real-world objects. Dictionaries are defined with curly braces {}. Each pair is written as key: value, separated by commas. Keys must be unique within a dictionary. You access a value using its key in square brackets: dict['key']. You can add, update, or delete entries. The get() method is safer because it returns None instead of raising a KeyError if the key is missing.",
    },
    {
      type: "analogy",
      content:
        "A dictionary is like a user profile page. Instead of data[0] and data[1], you access profile['name'] and profile['xp']. The keys are labels that make the data self-describing.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `user = {
    'username': 'Maya',
    'xp': 350,
    'level': 4,
    'is_premium': True
}

print(user['username'])        # Maya
print(user.get('streak', 0))   # 0 (key missing, default returned)

user['xp'] += 50               # update value
user['badge'] = 'gold'         # add new key
del user['is_premium']         # remove key`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–6:", text: "A dictionary representing a user object with four properties." },
        { marker: "Line 8:", text: "user['username'] retrieves the value associated with the key 'username'." },
        { marker: "Line 9:", text: "get('streak', 0) safely returns 0 if 'streak' does not exist." },
        { marker: "Lines 11–13:", text: "Values can be updated, new keys added, and existing keys deleted." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using a key that does not exist with bracket notation. user['streak'] raises a KeyError if 'streak' is not in the dictionary. Use user.get('streak', 0) to provide a safe default.",
    },
    {
      type: "quiz",
      question: "How do you retrieve the player's level from this dictionary?",
      code: `player = {'name': 'Alex', 'level': 7, 'xp': 500}
print(player[_____])`,
      options: [
        { id: "A", label: "level" },
        { id: "B", label: "'level'" },
        { id: "C", label: "1" },
        { id: "D", label: "player.level" },
      ],
      correctId: "B",
      explanation:
        "Dictionary keys are strings (when defined as strings). To access the value 7, use player['level'] — the key name in quotes inside square brackets.",
    },
  ],
}
