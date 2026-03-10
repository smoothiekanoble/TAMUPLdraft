"use client"

import { useEffect, useRef, useState } from "react"

type HeroProps = {
  headline?: string
  subcopy?: string
  videoUrl?: string
  posterImage?: string
  ctaText?: string
  ctaHref?: string
}

// VARIANT 3: BOLD MINIMALIST (Clean overlay, strong typography hierarchy)
export default function HeroVariant3({
  headline = "BUILT. NOT. BOUGHT.",
  subcopy = "Texas A&M Powerlifting — nationally competitive team built on discipline, data-driven training, and Aggie spirit.",
  videoUrl = "https://res.cloudinary.com/dc0khwzaq/video/upload/v1762635841/output_wxzf8t.mp4",
  posterImage,
  ctaText = "Join the Team",
  ctaHref = "/join",
}: HeroProps) {
  const vRef = useRef<HTMLVideoElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const v = vRef.current
    if (!v) return

    v.muted = true
    // @ts-ignore
    v.playsInline = true

    const onLoadedData = () => {
      setLoaded(true)
      v.play().catch((e) => {
        console.warn("play() failed", e)
      })
    }

    v.addEventListener("loadeddata", onLoadedData)

    return () => {
      v.removeEventListener("loadeddata", onLoadedData)
    }
  }, [videoUrl])

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black scroll-snap-align-start">
      {/* VIDEO BACKGROUND */}
      <video
        key={videoUrl}
        ref={vRef}
        className="absolute inset-0 w-full h-full object-cover"
        poster={posterImage}
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
      >
        <source src={videoUrl} type="video/mp4" />
        <source
          src="https://res.cloudinary.com/dc0khwzaq/video/upload/v1762635841/output_wxzf8t.mp4"
          type="video/mp4"
        />
      </video>

      {/* CLEAN GEOMETRIC OVERLAY - Minimal approach with maroon stripe */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-transparent pointer-events-none z-10" />

      {/* MAROON ACCENT STRIPE - Bold geometric element */}
      <div className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#d4af37] via-[#5a0000] to-[#2a0000] pointer-events-none z-15" />

      {/* Minimal vignette */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/20 to-black/30" />

      {/* CONTENT - Bottom-left with breathing room */}
      <div className="relative z-20 h-full flex flex-col justify-end pb-32 md:pb-40 px-8 md:px-16">
        <div className="max-w-2xl">
          {/* Headline - Bold, confident */}
          <h1 className="text-white text-7xl md:text-8xl font-black leading-none tracking-tighter mb-8 uppercase">
            {headline.split(" ").map((word, i) => (
              <div key={i} className="mb-1 md:mb-2 relative">
                <span className="inline-block">{word}</span>
                {i === 0 && <div className="absolute -bottom-1 left-0 h-1 w-24 bg-[#d4af37]" />}
              </div>
            ))}
          </h1>

          {/* Subcopy - Clean and editorial */}
          <div className="mt-10 space-y-3 max-w-xl">
            <p className="text-neutral-400 text-sm md:text-base uppercase tracking-widest font-light">
              Texas A&M Powerlifting
            </p>
            <p className="text-neutral-200 text-lg md:text-xl leading-relaxed font-light">{subcopy}</p>
          </div>

          {/* CTA - Minimalist button */}
          <a
            href={ctaHref}
            className="inline-block mt-12 px-0 py-3 border-b-2 border-[#d4af37] hover:border-white text-white font-bold uppercase tracking-widest transition-all duration-300 text-sm"
          >
            {ctaText} →
          </a>
        </div>
      </div>
    </section>
  )
}
