import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-while-loop",
  slug: "while-loop",
  title: "while Loop",
  description: "Repeat code based on a condition without an infinite loop.",
  difficulty: "INTERMEDIATE",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "A while loop repeats its block as long as its condition remains True. Unlike a for loop, there is no collection to iterate over — the loop continues until something inside it changes the condition to False. while loops are useful when you do not know in advance how many repetitions are needed: waiting for valid user input, retrying an action, or running a game loop. The most important rule: something inside the loop must eventually make the condition False. If it never does, the loop runs forever — an infinite loop that freezes the program.",
    },
    {
      type: "analogy",
      content:
        "A while loop is like a vending machine waiting for the correct amount of money. It keeps asking 'has enough been inserted?' and only dispenses the item when the condition is finally met.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `attempts = 0
max_attempts = 3

while attempts < max_attempts:
    print(f'Attempt {attempts + 1}')
    attempts += 1

print('Done!')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 4:", text: "Condition checks if attempts is less than 3." },
        { marker: "Lines 5–6:", text: "Each iteration prints the attempt number and increments attempts by 1." },
        { marker: "Line 8:", text: "When attempts reaches 3, the condition is False and the loop ends." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting to update the condition variable. If attempts += 1 is missing, the loop checks 0 < 3 forever — an infinite loop. Always ensure something changes inside the loop.",
    },
    {
      type: "quiz",
      question: "What will this code print?",
      code: `x = 5
while x > 0:
    print(x)
    x -= 2
print('done')`,
      options: [
        { id: "A", label: "5, 3, 1, done" },
        { id: "B", label: "5, 3, done" },
        { id: "C", label: "5, 4, 3, 2, 1, done" },
        { id: "D", label: "Infinite loop" },
      ],
      correctId: "A",
      explanation:
        "x starts at 5. Each loop subtracts 2: 5 → 3 → 1 → -1. When x reaches -1, the condition x > 0 is False and the loop exits. 'done' is then printed.",
    },
  ],
}
