import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-classes",
  slug: "classes",
  title: "Classes and Objects",
  description: "Define classes as blueprints and create object instances.",
  difficulty: "ADVANCED",
  estimatedMinutes: 12,
  xpReward: 20,
  blocks: [
    {
      type: "theory",
      content:
        "A class is a template that defines the data (attributes) and behavior (methods) of a type of object. An object is a specific instance created from that class. Classes are defined with the class keyword. The __init__ method (the constructor) is called automatically when a new object is created — it initializes the object's attributes using self. self is a reference to the object being created or used. Every method in a class receives self as its first parameter, giving the method access to the object's attributes.",
    },
    {
      type: "analogy",
      content:
        "A class is like a blueprint for a building. The blueprint defines rooms, measurements, and features. Each actual building constructed from that blueprint is an object — a unique instance with the same structure but its own specific values.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `class User:
    def __init__(self, username, xp=0):
        self.username = username
        self.xp = xp
        self.level = 1

    def show_profile(self):
        print(f'{self.username} — XP: {self.xp} — Level: {self.level}')

# Create instances
user1 = User('Maya', 350)
user2 = User('Alex')

user1.show_profile()
user2.show_profile()`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 2–5:", text: "__init__ runs automatically when User('Maya', 350) is called." },
        { marker: "Lines 3–5:", text: "self.username, self.xp, and self.level store instance-specific data." },
        { marker: "Lines 7–8:", text: "show_profile() is a method — a function that belongs to the User class." },
        { marker: "Lines 11–12:", text: "user1 and user2 are independent objects — changing one does not affect the other." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting self in method definitions. A method without self cannot access the object's attributes. Attempting to access username without self.username causes a NameError.",
    },
    {
      type: "quiz",
      question: "Which snippet correctly defines a class 'Course' with a title and a method to print it?",
      options: [
        { id: "A", label: "class Course: title = '' def show(): print(title)" },
        { id: "B", label: "class Course: def __init__(self, title): self.title = title def show(self): print(self.title)" },
        { id: "C", label: "def Course(title): self.title = title" },
        { id: "D", label: "Course = class: def init(title): self.title = title" },
      ],
      correctId: "B",
      explanation:
        "A proper class uses class keyword, __init__ for initialization with self, and self.attribute to store data. Methods must include self as the first parameter to access instance attributes.",
    },
  ],
}
