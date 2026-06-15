import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"
import { Minus, Square, X } from "lucide-react"

import profilePhoto from "@/assets/about/eu.jpeg"

const CREAM = "#e1e0cc"
const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

const FIELDS: { label: string; value: string }[] = [
  { label: "Name", value: "Vitor Pereira de Oliveira" },
  { label: "Role", value: "Eng. Software Full Stack" },
  { label: "Local", value: "Viçosa, MG" },
  { label: "Foco", value: "Fintech & Agtech" },
]

const EXPERIENCE: { role: string; org: string; period: string }[] = [
  { role: "Eng. Software Full Stack", org: "Bioma Investimentos", period: "2025 — Atual" },
  { role: "Full Stack & Líder", org: "Sollo Investimentos", period: "2024 — 2025" },
  { role: "Monitor Escolar", org: "EM Pró-Infância", period: "2021 — 2022" },
]

const FOOTER_TEXT =
  "QUER ESSE DEV NO SEU PRÓXIMO PROJETO?\nA RESPOSTA É SIM."

// Scramble timing: each line starts a touch after the previous (cascade),
// then the footer types out once every line has decoded.
const SCRAMBLE_MS = 1100
const FIELD_STAGGER = 110
const ROW_STAGGER = 130
const FOOTER_DELAY =
  FIELDS.length * FIELD_STAGGER + EXPERIENCE.length * ROW_STAGGER + SCRAMBLE_MS + 200

interface TerminalResumeProps {
  className?: string
}

export const TerminalResume = ({ className }: TerminalResumeProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const reduce = useReducedMotion() ?? false
  const run = inView

  const [footerStart, setFooterStart] = useState(false)
  useEffect(() => {
    if (reduce) {
      setFooterStart(true)
      return
    }
    if (!run) return
    const id = setTimeout(() => setFooterStart(true), FOOTER_DELAY)
    return () => clearTimeout(id)
  }, [run, reduce])

  return (
    <div
      ref={ref}
      className={
        "w-full select-none overflow-hidden border-2 bg-black font-mono text-[#e1e0cc] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] " +
        (className ?? "")
      }
      style={{ borderColor: CREAM }}
    >
      {/* Title bar */}
      <div
        className="flex items-center justify-between border-b-2 px-2 py-1.5"
        style={{ borderColor: CREAM }}
      >
        <div className="flex items-center gap-2">
          <span
            className="flex h-6 items-center justify-center px-1.5 text-sm font-bold text-black"
            style={{ backgroundColor: CREAM }}
            aria-hidden
          >
            {">_"}
          </span>
          <span className="text-xs tracking-[0.3em] sm:text-sm">
            /RETRO RESUME
          </span>
          <span className="terminal-cursor text-sm leading-none">█</span>
        </div>
        <div className="flex items-center gap-1" aria-hidden>
          <span className="flex h-6 w-6 items-end justify-center pb-1">
            <Minus className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="flex h-6 w-6 items-center justify-center">
            <Square className="h-3.5 w-3.5" strokeWidth={2.5} />
          </span>
          <span
            className="flex h-6 w-6 items-center justify-center text-black"
            style={{ backgroundColor: CREAM }}
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
          </span>
        </div>
      </div>

      <div className="space-y-3 p-3">
        {/* Profile block */}
        <div className="flex gap-3 border-2 p-3" style={{ borderColor: CREAM }}>
          <div
            className="relative h-28 w-24 shrink-0 overflow-hidden border"
            style={{ borderColor: CREAM }}
          >
            <img
              src={profilePhoto}
              alt="Vitor Pereira"
              loading="lazy"
              className="h-full w-full object-cover contrast-[1.5] grayscale"
            />
            <span className="dither-overlay pointer-events-none absolute inset-0" />
          </div>
          <dl className="min-w-0 space-y-1 text-[13px] leading-snug sm:text-sm">
            {FIELDS.map((f, i) => (
              <div key={f.label} className="flex gap-2">
                <dt className="text-[#e1e0cc]/60">{f.label}:</dt>
                <dd className="min-w-0 truncate">
                  <Scramble
                    text={f.value}
                    run={run}
                    delay={i * FIELD_STAGGER}
                    reduce={reduce}
                  />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Work experience table */}
        <div className="border-2" style={{ borderColor: CREAM }}>
          <div
            className="py-1 text-center text-[11px] font-bold tracking-[0.35em] text-black"
            style={{ backgroundColor: CREAM }}
          >
            WORK EXPERIENCE
          </div>
          {EXPERIENCE.map((row, i) => {
            const delay = FIELDS.length * FIELD_STAGGER + i * ROW_STAGGER
            return (
              <div
                key={row.org}
                className="flex items-start justify-between gap-4 border-t-2 px-3 py-2 text-[13px] sm:text-sm"
                style={{ borderColor: CREAM }}
              >
                <span className="min-w-0">
                  <Scramble text={row.role} run={run} delay={delay} reduce={reduce} />
                </span>
                <span className="shrink-0 text-right leading-snug">
                  <Scramble text={row.org} run={run} delay={delay} reduce={reduce} />
                  <br />
                  <span className="text-[#e1e0cc]/60">
                    <Scramble
                      text={row.period}
                      run={run}
                      delay={delay}
                      reduce={reduce}
                    />
                  </span>
                </span>
              </div>
            )
          })}
          {/* Footer CTA — typewriter after the scramble finishes */}
          <div
            className="flex min-h-[3.25em] items-center justify-center whitespace-pre-line border-t-2 px-3 py-2 text-center text-[11px] leading-relaxed tracking-[0.15em]"
            style={{ borderColor: CREAM }}
          >
            <Typewriter text={FOOTER_TEXT} run={footerStart} reduce={reduce} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Scramble (decode left-to-right) ---------- */
const randomChar = () =>
  SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]

const scrambleWhole = (text: string) =>
  text
    .split("")
    .map((ch) => (ch === " " ? " " : randomChar()))
    .join("")

const revealUpTo = (text: string, count: number) =>
  text
    .split("")
    .map((ch, i) => (ch === " " ? " " : i < count ? ch : randomChar()))
    .join("")

const Scramble = ({
  text,
  run,
  delay = 0,
  duration = SCRAMBLE_MS,
  reduce,
}: {
  text: string
  run: boolean
  delay?: number
  duration?: number
  reduce: boolean
}) => {
  const [out, setOut] = useState(reduce ? text : "")

  useEffect(() => {
    if (reduce) {
      setOut(text)
      return
    }
    if (!run) {
      setOut("")
      return
    }
    let raf = 0
    let startTs = 0
    const tick = (ts: number) => {
      if (!startTs) startTs = ts
      const elapsed = ts - startTs - delay
      if (elapsed < 0) {
        setOut(scrambleWhole(text))
        raf = requestAnimationFrame(tick)
        return
      }
      const progress = Math.min(elapsed / duration, 1)
      const revealed = Math.floor(progress * text.length)
      setOut(revealUpTo(text, revealed))
      if (progress < 1) raf = requestAnimationFrame(tick)
      else setOut(text)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, text, delay, duration, reduce])

  return <span>{out || " "}</span>
}

/* ---------- Typewriter ---------- */
const Typewriter = ({
  text,
  run,
  reduce,
}: {
  text: string
  run: boolean
  reduce: boolean
}) => {
  const [shown, setShown] = useState(reduce ? text : "")

  useEffect(() => {
    if (reduce) {
      setShown(text)
      return
    }
    if (!run) {
      setShown("")
      return
    }
    let i = 0
    let id: ReturnType<typeof setTimeout>
    const step = () => {
      i += 1
      setShown(text.slice(0, i))
      if (i < text.length) id = setTimeout(step, 30 + Math.random() * 50)
    }
    id = setTimeout(step, 30)
    return () => clearTimeout(id)
  }, [run, text, reduce])

  return (
    <span>
      {shown}
      <span className="terminal-cursor ml-0.5 inline-block">█</span>
    </span>
  )
}
