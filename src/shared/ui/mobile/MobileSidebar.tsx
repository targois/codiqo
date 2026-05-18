"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

interface Props {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  /** Width of the drawer surface. Defaults to 280px (matches desktop sidebar feel). */
  width?: number;
}

// Generic slide-over drawer used as the mobile shell for the navigation
// sidebar. Custom-built (no Radix dependency) to keep the bundle small.
// Owns:
//   - backdrop + click-outside to close
//   - Escape key to close
//   - body scroll lock while open
//   - auto-close on route change (so tapping a nav link feels right)
// Animation lives in globals.css (`slide-in-left`, `fade-in`).
export default function MobileSidebar({ open, onClose, children, width = 280 }: Props) {
  const pathname = usePathname();

  // Close whenever the route changes — covers nav-link taps without each
  // child needing to wire `onNavigate`.
  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Body scroll lock + Escape handler — only active while `open`.
  useEffect(() => {
    if (!open) return;
    document.documentElement.setAttribute("data-scroll-locked", "true");
    document.body.setAttribute("data-scroll-locked", "true");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.removeAttribute("data-scroll-locked");
      document.body.removeAttribute("data-scroll-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
      }}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(11,11,15,0.55)",
          backdropFilter: "blur(2px)",
          border: "none",
          cursor: "pointer",
          padding: 0,
          animation: "fade-in 0.18s ease-out",
        }}
      />

      {/* Drawer surface */}
      <aside
        style={{
          position: "relative",
          width: `min(${width}px, 88vw)`,
          height: "100%",
          background: "#fff",
          boxShadow: "0 20px 60px rgba(11,11,15,0.25)",
          display: "flex",
          flexDirection: "column",
          paddingTop: "var(--safe-top)",
          paddingBottom: "var(--safe-bottom)",
          paddingLeft: "var(--safe-left)",
          animation: "slide-in-left 0.22s cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </aside>
    </div>
  );
}
