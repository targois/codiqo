import { toast } from "sonner";
import { extractErrorMessage } from "@/shared/api/error";

export function showErrorToast(err: unknown, fallback = "Something went wrong"): void {
  toast.error(extractErrorMessage(err, fallback));
}

export function showSuccessToast(message: string): void {
  toast.success(message);
}
