import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-logical-operators",
  slug: "logical-operators",
  title: "Logical Operators: and, or, not",
  description: "Combine conditions with and, or, and not.",
  difficulty: "BEGINNER",
  estimatedMinutes: 8,
  xpReward: 10,
  blocks: [
    {
      type: "theory",
      content:
        "Logical operators let you combine Boolean values. Python has three: and, or, and not. and returns True only if both conditions are True. If either condition is False, the result is False. or returns True if at least one condition is True. Only when both are False does or return False. not inverts a Boolean value — not True becomes False, and not False becomes True.",
    },
    {
      type: "analogy",
      content:
        "and is like a secure room that requires both a keycard AND a fingerprint. or is like an event that allows entry with either a ticket OR an invitation. not is a toggle switch that flips the current state.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `is_logged_in = True
has_streak = False

print(is_logged_in and has_streak)   # False
print(is_logged_in or has_streak)    # True
print(not is_logged_in)              # False

level = 3
xp = 200
if level >= 3 and xp >= 150:
    print('Advanced content unlocked!')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 4:", text: "True and False evaluates to False — both must be True for and to return True." },
        { marker: "Line 5:", text: "True or False evaluates to True — at least one is True." },
        { marker: "Line 6:", text: "not True evaluates to False — the value is inverted." },
        { marker: "Line 10:", text: "Checks two conditions simultaneously with and." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using 'and' when 'or' is needed, or vice versa. Read the requirement carefully: 'both must be true' means and; 'at least one must be true' means or.",
    },
    {
      type: "quiz",
      question: "What does this expression evaluate to?",
      code: `True and (not False)`,
      options: [
        { id: "A", label: "True" },
        { id: "B", label: "False" },
        { id: "C", label: "None" },
        { id: "D", label: "Error" },
      ],
      correctId: "A",
      explanation:
        "not False evaluates to True. Then True and True evaluates to True. Both parts must be True for and to return True.",
    },
  ],
}
