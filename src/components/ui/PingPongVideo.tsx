import { useEffect, useRef } from "react"
import type { VideoHTMLAttributes } from "react"

interface PingPongVideoProps
  extends Omit<VideoHTMLAttributes<HTMLVideoElement>, "src" | "loop"> {
  src: string
  /** How fast the clip rewinds, relative to its forward speed. */
  reverseSpeed?: number
}

/**
 * Background video that plays forward, then rewinds smoothly, then forward
 * again — a seamless "ping-pong" loop with no hard cut at the loop boundary.
 *
 * Forward playback is native. The rewind is driven by requestAnimationFrame
 * (browsers do not support a negative playbackRate). We flip to reverse a hair
 * BEFORE the clip ends so the element never enters the `ended` state — once a
 * video has ended, seeking backwards leaves the last frame frozen on screen.
 * Users with prefers-reduced-motion get a plain native loop instead.
 */
export const PingPongVideo = ({
  src,
  reverseSpeed = 1,
  className,
  ...props
}: PingPongVideoProps) => {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    video.muted = true

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    if (prefersReduced) {
      video.loop = true
      video.play().catch(() => {})
      return
    }

    // 1 = playing forward natively, -1 = rewinding via rAF.
    let dir = 1
    let lastTs = 0
    let raf = 0
    // Switch points kept away from the absolute edges so we never hit `ended`.
    const HEAD = 0.05

    const loop = (ts: number) => {
      const duration = video.duration
      if (!duration || Number.isNaN(duration)) {
        raf = requestAnimationFrame(loop)
        return
      }
      const tail = Math.min(0.15, duration * 0.04)
      const dt = lastTs ? (ts - lastTs) / 1000 : 0
      lastTs = ts

      if (dir === 1) {
        if (video.currentTime >= duration - tail) {
          dir = -1
          video.pause()
        }
      } else {
        const next = video.currentTime - dt * reverseSpeed
        if (next <= HEAD) {
          video.currentTime = 0
          dir = 1
          lastTs = 0
          video.play().catch(() => {})
        } else {
          video.currentTime = next
        }
      }
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      video.play().catch(() => {})
      lastTs = 0
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(loop)
    }

    if (video.readyState >= 1) {
      start()
    } else {
      video.addEventListener("loadedmetadata", start, { once: true })
    }

    return () => {
      cancelAnimationFrame(raf)
      video.removeEventListener("loadedmetadata", start)
    }
  }, [src, reverseSpeed])

  return (
    <video
      ref={ref}
      className={className}
      autoPlay
      muted
      playsInline
      preload="auto"
      {...props}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}
