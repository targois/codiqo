"use client"

import { useState } from "react"

const MONO = { fontFamily: "var(--font-jetbrains, ui-monospace, monospace)" }

const KEYWORDS = new Set([
  "def", "if", "else", "elif", "for", "while", "return", "import", "from",
  "class", "True", "False", "None", "and", "or", "not", "in", "is", "pass",
  "break", "continue", "try", "except", "with", "as", "lambda", "del",
  "global", "raise", "yield", "assert",
])

const BUILTINS = new Set([
  "print", "len", "input", "type", "int", "float", "str", "bool", "range",
  "list", "dict", "set", "tuple", "sorted", "map", "filter", "open", "super",
  "round", "abs", "sum", "min", "max", "enumerate", "zip", "isinstance",
  "format", "repr", "any", "all",
])

type Token = { text: string; color: string }

function tokenizePython(code: string): Token[][] {
  const lines = code.split("\n")
  return lines.map((line) => tokenizeLine(line))
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = []
  let i = 0
  const len = line.length

  while (i < len) {
    // Comment: # not inside a string
    if (line[i] === "#") {
      tokens.push({ text: line.slice(i), color: "rgba(255,255,255,0.32)" })
      break
    }

    // String: single or double quoted
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i]
      let j = i + 1
      while (j < len) {
        if (line[j] === "\\" && j + 1 < len) {
          j += 2
          continue
        }
        if (line[j] === quote) {
          j++
          break
        }
        j++
      }
      tokens.push({ text: line.slice(i, j), color: "#FBBF24" })
      i = j
      continue
    }

    // Number: \b\d+\.?\d*
    if (/\d/.test(line[i])) {
      // check word boundary — previous char should not be alphanumeric/underscore
      const prevChar = i > 0 ? line[i - 1] : null
      const atWordBoundary = prevChar === null || /[^a-zA-Z0-9_]/.test(prevChar)
      if (atWordBoundary) {
        let j = i
        while (j < len && /\d/.test(line[j])) j++
        if (j < len && line[j] === ".") j++
        while (j < len && /\d/.test(line[j])) j++
        tokens.push({ text: line.slice(i, j), color: "#FB923C" })
        i = j
        continue
      }
    }

    // Identifier or keyword
    if (/[a-zA-Z_]/.test(line[i])) {
      let j = i
      while (j < len && /[a-zA-Z0-9_]/.test(line[j])) j++
      const word = line.slice(i, j)
      let color: string
      if (KEYWORDS.has(word)) {
        color = "#A5B4FC"
      } else if (BUILTINS.has(word)) {
        color = "#BEF264"
      } else {
        color = "rgba(255,255,255,0.88)"
      }
      tokens.push({ text: word, color })
      i = j
      continue
    }

    // Operators and punctuation (non-alphanumeric, non-whitespace, non-quote, non-hash)
    if (/[+\-*/%=<>!&|^~:.,;(){}\[\]]/.test(line[i])) {
      let j = i
      // Absorb contiguous operator chars
      while (j < len && /[+\-*/%=<>!&|^~:.,;(){}\[\]]/.test(line[j])) j++
      tokens.push({ text: line.slice(i, j), color: "rgba(255,255,255,0.55)" })
      i = j
      continue
    }

    // Whitespace — preserve as-is (no color token, just plain)
    if (/\s/.test(line[i])) {
      let j = i
      while (j < len && /\s/.test(line[j])) j++
      tokens.push({ text: line.slice(i, j), color: "rgba(255,255,255,0.88)" })
      i = j
      continue
    }

    // Fallback: any other char
    tokens.push({ text: line[i], color: "rgba(255,255,255,0.55)" })
    i++
  }

  return tokens
}

interface Props {
  language: "python"
  filename: string
  code: string
}

export default function CodeBlock({ filename, code }: Props) {
  const [copied, setCopied] = useState(false)
  const tokenizedLines = tokenizePython(code)

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div style={{
      background: "#0B0B0F",
      borderRadius: 16,
      overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.06)",
    }}>
      {/* Chrome bar */}
      <div style={{
        display: "flex",
        alignItems: "center",
        padding: "10px 16px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        gap: 8,
      }}>
        {/* Traffic lights */}
        <div style={{ display: "flex", gap: 6, marginRight: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#FF5F57", display: "block" }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#FEBC2E", display: "block" }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, background: "#28C840", display: "block" }} />
        </div>
        {/* Filename */}
        <span style={{
          ...MONO,
          fontSize: 12,
          color: "rgba(255,255,255,0.45)",
          flex: 1,
        }}>
          {filename}
        </span>
        {/* Copy button */}
        <button
          onClick={handleCopy}
          style={{
            ...MONO,
            fontSize: 11,
            color: copied ? "#BEF264" : "rgba(255,255,255,0.4)",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 6,
            padding: "3px 10px",
            cursor: "pointer",
            transition: "color 0.15s",
            fontFamily: "var(--font-jetbrains, ui-monospace, monospace)",
          }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code area */}
      <div style={{
        overflowX: "auto",
        padding: "18px 0 18px 0",
      }}>
        <table style={{
          borderCollapse: "collapse",
          width: "100%",
          ...MONO,
          fontSize: 13.5,
          lineHeight: 1.7,
        }}>
          <tbody>
            {tokenizedLines.map((lineTokens, lineIdx) => (
              <tr key={lineIdx}>
                {/* Line number */}
                <td style={{
                  userSelect: "none",
                  color: "rgba(255,255,255,0.2)",
                  textAlign: "right",
                  paddingRight: 20,
                  paddingLeft: 20,
                  minWidth: 48,
                  verticalAlign: "top",
                  fontSize: 12,
                }}>
                  {lineIdx + 1}
                </td>
                {/* Code */}
                <td style={{
                  paddingRight: 24,
                  whiteSpace: "pre",
                }}>
                  {lineTokens.length === 0 ? (
                    <span>&nbsp;</span>
                  ) : (
                    lineTokens.map((tok, tokIdx) => (
                      <span key={tokIdx} style={{ color: tok.color }}>
                        {tok.text}
                      </span>
                    ))
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
