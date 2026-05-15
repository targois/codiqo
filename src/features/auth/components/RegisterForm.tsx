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
