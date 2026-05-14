interface Props {
  variant: "login" | "register";
}

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

const AVATARS = [
  { letter: "A", bg: "#4F46E5", color: "#fff" },
  { letter: "M", bg: "#BEF264", color: "#0B0B0F" },
  { letter: "K", bg: "#FBBF24", color: "#0B0B0F" },
  { letter: "J", bg: "#F472B6", color: "#fff" },
  { letter: "S", bg: "#22D3EE", color: "#fff" },
];

export default function AuthLeftPanel({ variant }: Props) {
  const gradient =
    variant === "login"
      ? "radial-gradient(900px 500px at -10% 100%, rgba(79,70,229,0.25), transparent 60%), radial-gradient(700px 400px at 110% -10%, rgba(190,242,100,0.08), transparent 60%)"
      : "radial-gradient(800px 500px at 110% 90%, rgba(79,70,229,0.22), transparent 60%), radial-gradient(700px 400px at -10% -10%, rgba(190,242,100,0.06), transparent 60%)";

  return (
    <div
      className="hidden lg:flex lg:w-[520px] shrink-0 flex-col overflow-hidden relative"
      style={{
        background: "#0B0B0F",
        backgroundImage: gradient,
        padding: "32px 36px",
        color: "#fff",
        justifyContent: "space-between",
      }}
    >
      <BrandMark />

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {variant === "login" ? <LoginContent /> : <RegisterContent />}
      </div>

      <div
        style={{
          ...MONO,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          color: "rgba(255,255,255,0.4)",
        }}
      >
        <span>© 2026 Codiqo</span>
        <span>Learn by doing</span>
      </div>
    </div>
  );
}

function BrandMark() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ ...MONO, fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>
        <span style={{ color: "#4F46E5" }}>{"{"}</span>
        <span style={{ color: "#BEF264" }}>c</span>
        <span style={{ color: "#4F46E5" }}>{"}"}</span>
      </span>
      <span style={{ ...MONO, fontSize: 16, color: "#fff" }}>Codiqo</span>
    </div>
  );
}

function LoginContent() {
  return (
    <>
      <div style={{ ...MONO, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
        {"// today's streak"}
      </div>

      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span
          style={{
            fontSize: 84,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            color: "#fff",
          }}
        >
          42
        </span>
        <span style={{ fontSize: 18, color: "rgba(255,255,255,0.6)" }}>days</span>
      </div>

      <div style={{ display: "flex", gap: 6 }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            style={{
              display: "inline-block",
              width: 18,
              height: 18,
              borderRadius: 5,
              background: i < 12 ? "#4F46E5" : "rgba(255,255,255,0.12)",
            }}
          />
        ))}
      </div>

      <div
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <span style={{ display: "flex", gap: 6 }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FF5F57", display: "inline-block" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#FEBC2E", display: "inline-block" }} />
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#28C840", display: "inline-block" }} />
          </span>
          <span style={{ ...MONO, fontSize: 12, color: "rgba(255,255,255,0.55)" }}>lesson_42.ts</span>
        </div>
        <pre
          style={{
            ...MONO,
            margin: 0,
            padding: "14px 16px",
            fontSize: 12.5,
            lineHeight: 1.55,
            color: "rgba(255,255,255,0.78)",
            whiteSpace: "pre",
            overflow: "hidden",
          }}
        >
{`type Learner = {
  name: string;
  streak: number;
  xp: number;
};

`}<span style={{ color: "#A5B4FC" }}>const</span>{` you: Learner = {
  name: `}<span style={{ color: "#BEF264" }}>&quot;welcome back&quot;</span>{`,
  streak: `}<span style={{ color: "#FBBF24" }}>42</span>{`,
  xp: `}<span style={{ color: "#FBBF24" }}>1840</span>{`,
};`}
        </pre>
      </div>

      <blockquote
        style={{
          margin: 0,
          padding: "16px 18px",
          borderLeft: "2px solid #4F46E5",
          fontSize: 14,
          lineHeight: 1.55,
          color: "rgba(255,255,255,0.78)",
          fontStyle: "italic",
        }}
      >
        <span style={{ color: "#4F46E5", fontSize: 28, marginRight: 4, fontStyle: "normal" }}>&ldquo;</span>
        Twenty minutes a day got me from copy-pasting Stack Overflow to shipping my own SaaS.
        <footer
          style={{
            marginTop: 12,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontStyle: "normal",
            fontSize: 13,
            color: "rgba(255,255,255,0.55)",
          }}
        >
          <span
            style={{
              width: 26,
              height: 26,
              borderRadius: 999,
              background: "linear-gradient(135deg, #BEF264, #4F46E5)",
              display: "grid",
              placeItems: "center",
              fontSize: 12,
              fontWeight: 600,
              color: "#0B0B0F",
              flexShrink: 0,
            }}
          >
            M
          </span>
          <span>
            <strong style={{ color: "#fff" }}>Maria K.</strong>
            <span style={{ opacity: 0.55 }}> · 142 day streak</span>
          </span>
        </footer>
      </blockquote>
    </>
  );
}

function RegisterContent() {
  return (
    <>
      <div style={{ ...MONO, fontSize: 12, color: "rgba(255,255,255,0.5)" }}>
        {"// what you get"}
      </div>

      <h2
        style={{
          margin: 0,
          fontSize: 38,
          lineHeight: 1.1,
          fontWeight: 600,
          letterSpacing: "-0.03em",
          color: "#fff",
        }}
      >
        Learn to code by{" "}
        <em
          style={{
            fontStyle: "normal",
            background: "linear-gradient(120deg, #BEF264, #4F46E5)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          actually shipping
        </em>{" "}
        things.
      </h2>

      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 18 }}>
        {[
          { k: "01", t: "Bite-sized lessons", s: "10-minute units you can finish on a coffee break." },
          { k: "02", t: "Real projects, not toy exercises", s: "Build a CLI, an API, a portfolio site — keep what you ship." },
          { k: "03", t: "Streak-based momentum", s: "Daily XP, weekly goals. The hard part is starting." },
        ].map((f) => (
          <li key={f.k} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <span
              style={{
                ...MONO,
                fontSize: 11,
                color: "#4F46E5",
                border: "1px solid rgba(79,70,229,0.35)",
                borderRadius: 6,
                padding: "3px 6px",
                background: "rgba(79,70,229,0.08)",
                flexShrink: 0,
              }}
            >
              {f.k}
            </span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "#fff" }}>{f.t}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", marginTop: 2, lineHeight: 1.5 }}>{f.s}</div>
            </div>
          </li>
        ))}
      </ul>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
        {[
          { label: "Avg. time to first deploy", val: "9 days" },
          { label: "Active learners", val: "120k+" },
          { label: "Lessons shipped", val: "2,418" },
        ].map((s) => (
          <div
            key={s.label}
            style={{
              border: "1px solid rgba(255,255,255,0.08)",
              background: "rgba(255,255,255,0.03)",
              borderRadius: 10,
              padding: "10px 12px",
            }}
          >
            <div
              style={{
                ...MONO,
                fontSize: 10.5,
                color: "rgba(255,255,255,0.5)",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                marginBottom: 6,
              }}
            >
              {s.label}
            </div>
            <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em", color: "#fff" }}>{s.val}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "14px 16px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 12,
        }}
      >
        <div style={{ display: "flex" }}>
          {AVATARS.map((a, i) => (
            <span
              key={a.letter}
              style={{
                width: 28,
                height: 28,
                borderRadius: 999,
                border: "2px solid #0B0B0F",
                display: "grid",
                placeItems: "center",
                fontSize: 11,
                fontWeight: 600,
                background: a.bg,
                color: a.color,
                marginLeft: i ? -8 : 0,
                zIndex: 5 - i,
                position: "relative",
              }}
            >
              {a.letter}
            </span>
          ))}
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.4 }}>
          Join 3,200+ developers who started learning this week.
        </div>
      </div>
    </>
  );
}
