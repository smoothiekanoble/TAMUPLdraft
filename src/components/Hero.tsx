"use client"

import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

type HeroProps = {
  headline?: string
  subcopy?: string
  videoUrl?: string
  posterImage?: string
  ctaText?: string
  ctaHref?: string
}

export default function Hero({
  headline = "BUILT. NOT. BOUGHT.",
  subcopy = "Texas A&M Powerlifting — nationally competitive team built on discipline, data-driven training, and Aggie spirit.",
  videoUrl = "https://res.cloudinary.com/dc0khwzaq/video/upload/v1762635841/output_wxzf8t.mp4",
  posterImage,
  ctaText = "Learn More",
  ctaHref = "#",
}: HeroProps) {
  const vRef = useRef<HTMLVideoElement>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const v = vRef.current
    if (!v) return

    v.muted = true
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
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* VIDEO */}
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

      {/* LEFT FADE overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/20" />

      {/* CONTENT */}
      <div className="relative z-20 max-w-4xl px-6 md:px-8 pt-28 md:pt-40">
        <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
          {headline.split(" ")[0]}
          <br />
          {headline.split(" ")[1]}
          <br />
          {headline.split(" ")[2]}
          <br />
        </h1>
        <p className="text-neutral-300 text-lg md:text-xl mt-4 max-w-2xl">{subcopy}</p>
        <Link
          to={ctaHref}
          className="inline-block mt-8 px-8 py-3 bg-[#500000] hover:bg-[#6b0000] text-white font-semibold uppercase tracking-wide transition-colors"
        >
          {ctaText}
        </Link>
      </div>
    </section>
  )
}
