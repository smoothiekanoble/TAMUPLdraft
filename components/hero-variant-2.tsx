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

// VARIANT 2: SOPHISTICATED GLOW (Subtle depth with premium lighting)
export default function HeroVariant2({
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

      {/* ELEGANT FADE OVERLAY - Subtle, refined gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent pointer-events-none z-10" />

      {/* GOLDEN LIGHTING ACCENT - Premium glow from top-left */}
      <div className="absolute -top-1/3 -left-1/3 w-2/3 h-2/3 bg-gradient-radial from-[#d4af37]/20 to-transparent blur-3xl pointer-events-none z-5" />

      {/* MAROON DEPTH - Subtle accent glow */}
      <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-radial from-[#5a0000]/15 to-transparent blur-3xl pointer-events-none z-5" />

      {/* SOFT VIGNETTE */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/10 via-transparent to-black/30" />

      {/* CONTENT - Positioned in bottom-left, clean layout */}
      <div className="relative z-20 h-full flex flex-col justify-end pb-28 md:pb-36 px-8 md:px-16">
        <div className="max-w-2xl">
          {/* Headline with sophisticated styling */}
          <h1 className="text-white text-5xl md:text-7xl font-black leading-none tracking-tight mb-6 uppercase">
            {headline.split(" ").map((word, i) => (
              <div key={i} className="relative">
                {word}
                {i === 0 && (
                  <div className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-[#d4af37] to-transparent" />
                )}
              </div>
            ))}
          </h1>

          {/* Subcopy with refined typography */}
          <p className="text-neutral-300 text-base md:text-lg mt-8 max-w-lg leading-relaxed font-light tracking-wide">
            {subcopy}
          </p>

          {/* CTA with subtle glow on hover */}
          <a
            href={ctaHref}
            className="inline-block mt-10 px-8 py-3 bg-[#5a0000] hover:bg-[#6a1a1a] text-white font-semibold uppercase tracking-widest transition-all duration-300 border border-[#d4af37]/50 hover:border-[#d4af37] group"
          >
            <span className="relative">
              {ctaText}
              <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/0 via-[#d4af37]/10 to-[#d4af37]/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </span>
          </a>
        </div>
      </div>

      {/* Subtle accent divider */}
      <div className="absolute bottom-0 left-0 w-1/2 h-px bg-gradient-to-r from-[#d4af37]/40 via-[#5a0000]/40 to-transparent z-20" />
    </section>
  )
}
