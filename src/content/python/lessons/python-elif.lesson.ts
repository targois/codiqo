import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-elif",
  slug: "elif",
  title: "elif and Multiple Decisions",
  description: "Handle three or more outcomes with elif.",
  difficulty: "BEGINNER",
  estimatedMinutes: 10,
  xpReward: 15,
  blocks: [
    {
      type: "theory",
      content:
        "When a program needs to choose between three or more outcomes, if/else alone is not enough. Python's elif (short for 'else if') adds additional conditions to check in sequence. Python evaluates conditions from top to bottom and stops at the first one that is True. Once a match is found, its block runs and the rest of the chain is skipped. An elif chain should end with a plain else to catch any case that none of the specific conditions covered.",
    },
    {
      type: "analogy",
      content:
        "elif is like a tiered reward system. If a player earns 100+ XP, they get gold. Else if they earn 50+, they get silver. Else if they earn 25+, they get bronze. Otherwise, they receive encouragement. The game checks each tier in order and stops at the first match.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `xp = 70

if xp >= 100:
    print('Gold rank')
elif xp >= 50:
    print('Silver rank')
elif xp >= 25:
    print('Bronze rank')
else:
    print('Keep earning XP!')`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 3:", text: "xp is 70. Python checks 70 >= 100 — False. Moves to the next branch." },
        { marker: "Line 5:", text: "Checks 70 >= 50 — True. Prints 'Silver rank' and exits the chain." },
        { marker: "Lines 7–10:", text: "The remaining elif and else blocks are never evaluated." },
      ],
    },
    {
      type: "mistake",
      content:
        "Placing more specific conditions after more general ones. If you write if xp >= 25 before elif xp >= 100, a player with 150 XP will match the first condition and never reach the gold tier.",
    },
    {
      type: "quiz",
      question: "What will this code print if score = 45?",
      code: `if score >= 80:
    print('A')
elif score >= 60:
    print('B')
elif score >= 40:
    print('C')
else:
    print('F')`,
      options: [
        { id: "A", label: "A" },
        { id: "B", label: "B" },
        { id: "C", label: "C" },
        { id: "D", label: "F" },
      ],
      correctId: "C",
      explanation:
        "45 does not meet >= 80 or >= 60. It does meet >= 40, so Python prints 'C' and exits the chain.",
    },
  ],
}
