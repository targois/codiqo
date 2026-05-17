"use client"

import { use, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import ChallengePageContent from "@/features/challenges/components/ChallengePageContent"
import { loadChallenge } from "@/content/daily-challenges/registry"
import type { DailyChallenge } from "@/content/daily-challenges/types"

type Status = "loading" | "ready" | "missing"

export default function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const [status, setStatus] = useState<Status>("loading")
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null)

  useEffect(() => {
    let cancelled = false
    loadChallenge(id).then((c) => {
      if (cancelled) return
      if (!c) {
        setStatus("missing")
        return
      }
      setChallenge(c)
      setStatus("ready")
    })
    return () => {
      cancelled = true
    }
  }, [id])

  if (status === "loading") {
    return (
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          background: "#FAFAF7",
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            border: "3px solid rgba(190,242,100,0.2)",
            borderTopColor: "#BEF264",
            animation: "spin 0.7s linear infinite",
          }}
        />
      </div>
    )
  }

  if (status === "missing") {
    return (
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          background: "#FAFAF7",
        }}
      >
        <p style={{ fontSize: 14, color: "#52525B" }}>That challenge isn&apos;t available.</p>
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

  // `key` forces a fresh mount (resetting editor state) if the user
  // navigates directly between two challenges within the SPA.
  return <ChallengePageContent key={challenge!.id} challenge={challenge!} />
}
