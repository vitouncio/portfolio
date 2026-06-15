import { useRef } from "react"
import { motion, useInView, useScroll, useTransform } from "motion/react"
import type { MotionValue } from "motion/react"

const PULL_EASE = [0.16, 1, 0.3, 1] as const

/* ---------- WordsPullUp ---------- */
interface WordsPullUpProps {
  text: string
  className?: string
  wordClassName?: string
  showAsterisk?: boolean
  delayOffset?: number
}

export const WordsPullUp = ({
  text,
  className = "",
  wordClassName = "",
  showAsterisk = false,
  delayOffset = 0,
}: WordsPullUpProps) => {
  const words = text.split(" ")
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1
        return (
          <span key={`${word}-${i}`} className="relative inline-block">
            <motion.span
              className={`inline-block ${wordClassName}`}
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: delayOffset + i * 0.08,
                ease: PULL_EASE,
              }}
            >
              {word}
            </motion.span>
            {isLast && showAsterisk && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">
                *
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}

/* ---------- WordsPullUpMultiStyle ---------- */
interface Segment {
  text: string
  className?: string
}

interface MultiStyleProps {
  segments: Segment[]
  className?: string
  delayOffset?: number
}

export const WordsPullUpMultiStyle = ({
  segments,
  className = "",
  delayOffset = 0,
}: MultiStyleProps) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  const words: { word: string; className?: string }[] = []
  segments.forEach((segment) => {
    segment.text
      .split(" ")
      .filter(Boolean)
      .forEach((word) => words.push({ word, className: segment.className }))
  })

  return (
    <span
      ref={ref}
      className={`inline-flex flex-wrap justify-center gap-x-[0.25em] ${className}`}
    >
      {words.map((item, i) => (
        <span key={`${item.word}-${i}`} className="inline-block">
          <motion.span
            className={`inline-block ${item.className ?? ""}`}
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 0.6,
              delay: delayOffset + i * 0.08,
              ease: PULL_EASE,
            }}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ---------- ScrollRevealText (per-character scroll-linked opacity) ---------- */
const AnimatedLetter = ({
  char,
  index,
  total,
  progress,
}: {
  char: string
  index: number
  total: number
  progress: MotionValue<number>
}) => {
  const charProgress = index / total
  const opacity = useTransform(
    progress,
    [charProgress - 0.1, charProgress + 0.05],
    [0.2, 1]
  )
  return (
    <motion.span style={{ opacity }} className="inline">
      {char === " " ? " " : char}
    </motion.span>
  )
}

interface ScrollRevealProps {
  text: string
  className?: string
}

export const ScrollRevealText = ({ text, className = "" }: ScrollRevealProps) => {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  })
  const chars = text.split("")

  return (
    <p ref={ref} className={className}>
      {chars.map((char, i) => (
        <AnimatedLetter
          key={i}
          char={char}
          index={i}
          total={chars.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  )
}
