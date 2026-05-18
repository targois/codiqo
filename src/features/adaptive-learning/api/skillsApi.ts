import apiClient from "@/shared/api/client";
import { unwrapList } from "@/shared/api/unwrapList";
import type {
  RecordSkillRequest,
  RecordSkillResponse,
  SkillMastery,
} from "@/features/adaptive-learning/types";

export async function getSkillMastery(): Promise<SkillMastery[]> {
  const { data } = await apiClient.get<unknown>("/skills/mastery");
  return unwrapList<SkillMastery>(data, "mastery", "skills", "items");
}

export async function recordSkillAttempt(
  payload: RecordSkillRequest,
): Promise<RecordSkillResponse> {
  const { data } = await apiClient.post<RecordSkillResponse>("/skills/record", payload);
  return data;
}
