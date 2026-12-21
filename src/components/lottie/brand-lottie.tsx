"use client"

import * as React from "react"
import { useLottie } from "lottie-react"

import { cn, cssColorToRgba, readCssVar } from "@/lib/utils"
import { usePrefersReducedMotion } from "@/lib/motion"
import brandLoader from "@/components/lottie/assets/brand-loader.json"
import actionSuccess from "@/components/lottie/assets/action-success.json"
import emptyState from "@/components/lottie/assets/empty-state.json"
import aiProcessing from "@/components/lottie/assets/ai-processing.json"

export const lottieAssets = {
  "brand-loader": brandLoader,
  "action-success": actionSuccess,
  "empty-state": emptyState,
  "ai-processing": aiProcessing,
} as const

export type BrandLottieName = keyof typeof lottieAssets

/** Frame shown when motion is reduced (a meaningful still, not frame 0 by default). */
const POSTER_FRAME: Record<BrandLottieName, number | "last"> = {
  "brand-loader": 40, // layer lifted — the resting brand mark
  "action-success": "last", // completed check
  "empty-state": 0,
  "ai-processing": 30, // wave mid-crest
}

export type BrandLottieHandle = {
  play: () => void
  pause: () => void
  stop: () => void
  replay: () => void
  setSpeed: (speed: number) => void
  goToAndStop: (frame: number) => void
}

export type BrandLottieProps = {
  /** A bundled brand asset… */
  name?: BrandLottieName
  /** …or any Lottie JSON. Fills/strokes named `color:<token>` are bound to `--<token>`. */
  animationData?: unknown
  loop?: boolean | number
  autoplay?: boolean
  /** Paused until hovered/focused; plays from the start on each enter. */
  playOnHover?: boolean
  /** Plays only while on screen. `{ once: true }` keeps it going after first reveal. */
  playOnView?: boolean | { threshold?: number; once?: boolean }
  speed?: number
  /** Rebind `color:<token>` layers to live CSS variables (re-runs on theme change). */
  bindColors?: boolean
  /** Override token → CSS colour (e.g. { primary: "var(--success)" }). */
  colorOverrides?: Record<string, string>
  /** Rendered instead of the player when motion is reduced, or if the data fails. */
  fallback?: React.ReactNode
  /** Frame to freeze on under reduced motion (defaults to a curated poster frame). */
  reducedMotionFrame?: number | "first" | "last"
  /** Force the reduced-motion still (e.g. for docs). */
  forceReducedMotion?: boolean
  onComplete?: () => void
  className?: string
  style?: React.CSSProperties
  "aria-label"?: string
  "aria-hidden"?: boolean
}

type LottieShape = { ty?: string; nm?: string; it?: LottieShape[]; c?: { a: number; k: unknown } }
type LottieLayer = { shapes?: LottieShape[] }
type LottieDoc = { layers?: LottieLayer[]; op?: number }

/** Deep-clone and recolour every `color:<token>` fill/stroke from CSS variables. */
function bindTokenColors(data: unknown, overrides?: Record<string, string>): unknown {
  if (typeof document === "undefined") return data
  const doc = structuredClone(data) as LottieDoc
  const cache = new Map<string, number[]>()
  const resolve = (token: string) => {
    if (cache.has(token)) return cache.get(token)!
    const source = overrides?.[token] ?? readCssVar(`--${token}`)
    let rgba: number[] | null = null
    if (source) {
      // var(--x) overrides are resolved through a throwaway element.
      if (source.startsWith("var(")) {
        const probe = document.createElement("span")
        probe.style.color = source
        document.body.appendChild(probe)
        rgba = cssColorToRgba(getComputedStyle(probe).color)
        probe.remove()
      } else {
        rgba = cssColorToRgba(source)
      }
    }
    if (rgba) cache.set(token, rgba)
    return rgba
  }
  const walk = (shapes?: LottieShape[]) => {
    shapes?.forEach((s) => {
      if ((s.ty === "fl" || s.ty === "st") && s.nm?.startsWith("color:") && s.c && s.c.a === 0) {
        const rgba = resolve(s.nm.slice(6))
        if (rgba) s.c.k = [rgba[0], rgba[1], rgba[2], 1]
      }
      if (s.it) walk(s.it)
    })
  }
  doc.layers?.forEach((l) => walk(l.shapes))
  return doc
}

/** Re-render when <html> class/style changes (theme toggles, custom properties). */
function useThemeVersion() {
  const [v, setV] = React.useState(0)
  React.useEffect(() => {
    const mo = new MutationObserver(() => setV((x) => x + 1))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style", "data-theme"] })
    return () => mo.disconnect()
  }, [])
  return v
}

export const BrandLottie = React.forwardRef<BrandLottieHandle, BrandLottieProps>(function BrandLottie(
  {
    name,
    animationData,
    loop = true,
    autoplay = true,
    playOnHover = false,
    playOnView = false,
    speed = 1,
    bindColors = true,
    colorOverrides,
    fallback,
    reducedMotionFrame,
    forceReducedMotion = false,
    onComplete,
    className,
    style,
    "aria-label": ariaLabel,
    "aria-hidden": ariaHidden,
  },
  ref
) {
  const systemReduced = usePrefersReducedMotion()
  const reduced = forceReducedMotion || systemReduced
  const themeVersion = useThemeVersion()
  const containerRef = React.useRef<HTMLDivElement>(null)
  const lottieRef = React.useRef<ReturnType<typeof useLottie> | null>(null)
  const lastFrame = React.useRef(0)
  const [failed, setFailed] = React.useState(false)
  const revealed = React.useRef(false)

  const source = animationData ?? (name ? lottieAssets[name] : undefined)
  const overridesKey = JSON.stringify(colorOverrides ?? {})
  const data = React.useMemo(
    () => (source && bindColors ? bindTokenColors(source, colorOverrides) : source),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [source, bindColors, themeVersion, overridesKey]
  )

  const totalFrames = (source as LottieDoc | undefined)?.op ?? 0
  const posterFrame = (() => {
    const pick = reducedMotionFrame ?? (name ? POSTER_FRAME[name] : "first")
    if (pick === "first") return 0
    if (pick === "last") return Math.max(0, totalFrames - 1)
    return pick
  })()

  const gated = playOnHover || Boolean(playOnView)
  const shouldAutoplay = autoplay && !reduced && !gated

  React.useImperativeHandle(
    ref,
    () => ({
      play: () => !reduced && lottieRef.current?.play(),
      pause: () => lottieRef.current?.pause(),
      stop: () => lottieRef.current?.stop(),
      replay: () => {
        if (reduced) return lottieRef.current?.goToAndStop(posterFrame, true)
        lottieRef.current?.goToAndPlay(0, true)
      },
      setSpeed: (s: number) => lottieRef.current?.setSpeed(s),
      goToAndStop: (f: number) => lottieRef.current?.goToAndStop(f, true),
    }),
    [reduced, posterFrame]
  )

  // Speed changes apply live.
  React.useEffect(() => {
    lottieRef.current?.setSpeed(speed)
  }, [speed])

  // Reduced motion toggled at runtime: freeze on the poster frame / resume.
  React.useEffect(() => {
    const api = lottieRef.current
    if (!api) return
    if (reduced) api.goToAndStop(posterFrame, true)
    else if (shouldAutoplay) api.play()
  }, [reduced, posterFrame, shouldAutoplay])

  // Play only while visible.
  React.useEffect(() => {
    if (!playOnView || reduced) return
    const el = containerRef.current
    if (!el) return
    const opts = typeof playOnView === "object" ? playOnView : {}
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealed.current = true
          lottieRef.current?.play()
        } else if (!opts.once || !revealed.current) {
          lottieRef.current?.pause()
        }
      },
      { threshold: opts.threshold ?? 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [playOnView, reduced])

  const onDOMLoaded = () => {
    const api = lottieRef.current
    if (!api) return
    api.setSpeed(speed)
    if (reduced) {
      api.goToAndStop(posterFrame, true)
    } else if (lastFrame.current > 0 && shouldAutoplay) {
      // Theme swap reloads the data: continue from where we were.
      api.goToAndPlay(lastFrame.current, true)
    } else if (!shouldAutoplay) {
      api.goToAndStop(0, true)
    }
  }

  // Named-export hook (robust across ESM/CJS interop in every bundler).
  const lottie = useLottie(
    {
      animationData: data,
      loop,
      autoplay: shouldAutoplay,
      onComplete: onComplete ?? null,
      onDOMLoaded,
      onDataFailed: () => setFailed(true),
      onEnterFrame: (e: unknown) => {
        const f = (e as { currentTime?: number })?.currentTime
        if (typeof f === "number") lastFrame.current = f
      },
      rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true },
    },
    { width: "100%", height: "100%" }
  )
  lottieRef.current = lottie

  const showFallback = !source || failed || (reduced && Boolean(fallback))

  return (
    <>
      {showFallback && fallback}
      <div
        ref={containerRef}
        data-slot="brand-lottie"
        role={ariaLabel ? "img" : undefined}
        aria-label={ariaLabel}
        aria-hidden={ariaLabel ? undefined : (ariaHidden ?? true)}
        hidden={showFallback}
        className={cn("relative inline-block [&_svg]:block", className)}
        style={style}
        onMouseEnter={playOnHover && !reduced ? () => lottieRef.current?.goToAndPlay(0, true) : undefined}
        onMouseLeave={playOnHover && !reduced && loop ? () => lottieRef.current?.pause() : undefined}
        onFocus={playOnHover && !reduced ? () => lottieRef.current?.goToAndPlay(0, true) : undefined}
      >
        {lottie.View}
      </div>
    </>
  )
})
