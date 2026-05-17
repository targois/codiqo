"use client"

import { useCallback, useRef } from "react"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

interface Props {
  code: string
  onChange: (next: string) => void
  filename: string
  disabled?: boolean
  /** Approximate number of visible lines. The textarea grows to fit content. */
  minLines?: number
}

// Editable code area wrapped in the same dark macOS-style frame the rest of
// the product uses (matches `CodeBlock`). A plain textarea — no Monaco, no
// CodeMirror — but with the affordances developers expect: tab inserts
// spaces instead of moving focus, Shift+Tab outdents the current
// selection, and the height grows with content.
export default function ChallengeEditor({
  code,
  onChange,
  filename,
  disabled,
  minLines = 8,
}: Props) {
  const ref = useRef<HTMLTextAreaElement>(null)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value)
    },
    [onChange],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const target = e.currentTarget
      const { selectionStart: start, selectionEnd: end, value } = target

      if (e.key === "Tab") {
        e.preventDefault()
        const isShift = e.shiftKey
        const selectionSpansLines = start !== end && value.slice(start, end).includes("\n")

        if (isShift || selectionSpansLines) {
          // Indent / outdent every line touched by the selection.
          const lineStart = value.lastIndexOf("\n", Math.max(0, start - 1)) + 1
          const before = value.slice(0, lineStart)
          const region = value.slice(lineStart, end)
          const after = value.slice(end)

          const transformed = isShift
            ? region.replace(/^( {1,4}|\t)/gm, "")
            : region.replace(/^/gm, "    ")

          const next = before + transformed + after
          onChange(next)
          requestAnimationFrame(() => {
            const delta = transformed.length - region.length
            target.selectionStart = lineStart
            target.selectionEnd = end + delta
          })
          return
        }

        // Plain Tab inside a single line → insert four spaces at the caret.
        const next = value.slice(0, start) + "    " + value.slice(end)
        onChange(next)
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = start + 4
        })
        return
      }

      // Auto-indent on Enter: copy leading whitespace from the current line,
      // plus an extra level if the line ended with `:` (Python block opener).
      if (e.key === "Enter") {
        const lineStart = value.lastIndexOf("\n", Math.max(0, start - 1)) + 1
        const currentLine = value.slice(lineStart, start)
        const indent = currentLine.match(/^[ \t]*/)?.[0] ?? ""
        const extra = currentLine.trimEnd().endsWith(":") ? "    " : ""
        const insert = "\n" + indent + extra
        if (insert === "\n") return // Let the default behaviour run.
        e.preventDefault()
        const next = value.slice(0, start) + insert + value.slice(end)
        onChange(next)
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = start + insert.length
        })
      }
    },
    [onChange],
  )

  const lineCount = Math.max(minLines, code.split("\n").length)

  return (
    <div
      style={{
        background: "#0B0B0F",
        borderRadius: 16,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* macOS chrome — matches CodeBlock so the page reads as one product */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", gap: 6, marginRight: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#FF5F57", display: "block" }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#FEBC2E", display: "block" }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#28C840", display: "block" }} />
        </div>
        <span
          style={{
            ...MONO,
            fontSize: 12,
            color: "rgba(255,255,255,0.45)",
            flex: 1,
          }}
        >
          {filename}
        </span>
        <span
          style={{
            ...MONO,
            fontSize: 10.5,
            color: "rgba(190,242,100,0.7)",
            background: "rgba(190,242,100,0.08)",
            border: "1px solid rgba(190,242,100,0.15)",
            borderRadius: 6,
            padding: "2px 8px",
            letterSpacing: "0.04em",
          }}
        >
          EDIT
        </span>
      </div>

      {/* Editor surface — line numbers on the left, textarea on the right. */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          alignItems: "stretch",
          padding: "16px 0",
        }}
      >
        <div
          aria-hidden
          style={{
            ...MONO,
            userSelect: "none",
            color: "rgba(255,255,255,0.18)",
            fontSize: 12,
            textAlign: "right",
            paddingRight: 16,
            paddingLeft: 20,
            lineHeight: "1.7",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <span key={i}>{i + 1}</span>
          ))}
        </div>
        <textarea
          ref={ref}
          value={code}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          disabled={disabled}
          rows={lineCount}
          style={{
            ...MONO,
            display: "block",
            width: "100%",
            minHeight: "auto",
            resize: "none",
            background: "transparent",
            color: "rgba(255,255,255,0.92)",
            caretColor: "#BEF264",
            border: "none",
            outline: "none",
            paddingRight: 24,
            paddingLeft: 0,
            fontSize: 13.5,
            lineHeight: "1.7",
            tabSize: 4,
            whiteSpace: "pre",
            overflow: "hidden",
            opacity: disabled ? 0.6 : 1,
          }}
        />
      </div>
    </div>
  )
}
