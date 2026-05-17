import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-class-methods",
  slug: "class-methods",
  title: "Class Methods",
  description: "Give objects behavior and connect methods to instance data.",
  difficulty: "ADVANCED",
  estimatedMinutes: 10,
  xpReward: 20,
  blocks: [
    {
      type: "theory",
      content:
        "Methods are functions defined inside a class. They define what objects of that class can do. Every instance method receives self as its first parameter — a reference to the specific object being operated on. Methods can read and modify the object's attributes through self. They can also call other methods using self.method_name(). Well-designed methods perform a single, clear action. A User object might have award_xp(), level_up(), and reset_streak() — each responsible for one aspect of behavior.",
    },
    {
      type: "analogy",
      content:
        "Methods are like the buttons on a device. A User object might have buttons: award_xp, level_up, reset. Pressing a button (calling a method) triggers a specific action on that particular device (object).",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `class User:
    def __init__(self, username):
        self.username = username
        self.xp = 0
        self.level = 1

    def award_xp(self, amount):
        self.xp += amount
        print(f'+{amount} XP awarded to {self.username}')
        self._check_level()

    def _check_level(self):
        new_level = self.xp // 100 + 1
        if new_level > self.level:
            self.level = new_level
            print(f'{self.username} reached Level {self.level}!')

u = User('Maya')
u.award_xp(120)
u.award_xp(50)`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 7–10:", text: "award_xp() modifies self.xp and calls self._check_level()." },
        { marker: "Lines 12–16:", text: "_check_level() is a private helper method (underscore prefix signals internal use)." },
        { marker: "Behavior:", text: "The level is recalculated every time XP is awarded — clean, encapsulated logic." },
      ],
    },
    {
      type: "mistake",
      content:
        "Calling a method without its object. Writing award_xp(50) instead of u.award_xp(50) causes a NameError — methods must be called on an object instance.",
    },
    {
      type: "quiz",
      question: "How do you call the award_xp method on the user object with 75 XP?",
      code: `user = User('Sam')
user._____(75)`,
      options: [
        { id: "A", label: "award_xp" },
        { id: "B", label: "User.award_xp" },
        { id: "C", label: "self.award_xp" },
        { id: "D", label: "award" },
      ],
      correctId: "A",
      explanation:
        "Methods are called using dot notation: object.method(arguments). The full call is user.award_xp(75). Python automatically passes the object as self.",
    },
  ],
}
