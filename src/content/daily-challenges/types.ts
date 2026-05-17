import type { DifficultyLevel } from "@/features/lessons/types"

export interface DailyChallenge {
  id: string
  title: string
  description: string
  prompt: string
  language: "python"
  starterCode: string
  hint: string
  expectedOutput?: string
  difficulty: DifficultyLevel
  estimatedMinutes: number
  xpReward: number
}
