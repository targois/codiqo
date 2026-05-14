"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { register as registerApi } from "@/features/auth/api/authApi";
import { registerSchema, type RegisterFormValues } from "@/features/auth/schemas/authSchemas";
import { setToken } from "@/shared/lib/token";
import { showErrorToast } from "@/shared/ui/toast";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.75h3.57c2.08-1.92 3.28-4.74 3.28-8.07z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.75c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.12a6.6 6.6 0 0 1 0-4.24V7.04H2.18a11 11 0 0 0 0 9.92l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.04l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#0B0B0F">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function RegisterForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const password = useWatch({ control, name: "password", defaultValue: "" });
  const pwStrength = password ? Math.min(Math.floor(password.length / 3), 4) : 0;

  async function onSubmit(values: RegisterFormValues) {
    try {
      const { accessToken, user } = await registerApi(values);
      setToken(accessToken);
      router.push(user.isOnboardingComplete ? "/for-you" : "/onboarding");
    } catch (err) {
      showErrorToast(err, "Registration failed");
    }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {/* OAuth */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 10 }}>
        <button
          type="button"
          style={{
            height: 46,
            border: "1px solid rgba(11,11,15,0.1)",
            background: "#fff",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            fontSize: 14,
            fontWeight: 500,
            fontFamily: "inherit",
            color: "#0B0B0F",
            cursor: "pointer",
          }}
        >
          <GoogleIcon /> Continue with Google
        </button>
        <button
          type="button"
          style={{
            height: 46,
            border: "1px solid rgba(11,11,15,0.1)",
            background: "#fff",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            fontSize: 14,
            fontWeight: 500,
            fontFamily: "inherit",
            color: "#0B0B0F",
            cursor: "pointer",
          }}
        >
          <GitHubIcon /> GitHub
        </button>
      </div>

      {/* Divider */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ flex: 1, height: 1, background: "rgba(11,11,15,0.08)" }} />
        <span style={{ ...MONO, fontSize: 11, color: "#6B7280" }}>or with email</span>
        <span style={{ flex: 1, height: 1, background: "rgba(11,11,15,0.08)" }} />
      </div>

      {/* Fields */}
      <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="jane@codiqo.dev"
            error={!!errors.email}
            {...register("email")}
          />
        </Field>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {/* Username with prefix */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label htmlFor="username" style={{ fontSize: 13, fontWeight: 500, color: "#27272A" }}>
                Username
              </label>
            </div>
            <div style={{ position: "relative" }}>
              <span
                style={{
                  ...MONO,
                  position: "absolute",
                  left: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: 13,
                  color: "#9CA3AF",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
              >
                codiqo.dev/
              </span>
              <Input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="jane_dev"
                error={!!errors.username}
                style={{ paddingLeft: 96 }}
                {...register("username")}
              />
              <span
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "inline-block",
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: "#22C55E",
                  boxShadow: "0 0 0 4px rgba(34,197,94,0.15)",
                }}
              />
            </div>
            {errors.username && (
              <p className="text-xs text-danger">{errors.username.message}</p>
            )}
          </div>

          <Field
            label="Display name"
            htmlFor="displayName"
            hint="optional"
            error={undefined}
          >
            <Input
              id="displayName"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              {...register("displayName")}
            />
          </Field>
        </div>

        {/* Password + strength meter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <label htmlFor="password" style={{ fontSize: 13, fontWeight: 500, color: "#27272A" }}>
              Password
            </label>
            <span style={{ ...MONO, fontSize: 11.5, color: "#9CA3AF" }}>8+ characters</span>
          </div>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••••••"
            error={!!errors.password}
            {...register("password")}
          />
          {/* Strength meter */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 999,
                  background: i < pwStrength
                    ? pwStrength >= 4 ? "#22C55E" : pwStrength >= 3 ? "#22C55E" : "#FBBF24"
                    : "rgba(11,11,15,0.08)",
                  transition: "background 0.2s",
                }}
              />
            ))}
            {pwStrength >= 4 && (
              <span style={{ ...MONO, marginLeft: 4, fontSize: 11.5, color: "#16A34A" }}>Strong</span>
            )}
          </div>
          {errors.password && (
            <p className="text-xs text-danger">{errors.password.message}</p>
          )}
        </div>

        {/* Terms */}
        <label
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            fontSize: 13,
            color: "#52525B",
            cursor: "pointer",
            lineHeight: 1.45,
          }}
        >
          <span
            style={{
              width: 18,
              height: 18,
              flex: "0 0 auto",
              borderRadius: 5,
              background: "#4F46E5",
              display: "grid",
              placeItems: "center",
              marginTop: 2,
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <span>
            I agree to Codiqo&apos;s{" "}
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: "#0B0B0F", textDecoration: "underline" }}>Terms</a>
            {" "}and{" "}
            <a href="#" onClick={(e) => e.preventDefault()} style={{ color: "#0B0B0F", textDecoration: "underline" }}>Privacy Policy</a>.
          </span>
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
          {isSubmitting ? "Creating account…" : (
            <>Create account <ArrowRightIcon /></>
          )}
        </button>
      </form>
    </div>
  );
}
