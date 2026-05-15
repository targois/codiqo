"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getTrackData } from "@/features/lessons/api/lessonsApi"
import TrackPageContent from "@/features/lessons/components/TrackPageContent"
import { showErrorToast } from "@/shared/ui/toast"
import type { TrackData } from "@/features/lessons/types"

type Status = "loading" | "ready" | "error"

export default function TrackPythonPage() {
  const router = useRouter()
  const [status, setStatus] = useState<Status>("loading")
  const [data, setData] = useState<TrackData | null>(null)

  useEffect(() => {
    getTrackData("python")
      .then((d) => {
        setData(d)
        setStatus("ready")
      })
      .catch((err) => {
        showErrorToast(err, "Failed to load track data")
        setStatus("error")
      })
  }, [])

  if (status === "loading") {
    return (
      <div style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        background: "#FAFAF7",
      }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: 999,
          border: "3px solid rgba(79,70,229,0.15)",
          borderTopColor: "#4F46E5",
          animation: "spin 0.7s linear infinite",
        }} />
      </div>
    )
  }

  if (status === "error") {
    return (
      <div style={{
        display: "flex",
        minHeight: "100vh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        background: "#FAFAF7",
      }}>
        <p style={{ fontSize: 14, color: "#52525B" }}>
          Something went wrong loading the track.
        </p>
        <button
          onClick={() => router.push("/for-you")}
          style={{
            height: 40,
            padding: "0 20px",
            borderRadius: 10,
            border: "none",
            background: "#0B0B0F",
            color: "#fff",
            fontSize: 13,
            fontWeight: 500,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Back to dashboard
        </button>
      </div>
    )
  }

  return <TrackPageContent data={data!} />
}
