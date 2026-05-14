import { isAxiosError } from "axios";

export function extractErrorMessage(err: unknown, fallback = "Something went wrong"): string {
  if (isAxiosError(err)) {
    const data = err.response?.data;
    const message = data?.message;
    if (Array.isArray(message)) return message[0];
    if (typeof message === "string") return message;
    const error = data?.error;
    if (typeof error === "string") return error;
  }
  if (err instanceof Error) return err.message;
  return fallback;
}
