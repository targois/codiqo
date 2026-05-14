import Link from "next/link";
import LoginForm from "@/features/auth/components/LoginForm";
import AuthLeftPanel from "@/features/auth/components/AuthLeftPanel";

export const metadata = {
  title: "Sign in — Codiqo",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left — dark marketing panel */}
      <AuthLeftPanel variant="login" />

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
          <span style={{ color: "#6B7280" }}>New here?</span>
          <Link href="/register" style={{ color: "#4F46E5", fontWeight: 500 }}>
            Create account →
          </Link>
        </div>

        {/* Content */}
        <div
          style={{
            margin: "auto 0",
            width: "100%",
            maxWidth: 420,
            alignSelf: "center",
            display: "flex",
            flexDirection: "column",
            gap: 24,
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
                background: "#4F46E5",
                boxShadow: "0 0 0 4px rgba(79,70,229,0.15)",
              }}
            />
            Sign in
          </div>

          <div>
            <h1 style={{ margin: 0, fontSize: 44, lineHeight: 1.02, letterSpacing: "-0.035em", fontWeight: 600 }}>
              Welcome back.
            </h1>
            <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.55, color: "#52525B" }}>
              Pick up where you left off — you&apos;re{" "}
              <strong style={{ color: "#0B0B0F" }}>3 lessons</strong> away from{" "}
              <em style={{ fontStyle: "normal", color: "#4F46E5" }}>TypeScript: Generics</em>.
            </p>
          </div>

          <LoginForm />

          <p style={{ margin: 0, fontSize: 12, color: "#9CA3AF", textAlign: "center" }}>
            By signing in you agree to our{" "}
            <a href="#" style={{ color: "#52525B", textDecoration: "underline" }}>Terms</a>
            {" "}&{" "}
            <a href="#" style={{ color: "#52525B", textDecoration: "underline" }}>Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
