import type { ForYouUser, TrackProgress } from "@/features/for-you/types";
import SidebarBody from "./SidebarBody";

// Re-exported so pages that currently import LANG_META from here keep working.
export { LANG_META } from "./SidebarBody";

interface Props {
  user: ForYouUser;
  tracks: TrackProgress[];
  activePage?: string;
}

// Desktop sidebar shell. Hidden below the `md` Tailwind breakpoint — on
// mobile, `MobileNav` mounts the same `SidebarBody` inside a drawer.
export default function ForYouSidebar({ user, tracks, activePage = "home" }: Props) {
  return (
    <aside
      className="hidden md:flex"
      style={{
        background: "#fff",
        borderRight: "1px solid rgba(11,11,15,0.06)",
        flexDirection: "column",
        overflow: "hidden",
        width: 260,
        flexShrink: 0,
      }}
    >
      <SidebarBody user={user} tracks={tracks} activePage={activePage} />
    </aside>
  );
}
