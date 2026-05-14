import apiClient from "@/shared/api/client";
import type { AuthResponse, LoginInput, RegisterInput } from "@/features/auth/types";

export async function register(data: RegisterInput): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>("/auth/register", data);
  return response.data;
}

export async function login(data: LoginInput): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>("/auth/login", data);
  return response.data;
}

export async function getMe(): Promise<AuthResponse["user"]> {
  const response = await apiClient.get<AuthResponse["user"]>("/auth/me");
  return response.data;
}
