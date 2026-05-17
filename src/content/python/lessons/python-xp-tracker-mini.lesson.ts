import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-xp-tracker-mini",
  slug: "xp-tracker-mini",
  title: "Mini Project: User XP Tracker",
  description: "Combine functions, dictionaries, and conditions in a small XP system.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 16,
  xpReward: 75,
  blocks: [
    {
      type: "theory",
      content:
        "This mini project consolidates all Intermediate concepts. You will create a system that stores user XP in a dictionary, provides functions to award XP and check level, and handles potential errors safely. The project demonstrates a pattern common in real applications: data stored in a structure (dictionary), operations organized as functions, and input validated with try/except. Thinking this way — separate data from logic, name operations clearly, handle failure gracefully — is the foundation of professional Python development.",
    },
    {
      type: "analogy",
      content:
        "This project is a simplified version of Codiqo's own backend. When you complete a lesson, the platform updates your XP in a database, checks if you leveled up, and displays a result. You are now building that logic from scratch.",
    },
    {
      type: "code",
      language: "python",
      filename: "xp_tracker.py",
      code: `users = {}

def add_user(name):
    users[name] = {'xp': 0, 'level': 1}

def award_xp(name, amount):
    if name not in users:
        print('User not found.')
        return
    users[name]['xp'] += amount
    check_level(name)

def check_level(name):
    xp = users[name]['xp']
    users[name]['level'] = xp // 100 + 1
    print(f"{name}: {xp} XP — Level {users[name]['level']}")

add_user('Maya')
award_xp('Maya', 120)
award_xp('Maya', 50)`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "users is a global dictionary mapping names to profile dicts." },
        { marker: "Lines 3–4:", text: "add_user() initializes a new user with 0 XP and level 1." },
        { marker: "Lines 6–11:", text: "award_xp() validates the user exists, adds XP, then calls check_level()." },
        { marker: "Lines 13–16:", text: "check_level() recalculates and displays the current level: every 100 XP = 1 level." },
      ],
    },
    {
      type: "mistake",
      content:
        "Not checking if the user exists before accessing users[name]. Accessing a missing key raises a KeyError. Always validate existence first with if name not in users.",
    },
    {
      type: "quiz",
      question: "How would you add a function to print every user's name, XP, and level?",
      options: [
        { id: "A", label: "def show_all_users(): for name, data in users.items(): print(f\"{name}: {data['xp']} XP, Level {data['level']}\")" },
        { id: "B", label: "def show_all_users(): print(users)" },
        { id: "C", label: "def show_all_users(name): print(name)" },
        { id: "D", label: "for users: print(users)" },
      ],
      correctId: "A",
      explanation:
        "dict.items() returns key-value pairs. Each pair is unpacked into 'name' and 'data'. The data dictionary is then accessed by key to retrieve XP and level.",
    },
  ],
}
