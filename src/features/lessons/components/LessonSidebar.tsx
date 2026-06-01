import type { LessonPageData } from "@/features/lessons/types"
import LessonSidebarBody from "./LessonSidebarBody"

interface Props {
  data: LessonPageData
}

// Desktop sidebar shell. Hidden below the `md` Tailwind breakpoint — on
// mobile, `LessonMobileNav` mounts the same `LessonSidebarBody` inside a
// drawer.
//
// NOTE: previously this had both `style={{ display: "flex" }}` AND
// `className="hidden md:flex"` — inline styles win over Tailwind classes,
// so the sidebar was visible on mobile despite the class. Display is now
// driven purely by the Tailwind class (`hidden md:flex`).
export default function LessonSidebar({ data }: Props) {
  return (
    <aside
      className="hidden md:flex"
      style={{
        background: "#fff",
        borderRight: "1px solid rgba(11,11,15,0.06)",
        flexDirection: "column",
        overflow: "hidden",
        width: 280,
        flexShrink: 0,
      }}
    >
      <LessonSidebarBody data={data} />
    </aside>
  )
}
