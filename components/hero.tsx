import { useEffect, useRef, useState } from "react";

type HeroProps = {
  headline?: string;
  subcopy?: string;
  videoUrl?: string;
  posterImage?: string;
  ctaText?: string;
  ctaHref?: string;
};

export default function Hero({
  headline = "BUILT. NOT. BOUGHT.",
  subcopy = "Texas A&M Powerlifting — nationally competitive team built on discipline, data-driven training, and Aggie spirit.",
  // Try your Cloudinary URL first; I added a known-good MP4 fallback in <source>
  videoUrl = "https://res.cloudinary.com/dc0khwzaq/video/upload/v1762635841/output_wxzf8t.mp4",
  posterImage,
  ctaText = "Learn More",
  ctaHref = "#",
}: HeroProps) {
  const vRef = useRef<HTMLVideoElement>(null);
  const [errCode, setErrCode] = useState<number | null>(null);
  const [netState, setNetState] = useState<number | null>(null);
  const [ready, setReady] = useState<number | null>(null);
  const [currentSrc, setCurrentSrc] = useState<string>("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const v = vRef.current;
    if (!v) return;

    // mobile autoplay requirements
    v.muted = true;
    // @ts-ignore
    v.playsInline = true;

    const update = () => {
      setNetState(v.networkState);
      setReady(v.readyState);
      setCurrentSrc(v.currentSrc || "");
    };

    const onLoadedData = () => {
      setLoaded(true);
      update();
      // Attempt play only after data is ready
      v.play().catch((e) => {
        console.warn("play() failed", e);
        setErrCode(0); // custom: play failed
      });
    };

    const onError = () => {
      const code = v.error?.code ?? -1; // 1 aborted, 2 network, 3 decode, 4 src_not_supported
      setErrCode(code);
      update();
    };

    const onCanPlayThrough = () => update();
    const onLoadedMeta = () => update();
    const onStalled = () => update();
    const onProgress = () => update();

    v.addEventListener("loadeddata", onLoadedData);
    v.addEventListener("error", onError);
    v.addEventListener("canplaythrough", onCanPlayThrough);
    v.addEventListener("loadedmetadata", onLoadedMeta);
    v.addEventListener("stalled", onStalled);
    v.addEventListener("progress", onProgress);

    // kick network
    update();

    return () => {
      v.removeEventListener("loadeddata", onLoadedData);
      v.removeEventListener("error", onError);
      v.removeEventListener("canplaythrough", onCanPlayThrough);
      v.removeEventListener("loadedmetadata", onLoadedMeta);
      v.removeEventListener("stalled", onStalled);
      v.removeEventListener("progress", onProgress);
    };
  }, [videoUrl]);

  const errMap: Record<number, string> = {
    0: "play() promise rejected (autoplay policy or timing)",
    1: "aborted",
    2: "network",
    3: "decode",
    4: "src_not_supported",
    [-1]: "unknown",
  };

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
        // NOTE: don't set crossOrigin unless you need canvas access
        playsInline
        preload="auto"
      >
        {/* Your URL */}
        <source src={videoUrl} type="video/mp4" />
        {/* Known-good fallback to isolate asset vs code issues */}
        <source src="https://res.cloudinary.com/dc0khwzaq/video/upload/v1762635841/output_wxzf8t.mp4" type="video/mp4" />
      </video>

      {/* Minimal left fade overlay for aesthetics (semi-transparent) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent pointer-events-none" />
      
      {/* LEFT FADE overlay (restores the WKR look) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      {/* Optional subtle vignette (top/bottom)—remove if you don't want it */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/20" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-4xl px-6 md:px-8 pt-28 md:pt-40">
        <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight">
          {headline.split(' ')[0]}<br />
          {headline.split(' ')[1]}<br />
          {headline.split(' ')[2]}<br /> 
        </h1>
        <p className="text-neutral-300 text-lg md:text-xl mt-4 max-w-2xl">{subcopy}</p>
        <a
          href={ctaHref}
          className="inline-block mt-8 px-8 py-3 bg-[#500000] hover:bg-[#6b0000] text-white font-semibold uppercase tracking-wide transition-colors"
        >
          {ctaText}
        </a>
      </div>

      
    </section>
  );
}
