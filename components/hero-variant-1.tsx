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

// VARIANT 1: DEEP MAROON & MOODY (High intensity maroon with glow effects)
export default function HeroVariant1({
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

      {/* DEEP MAROON GRADIENT OVERLAY - Left fade with maroon intensity */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2a0000]/95 via-[#5a0000]/70 to-black/20 pointer-events-none z-10" />

      {/* MAROON GLOW ACCENT - Adds depth and luxury feel */}
      <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-gradient-radial from-[#5a0000]/30 to-transparent blur-3xl pointer-events-none z-5" />

      {/* VIGNETTE */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      {/* CONTENT - Positioned in bottom-left quadrant */}
      <div className="relative z-20 h-full flex flex-col justify-end pb-32 md:pb-40 px-6 md:px-12">
        <div className="max-w-2xl">
          {/* Headline with Goodland-inspired style */}
          <h1
            className="text-white text-6xl md:text-8xl font-black leading-none tracking-tighter mb-6 uppercase"
            style={{
              textShadow: "0 0 30px rgba(212, 175, 55, 0.3), 0 0 60px rgba(90, 0, 0, 0.4)",
            }}
          >
            {headline.split(" ").map((word, i) => (
              <div key={i}>{word}</div>
            ))}
          </h1>

          {/* Subcopy with golden accent */}
          <p className="text-neutral-200 text-base md:text-lg mt-6 max-w-xl leading-relaxed font-light">{subcopy}</p>

          {/* CTA with maroon glow */}
          <a
            href={ctaHref}
            className="inline-block mt-10 px-8 py-4 bg-[#5a0000] hover:bg-[#7a1a1a] text-white font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-lg"
            style={{
              boxShadow: "0 0 20px rgba(212, 175, 55, 0.2), 0 0 40px rgba(90, 0, 0, 0.3)",
            }}
          >
            {ctaText}
          </a>
        </div>
      </div>

      {/* Accent line - maroon bar at bottom */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1 bg-gradient-to-r from-[#d4af37] via-[#5a0000] to-transparent z-20" />
    </section>
  )
}
