import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-inheritance",
  slug: "inheritance",
  title: "Inheritance",
  description: "Build new classes that extend and specialize existing ones.",
  difficulty: "ADVANCED",
  estimatedMinutes: 12,
  xpReward: 25,
  blocks: [
    {
      type: "theory",
      content:
        "Inheritance lets a new class (child class) acquire the attributes and methods of an existing class (parent class). The child class can use inherited methods as-is, override them with new behavior, or add entirely new methods. To inherit from a class, write the parent class name in parentheses after the child class name: class Child(Parent). The child's __init__ should call super().__init__() to initialize the parent's setup. Inheritance models 'is-a' relationships. A PremiumUser is a User. An AdminUser is a User. Each extends the User blueprint with additional features specific to that type.",
    },
    {
      type: "analogy",
      content:
        "Inheritance is like a job title hierarchy. A SeniorDeveloper inherits all the skills of a Developer but adds additional responsibilities and capabilities on top. They do not start from scratch — they extend what already exists.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `class User:
    def __init__(self, username, xp=0):
        self.username = username
        self.xp = xp

    def show(self):
        print(f'{self.username}: {self.xp} XP')

class PremiumUser(User):
    def __init__(self, username, xp=0):
        super().__init__(username, xp)
        self.is_premium = True

    def show(self):
        super().show()
        print('  ✦ Premium member')

u = PremiumUser('Maya', 500)
u.show()`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 9:", text: "PremiumUser(User) inherits everything from User." },
        { marker: "Line 11:", text: "super().__init__() calls User's __init__ to set username and xp." },
        { marker: "Line 12:", text: "PremiumUser adds self.is_premium." },
        { marker: "Lines 14–16:", text: "show() is overridden — calls the parent's version, then adds the premium label." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting to call super().__init__(). Without it, the parent class attributes (username, xp) are never initialized, causing AttributeError when you try to access them.",
    },
    {
      type: "quiz",
      question: "Which snippet creates an AdminUser class that inherits from User and adds an admin_level of 10?",
      options: [
        { id: "A", label: "class AdminUser(User): def __init__(self, username): super().__init__(username); self.admin_level = 10" },
        { id: "B", label: "class AdminUser: extends User: admin_level = 10" },
        { id: "C", label: "class AdminUser inherits User: admin_level = 10" },
        { id: "D", label: "AdminUser = User + {'admin_level': 10}" },
      ],
      correctId: "A",
      explanation:
        "The class definition declares the parent in parentheses, __init__ calls super().__init__() to initialise the parent, then the child adds its own attribute.",
    },
  ],
}
