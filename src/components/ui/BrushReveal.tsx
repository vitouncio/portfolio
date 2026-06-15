import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"

/*
 * Image reveal with feathered, boundary-less edges.
 *
 * Renders a real <img>, so the photo ALWAYS shows. (A WebGL <canvas> silently
 * blanks where WebGL / hardware acceleration is unavailable — which is why the
 * photo was not appearing.) A radial CSS mask fades the photo out before it
 * reaches any edge, so the rectangular boundary is never visible. The reveal is
 * scroll-driven (Motion useScroll): the photo fades/settles in on scroll.
 *
 * NOTE: keep this <img> implementation — reverting to the WebGL version makes
 * the image disappear again on browsers without working WebGL.
 */

const EDGE_MASK =
  "radial-gradient(ellipse 72% 82% at 50% 45%, #000 44%, rgba(0,0,0,0) 100%)"

const maskStyle = {
  WebkitMaskImage: EDGE_MASK,
  maskImage: EDGE_MASK,
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
} as const

interface BrushRevealProps {
  src: string
  alt: string
  /** Mirror the image horizontally. */
  flip?: boolean
  className?: string
  objectPosition?: string
}

export const BrushReveal = ({
  src,
  alt,
  flip = false,
  className,
  objectPosition = "center",
}: BrushRevealProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  })
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.6],
    reduce ? [1, 1] : [0, 1]
  )
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [1.12, 1]
  )

  return (
    <div ref={ref} className={className} role="img" aria-label={alt}>
      <motion.div
        style={{ ...maskStyle, opacity, scale }}
        className="h-full w-full"
      >
        <img
          src={src}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
          style={{ objectPosition, transform: flip ? "scaleX(-1)" : undefined }}
        />
      </motion.div>
    </div>
  )
}
