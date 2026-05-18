"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Settings } from "lucide-react";
import type { ForYouUser, TrackProgress } from "@/features/for-you/types";
import MobileSidebar from "@/shared/ui/mobile/MobileSidebar";
import SidebarBody from "./SidebarBody";

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" };

interface Props {
  user: ForYouUser;
  tracks: TrackProgress[];
  activePage?: string;
}

// Mobile-only navigation shell. Hidden at the `md` breakpoint — desktop uses
// `ForYouSidebar`. Owns the drawer's open/close state internally; the
// `MobileSidebar` primitive auto-closes on route change so nav links don't
// need extra wiring.
//
// Top bar layout: hamburger | brand | settings. Search is intentionally
// dropped at this viewport (the desktop top bar's search isn't wired to a
// backend yet either, and the icon would crowd a 375px-wide bar).
export default function MobileNav({ user, tracks, activePage }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        className="flex md:hidden"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          alignItems: "center",
          gap: 8,
          paddingTop: "max(10px, var(--safe-top))",
          paddingBottom: 10,
          paddingLeft: "max(12px, var(--safe-left))",
          paddingRight: "max(12px, var(--safe-right))",
          background: "rgba(250,250,247,0.92)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(11,11,15,0.06)",
        }}
      >
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          style={iconButtonStyle}
        >
          <Menu size={20} strokeWidth={1.9} />
        </button>

        <Link
          href="/for-you"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            textDecoration: "none",
            color: "#0B0B0F",
          }}
        >
          <span style={{ ...MONO, fontSize: 18, fontWeight: 600 }}>
            <span style={{ color: "#4F46E5" }}>{"{"}</span>
            <span style={{ color: "#BEF264" }}>c</span>
            <span style={{ color: "#4F46E5" }}>{"}"}</span>
          </span>
          <span style={{ ...MONO, fontSize: 14, color: "#0B0B0F" }}>Codiqo</span>
        </Link>

        <button
          type="button"
          aria-label="Settings"
          style={{ ...iconButtonStyle, marginLeft: "auto" }}
        >
          <Settings size={18} strokeWidth={1.8} />
        </button>
      </header>

      <MobileSidebar open={open} onClose={() => setOpen(false)}>
        <SidebarBody user={user} tracks={tracks} activePage={activePage} />
      </MobileSidebar>
    </>
  );
}

const iconButtonStyle: React.CSSProperties = {
  width: "var(--tap-target)",
  height: "var(--tap-target)",
  border: "1px solid rgba(11,11,15,0.08)",
  borderRadius: 10,
  background: "#fff",
  color: "#52525B",
  cursor: "pointer",
  display: "grid",
  placeItems: "center",
  flexShrink: 0,
  fontFamily: "inherit",
};
