import apiClient from "@/shared/api/client";
import type { ForYouData } from "@/features/for-you/types";

export async function getForYouData(): Promise<ForYouData> {
  const response = await apiClient.get<ForYouData>("/for-you");
  return response.data;
}
