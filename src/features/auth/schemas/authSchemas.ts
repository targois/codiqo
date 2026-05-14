import * as z from "zod";

export const registerSchema = z.object({
  email: z.email({ error: "Enter a valid email address" }),
  username: z
    .string()
    .min(3, { error: "Username must be at least 3 characters" })
    .max(30, { error: "Username must be at most 30 characters" })
    .regex(/^[a-zA-Z0-9_]+$/, {
      error: "Username can only contain letters, numbers, and underscores",
    }),
  password: z
    .string()
    .min(8, { error: "Password must be at least 8 characters" }),
  displayName: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.email({ error: "Enter a valid email address" }),
  password: z.string().min(1, { error: "Password is required" }),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
