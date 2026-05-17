import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-data-types",
  slug: "data-types",
  title: "Data Types",
  description: "Tell strings, integers, floats, and Booleans apart.",
  difficulty: "BEGINNER",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Every value in Python has a type. The type determines what you can do with the value and how Python stores it in memory. The four most important basic types are: str (text, written in quotes), int (whole numbers), float (decimal numbers), and bool (True or False). Even though 10 and '10' look similar, Python treats them very differently. The integer 10 can be used in arithmetic; the string '10' cannot — it is just text that happens to contain digits.",
    },
    {
      type: "analogy",
      content:
        "Think of data types like containers in a kitchen. A bowl is for solids, a jug is for liquids. You cannot pour water into a bowl designed for flour without making a mess. Python's types work the same way — each kind of data has its own rules.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `name = 'Codiqo'        # str
lessons_done = 5       # int
completion = 0.75      # float
is_premium = True      # bool

print(type(name))
print(type(lessons_done))
print(type(completion))
print(type(is_premium))`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 1–4:", text: "Each variable is assigned a value of a different type." },
        { marker: "Line 6:", text: "type() is a built-in function that tells you what type a value belongs to." },
        { marker: "Output:", text: "<class 'str'>, <class 'int'>, <class 'float'>, <class 'bool'>." },
      ],
    },
    {
      type: "mistake",
      content:
        "Mixing types in operations. Writing '5' + 3 causes a TypeError because Python cannot add a string and an integer. Use int('5') + 3 to convert first.",
    },
    {
      type: "quiz",
      question: "Which of the following is a float value?",
      options: [
        { id: "A", label: "True" },
        { id: "B", label: "'3.14'" },
        { id: "C", label: "3.14" },
        { id: "D", label: "314" },
      ],
      correctId: "C",
      explanation:
        "3.14 is a float because it contains a decimal point. '3.14' is a string (it is in quotes), 314 is an int, and True is a bool.",
    },
  ],
}
