"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { login as loginApi } from "@/features/auth/api/authApi";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/authSchemas";
import { setToken } from "@/shared/lib/token";
import { showErrorToast } from "@/shared/ui/toast";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function LoginForm() {
  const router = useRouter();
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginFormValues) {
    try {
      const { accessToken, user } = await loginApi(values);
      setToken(accessToken);
      router.push(user.isOnboardingComplete ? "/for-you" : "/onboarding");
    } catch (err) {
      showErrorToast(err, "Login failed");
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@codiqo.dev"
            error={!!errors.email}
            {...register("email")}
          />
        </Field>

        <Field
          label="Password"
          htmlFor="password"
          error={errors.password?.message}
          right={
            <a
              href="#"
              style={{ fontSize: 12, color: "#4F46E5", textDecoration: "none" }}
              onClick={(e) => e.preventDefault()}
            >
              Forgot?
            </a>
          }
        >
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••••••"
            error={!!errors.password}
            {...register("password")}
          />
        </Field>

        {/* Keep me signed in */}
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 13,
            color: "#52525B",
            cursor: "pointer",
          }}
        >
          <span
            onClick={() => setKeepSignedIn((v) => !v)}
            style={{
              width: 18,
              height: 18,
              borderRadius: 5,
              background: keepSignedIn ? "#4F46E5" : "transparent",
              border: keepSignedIn ? "none" : "1.5px solid rgba(11,11,15,0.2)",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
              cursor: "pointer",
              transition: "background 0.15s, border 0.15s",
            }}
          >
            {keepSignedIn && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </span>
          <span>Keep me signed in on this device</span>
        </label>

        {/* CTA */}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            marginTop: 4,
            height: 50,
            border: "none",
            borderRadius: 12,
            background: "#0B0B0F",
            color: "#fff",
            fontSize: 15,
            fontWeight: 500,
            fontFamily: "inherit",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            cursor: isSubmitting ? "not-allowed" : "pointer",
            opacity: isSubmitting ? 0.6 : 1,
            boxShadow: "0 1px 0 rgba(255,255,255,0.08) inset, 0 8px 24px -8px rgba(11,11,15,0.45)",
          }}
        >
          {isSubmitting ? "Signing in…" : (
            <>Sign in <ArrowRightIcon /></>
          )}
        </button>
      </form>
    </div>
  );
}
