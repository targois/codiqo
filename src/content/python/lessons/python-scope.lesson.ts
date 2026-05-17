import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-scope",
  slug: "scope",
  title: "Scope",
  description: "Understand where local and global variables can be accessed.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Scope determines where in a program a variable is accessible. A variable created inside a function has local scope — it only exists within that function and is destroyed when the function returns. A variable created at the top level of a script has global scope — it is accessible from anywhere in the file. However, reading a global variable from inside a function works, but modifying it requires the global keyword. Keeping most variables local is good practice. It prevents accidental interference between parts of the program and makes functions predictable and self-contained.",
    },
    {
      type: "analogy",
      content:
        "Scope is like rooms in an office. Variables in the lobby (global) are visible to everyone. Variables in a private office (local) are only visible inside that room. People in private offices can look at the lobby noticeboard, but they cannot change it without special authorization.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `platform = 'Codiqo'   # global variable

def show_info():
    level = 5          # local variable
    print(platform)    # can read global
    print(level)

show_info()
print(platform)        # global — accessible
# print(level)         # ERROR: level not defined here`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "platform is a global variable — accessible inside and outside functions." },
        { marker: "Line 4:", text: "level is a local variable — it only exists inside show_info()." },
        { marker: "Line 10:", text: "Attempting to print(level) outside the function raises a NameError." },
      ],
    },
    {
      type: "mistake",
      content:
        "Creating a variable inside a function and expecting to use it outside. Local variables are invisible outside their function. Return the value instead if you need it elsewhere.",
    },
    {
      type: "quiz",
      question: "What happens if you try to access a local variable outside the function that created it?",
      options: [
        { id: "A", label: "It returns None" },
        { id: "B", label: "It raises a NameError" },
        { id: "C", label: "It returns 0" },
        { id: "D", label: "It works fine" },
      ],
      correctId: "B",
      explanation:
        "Local variables only exist within their function. Once the function returns, the variable is destroyed. Accessing it outside raises a NameError: name 'variable' is not defined.",
    },
  ],
}
