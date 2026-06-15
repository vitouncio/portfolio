import { useEffect } from "react"

/**
 * Smooth, weighted page scrolling — a port of the Framer "SexyScroll" component
 * (Portfolio preset). Wheel / keyboard / touch input is intercepted and the page
 * is eased toward a target with a critically-damped spring (Unity SmoothDamp),
 * giving velvety start/stop motion. Honors prefers-reduced-motion. Renders
 * nothing. The core logic is plain React + DOM (no Framer runtime).
 */

/** Critically damped spring (Unity-like SmoothDamp). */
function smoothDamp(
  current: number,
  target: number,
  velocity: number,
  smoothTime: number,
  maxSpeed: number,
  deltaTime: number
): [number, number] {
  const EPS = 1e-4
  smoothTime = Math.max(EPS, smoothTime)
  const maxChange = maxSpeed * smoothTime
  let delta = target - current
  const originalTarget = target
  if (Math.abs(delta) > maxChange) {
    target = current + Math.sign(delta) * maxChange
  }
  const omega = 2 / smoothTime
  const x = omega * deltaTime
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x)
  const change = current - target
  const temp = (velocity + omega * change) * deltaTime
  let newVelocity = (velocity - omega * temp) * exp
  let newValue = target + (change + temp) * exp
  const origToCurrent = originalTarget - current
  const newToOrig = newValue - originalTarget
  if (origToCurrent > 0 === newToOrig > 0) {
    newValue = originalTarget
    newVelocity = 0
  }
  return [newValue, newVelocity]
}

interface SexyScrollProps {
  enabled?: boolean
  smoothTime?: number
  maxSpeed?: number
  keyboardLines?: number
  pageJumpRatio?: number
  touch?: boolean
  clamp?: boolean
  respectReduceMotion?: boolean
}

export const SexyScroll = ({
  enabled = true,
  smoothTime = 0.6,
  maxSpeed = 4500,
  keyboardLines = 1,
  pageJumpRatio = 0.9,
  touch = false,
  clamp = true,
  respectReduceMotion = true,
}: SexyScrollProps) => {
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return

    const prefersReduced =
      typeof matchMedia !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches
    if (respectReduceMotion && prefersReduced) return

    let y = window.scrollY
    let v = 0
    let target = window.scrollY
    let raf: number | null = null
    let lastTs: number | null = null

    const clampDoc = (value: number) => {
      if (!clamp) return value
      const max = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      )
      return Math.min(Math.max(0, value), max)
    }

    const loop = (ts: number) => {
      if (lastTs == null) lastTs = ts
      const dt = Math.max(0.001, Math.min(0.033, (ts - lastTs) / 1000))
      lastTs = ts
      const tgt = clampDoc(target)
      const [ny, nv] = smoothDamp(y, tgt, v, smoothTime, maxSpeed, dt)
      y = ny
      v = nv
      window.scrollTo(0, y)
      if (Math.abs(y - tgt) < 0.2 && Math.abs(v) < 2) {
        y = tgt
        v = 0
        window.scrollTo(0, tgt)
        raf = null
        lastTs = null
        return
      }
      raf = requestAnimationFrame(loop)
    }

    const ensureLoop = () => {
      if (raf == null) {
        y = window.scrollY
        lastTs = null
        raf = requestAnimationFrame(loop)
      }
    }

    const nudge = (deltaY: number) => {
      target = clampDoc(target + deltaY)
      ensureLoop()
    }

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      const factor =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1
      nudge(e.deltaY * factor)
    }

    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.isContentEditable)
      )
        return
      const line = 48 * keyboardLines
      const page = window.innerHeight * pageJumpRatio
      switch (e.code) {
        case "ArrowDown":
          e.preventDefault()
          nudge(line)
          break
        case "ArrowUp":
          e.preventDefault()
          nudge(-line)
          break
        case "PageDown":
        case "Space":
          e.preventDefault()
          nudge(page)
          break
        case "PageUp":
          e.preventDefault()
          nudge(-page)
          break
      }
    }

    let lastTouchY = 0
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      const ty = e.touches[0].clientY
      const dy = lastTouchY ? lastTouchY - ty : 0
      lastTouchY = ty
      if (Math.abs(dy) > 0) {
        e.preventDefault()
        nudge(dy)
      }
    }
    const onTouchEnd = () => {
      lastTouchY = 0
    }

    // Keep state synced with external scroll (anchor jumps, scrollbar drags).
    const onScroll = () => {
      if (raf == null) {
        y = window.scrollY
        target = window.scrollY
      }
    }

    window.addEventListener("wheel", onWheel, { passive: false })
    window.addEventListener("keydown", onKey, { passive: false })
    window.addEventListener("scroll", onScroll, { passive: true })
    if (touch) {
      window.addEventListener("touchmove", onTouchMove, { passive: false })
      window.addEventListener("touchend", onTouchEnd, { passive: true })
    }

    return () => {
      if (raf != null) cancelAnimationFrame(raf)
      window.removeEventListener("wheel", onWheel)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("touchmove", onTouchMove)
      window.removeEventListener("touchend", onTouchEnd)
    }
  }, [
    enabled,
    smoothTime,
    maxSpeed,
    keyboardLines,
    pageJumpRatio,
    touch,
    clamp,
    respectReduceMotion,
  ])

  return null
}
