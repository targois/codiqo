import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-modules",
  slug: "modules",
  title: "Modules and Imports",
  description: "Organise code across files and use Python's standard library.",
  difficulty: "ADVANCED",
  estimatedMinutes: 10,
  xpReward: 20,
  blocks: [
    {
      type: "theory",
      content:
        "As programs grow, keeping all code in one file becomes unmanageable. Python lets you split code into modules — separate .py files — and import them where needed. import module_name loads a module. You then access its contents using module_name.function_name. from module_name import function_name imports only a specific item, letting you call it without the module prefix. Python's standard library provides ready-made modules for common tasks: math for mathematics, random for random values, datetime for dates and times, os for file system operations, and json for data serialization.",
    },
    {
      type: "analogy",
      content:
        "Modules are like specialized toolboxes. Instead of carrying every tool in your pockets, you store them in labeled toolboxes and grab the right box when needed. import is how you open a toolbox and use its contents.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `import math
import random
from datetime import datetime

print(math.sqrt(144))      # 12.0
print(math.pi)             # 3.14159...

xp_bonus = random.randint(10, 50)
print(f'Bonus XP: {xp_bonus}')

now = datetime.now()
print(f'Session started: {now.strftime("%H:%M")}')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "import math gives access to all functions in the math module." },
        { marker: "Line 3:", text: "from datetime import datetime imports only the datetime class." },
        { marker: "Line 8:", text: "random.randint(10, 50) returns a random integer between 10 and 50 inclusive." },
        { marker: "Line 12:", text: "strftime() formats the datetime as a readable string." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using from module import * — this imports everything from a module into your namespace without labels. It can cause name conflicts and makes it unclear where functions come from. Always import specifically.",
    },
    {
      type: "quiz",
      question: "Which import lets you call sqrt(16) directly without the module prefix?",
      options: [
        { id: "A", label: "import math" },
        { id: "B", label: "import math.sqrt" },
        { id: "C", label: "from math import sqrt" },
        { id: "D", label: "import sqrt from math" },
      ],
      correctId: "C",
      explanation:
        "from math import sqrt imports only the sqrt function into the local namespace, so you call it as sqrt(16). With import math, you must write math.sqrt(16).",
    },
  ],
}
