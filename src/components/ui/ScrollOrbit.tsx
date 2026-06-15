import { useRef } from "react"
import type { ReactNode } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react"

export interface OrbitLogo {
  src: string
  alt: string
}

interface OrbitItemProps {
  progress: MotionValue<number>
  angle: number
  radius: number
  direction: number
  itemSize: number
  reduce: boolean
  children: ReactNode
}

/**
 * One satellite on the orbit. Its position is derived from the section's
 * scroll progress: items start near the center and expand outward into a
 * ring while the whole ring rotates a full turn — the ScrollOrbitX model.
 */
const OrbitItem = ({
  progress,
  angle,
  radius,
  direction,
  itemSize,
  reduce,
  children,
}: OrbitItemProps) => {
  const x = useTransform(progress, (p) => {
    const t = reduce ? 1 : p
    const r = radius * (0.18 + 0.82 * t)
    const rot = direction * t * Math.PI * 2
    return r * Math.cos(angle + rot)
  })
  const y = useTransform(progress, (p) => {
    const t = reduce ? 1 : p
    const r = radius * (0.18 + 0.82 * t)
    const rot = direction * t * Math.PI * 2
    return r * Math.sin(angle + rot)
  })
  const scale = useTransform(progress, [0, 0.35], reduce ? [1, 1] : [0.4, 1])
  const opacity = useTransform(progress, [0, 0.25], reduce ? [1, 1] : [0, 1])

  return (
    <motion.div
      style={{ x, y, scale, opacity, width: itemSize, height: itemSize }}
      className="absolute flex items-center justify-center rounded-2xl border border-[rgba(225,224,204,0.12)] bg-[rgba(225,224,204,0.05)] backdrop-blur-md"
    >
      {children}
    </motion.div>
  )
}

interface ScrollOrbitProps {
  items: OrbitLogo[]
  className?: string
  centerLabel?: string
  innerRadius?: number
  outerRadius?: number
  itemSize?: number
}

export const ScrollOrbit = ({
  items,
  className,
  centerLabel = "stack",
  innerRadius = 78,
  outerRadius = 142,
  itemSize = 52,
}: ScrollOrbitProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  })

  const half = Math.ceil(items.length / 2)
  const inner = items.slice(0, half)
  const outer = items.slice(half)

  // Ring guides fade/scale in as the orbit expands.
  const ringOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.5],
    reduce ? [0.5, 0.5] : [0, 0.5]
  )
  const ringScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [0.4, 1]
  )
  const labelOpacity = useTransform(
    scrollYProgress,
    [0, 0.3],
    reduce ? [1, 1] : [0, 1]
  )

  return (
    <div
      ref={ref}
      className={
        "relative flex aspect-square w-full max-w-sm items-center justify-center " +
        (className ?? "")
      }
    >
      {/* Ring guides */}
      <motion.span
        style={{
          opacity: ringOpacity,
          scale: ringScale,
          width: outerRadius * 2,
          height: outerRadius * 2,
        }}
        className="pointer-events-none absolute rounded-full border border-[rgba(225,224,204,0.10)]"
      />
      <motion.span
        style={{
          opacity: ringOpacity,
          scale: ringScale,
          width: innerRadius * 2,
          height: innerRadius * 2,
        }}
        className="pointer-events-none absolute rounded-full border border-[rgba(225,224,204,0.08)]"
      />

      {/* Center label */}
      <motion.span
        style={{ opacity: labelOpacity }}
        className="pointer-events-none absolute text-[10px] uppercase tracking-[0.45em] text-muted-foreground"
      >
        {centerLabel}
      </motion.span>

      {/* Satellites */}
      {inner.map((logo, i) => (
        <OrbitItem
          key={logo.alt}
          progress={scrollYProgress}
          angle={(i / inner.length) * Math.PI * 2}
          radius={innerRadius}
          direction={1}
          itemSize={itemSize}
          reduce={reduce}
        >
          <img
            src={logo.src}
            alt={logo.alt}
            loading="lazy"
            className="h-1/2 w-1/2 object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)]"
          />
        </OrbitItem>
      ))}
      {outer.map((logo, i) => (
        <OrbitItem
          key={logo.alt}
          progress={scrollYProgress}
          angle={(i / outer.length) * Math.PI * 2 + Math.PI / outer.length}
          radius={outerRadius}
          direction={-1}
          itemSize={itemSize}
          reduce={reduce}
        >
          <img
            src={logo.src}
            alt={logo.alt}
            loading="lazy"
            className="h-1/2 w-1/2 object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.6)]"
          />
        </OrbitItem>
      ))}
    </div>
  )
}
