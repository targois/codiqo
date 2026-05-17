import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-score-calculator-mini",
  slug: "score-calculator-mini",
  title: "Mini Project: Simple Score Calculator",
  description: "Combine variables, arithmetic, input, and conditions in one small interactive program.",
  difficulty: "BEGINNER",
  estimatedMinutes: 14,
  xpReward: 50,
  blocks: [
    {
      type: "theory",
      content:
        "This mini project brings together everything from the Beginner level. You will accept user input, perform arithmetic, evaluate conditions, and display a meaningful result. The project scenario: a learner completes a quiz and enters their number of correct answers. The program calculates a percentage score, assigns an XP reward, and determines whether the quiz was passed. This pattern — input, process, output with conditions — is the foundation of almost every interactive application.",
    },
    {
      type: "analogy",
      content:
        "This project is a miniature version of what Codiqo does when you finish a lesson quiz. Behind the scenes, a program receives your answers, calculates a result, decides whether you passed, and awards your XP. Now you are building that logic yourself.",
    },
    {
      type: "code",
      language: "python",
      filename: "score_calculator.py",
      code: `# Codiqo Quiz Score Calculator
total = int(input('Total questions: '))
correct = int(input('Correct answers: '))

percentage = (correct / total) * 100
print(f'Score: {percentage:.1f}%')

if percentage >= 80:
    xp = 100
    print('Excellent! +100 XP')
elif percentage >= 60:
    xp = 60
    print('Good job! +60 XP')
else:
    xp = 20
    print('Keep practicing! +20 XP')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Lines 2–3:", text: "Accept two integers from the user." },
        { marker: "Line 5:", text: "Calculate the percentage score." },
        { marker: "Line 6:", text: "Display it with one decimal place using :.1f in the f-string." },
        { marker: "Lines 8–16:", text: "Award XP based on performance tier." },
      ],
    },
    {
      type: "mistake",
      content:
        "Dividing before converting to int. If total and correct are still strings from input(), the division raises a TypeError. Always convert immediately with int().",
    },
    {
      type: "quiz",
      question: "How would you also print 'Perfect score!' when the percentage is exactly 100?",
      options: [
        { id: "A", label: "Add a separate `if percentage == 100: print('Perfect score!')` before the existing chain" },
        { id: "B", label: "Replace the first elif with `elif percentage == 100`" },
        { id: "C", label: "Use `if percentage = 100:`" },
        { id: "D", label: "Add `print('Perfect score!')` inside the else branch" },
      ],
      correctId: "A",
      explanation:
        "A separate if statement (not elif) for the perfect score check means it runs independently of the XP chain. Place it before the chain so both messages can trigger when 100% is reached.",
    },
  ],
}
