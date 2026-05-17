import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-if-else",
  slug: "if-else",
  title: "if / else Conditions",
  description: "Make a decision in code with if and else.",
  difficulty: "BEGINNER",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "An if statement lets your program make a decision. If the condition is True, one block of code runs. If the condition is False, that block is skipped. An else clause adds a second path. When the if condition is False, the else block runs instead. Every situation is handled — either one path or the other. Indentation is not optional in Python — it defines which code belongs inside the if or else block. Code indented under if only runs when the condition is True.",
    },
    {
      type: "analogy",
      content:
        "An if/else is like a gate with a keycard. If your card is valid, the gate opens and you walk through. If it is not, the gate stays closed and you are redirected. The gate always makes a decision — it never ignores you.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `score = 85

if score >= 60:
    print('Lesson passed! +50 XP')
else:
    print('Try again. Keep going!')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 1:", text: "score holds the value 85." },
        { marker: "Line 3:", text: "Python checks whether 85 >= 60. This is True." },
        { marker: "Line 4:", text: "Since the condition is True, this line runs." },
        { marker: "Lines 5–6:", text: "The else block is skipped because the condition was True." },
      ],
    },
    {
      type: "mistake",
      content:
        "Forgetting the colon (:) after if or else. Python requires a colon at the end of every conditional header. Omitting it causes a SyntaxError.",
    },
    {
      type: "quiz",
      question: "Which snippet correctly prints 'Access granted' when level is 5 or higher, otherwise 'Access denied'?",
      options: [
        { id: "A", label: "if level >= 5: print('Access granted') else: print('Access denied')" },
        { id: "B", label: "if level >= 5 print('Access granted') else print('Access denied')" },
        { id: "C", label: "if level => 5: print('Access granted') else: print('Access denied')" },
        { id: "D", label: "level >= 5 ? 'Access granted' : 'Access denied'" },
      ],
      correctId: "A",
      explanation:
        "The if header comes first with its colon, followed by the indented True branch. else: with its colon follows, then the indented False branch.",
    },
  ],
}
