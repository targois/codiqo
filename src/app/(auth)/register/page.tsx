import Link from "next/link";
import RegisterForm from "@/features/auth/components/RegisterForm";
import AuthLeftPanel from "@/features/auth/components/AuthLeftPanel";

export const metadata = {
  title: "Create account — Codiqo",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left — dark marketing panel */}
      <AuthLeftPanel variant="register" />

      {/* Right — form */}
      <div
        className="relative flex flex-1 flex-col"
        style={{ background: "#FAFAF7", padding: "32px 80px" }}
      >
        {/* Top-right link */}
        <div
          className="absolute"
          style={{ top: 32, right: 40, display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}
        >
          <span style={{ color: "#6B7280" }}>Already a member?</span>
          <Link href="/login" style={{ color: "#4F46E5", fontWeight: 500 }}>
            Sign in →
          </Link>
        </div>

        {/* Content */}
        <div
          style={{
            margin: "auto 0",
            width: "100%",
            maxWidth: 460,
            alignSelf: "center",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              alignSelf: "flex-start",
              padding: "6px 12px",
              border: "1px solid rgba(11,11,15,0.08)",
              background: "#fff",
              borderRadius: 999,
              fontSize: 12,
              fontFamily: "var(--font-jetbrains, ui-monospace, monospace)",
              color: "#0B0B0F",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: 999,
                background: "#BEF264",
                boxShadow: "0 0 0 4px rgba(190,242,100,0.25)",
              }}
            />
            Create account · free forever
          </div>

          <div>
            <h1 style={{ margin: 0, fontSize: 40, lineHeight: 1.05, letterSpacing: "-0.035em", fontWeight: 600 }}>
              Start your coding journey.
            </h1>
            <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.5, color: "#52525B" }}>
              No credit card. Cancel any time — even though it&apos;s free.
            </p>
          </div>

          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
