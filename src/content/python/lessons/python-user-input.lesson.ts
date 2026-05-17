import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-user-input",
  slug: "user-input",
  title: "User Input with input()",
  description: "Receive input from the user and convert it for use in code.",
  difficulty: "BEGINNER",
  estimatedMinutes: 10,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Programs become interactive when they can receive information from the user. Python's input() function pauses the program, displays an optional prompt message, and waits for the user to type something and press Enter. input() always returns the user's response as a string, regardless of what was typed. If you ask for a number and the user types 25, you receive the string '25', not the integer 25. To use the input as a number, you must convert it using int() or float(). This is called type conversion, or casting.",
    },
    {
      type: "analogy",
      content:
        "input() is like a receptionist asking a visitor to fill in a form. The visitor always writes in text, even if the answer is a number. Before the information can be used in calculations, someone must convert the written text into usable data.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `name = input('What is your name? ')
print(f'Welcome, {name}!')

age_text = input('Enter your age: ')
age = int(age_text)
print(f'You will be {age + 1} next year.')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "Displays the prompt and stores the response as a string in 'name'." },
        { marker: "Line 2:", text: "Greets the user using their name." },
        { marker: "Line 4:", text: "Stores the raw string input in 'age_text'." },
        { marker: "Line 5:", text: "Converts the string to an integer with int()." },
        { marker: "Line 6:", text: "Uses age in arithmetic — only possible after conversion." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting to convert input before arithmetic. If you write age = input('Age: ') and then try age + 1, Python raises a TypeError because you cannot add a string and an integer.",
    },
    {
      type: "quiz",
      question: "The user types '30'. Complete the code to print their age plus 10.",
      code: `age = input('Enter age: ')
print(_____ + 10)`,
      options: [
        { id: "A", label: "age" },
        { id: "B", label: "int(age)" },
        { id: "C", label: "str(age)" },
        { id: "D", label: "'age'" },
      ],
      correctId: "B",
      explanation:
        "input() returns a string. To add 10 to it, you must first convert it to an integer using int(age). Then int(age) + 10 evaluates to 40.",
    },
  ],
}
