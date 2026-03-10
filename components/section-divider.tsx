// Decorative section dividers with image and overlay options
interface SectionDividerProps {
  variant?: "maroon-band" | "image-strip" | "minimal-line"
  imageUrl?: string
  imageAlt?: string
  height?: string
}

export default function SectionDivider({
  variant = "maroon-band",
  imageUrl,
  imageAlt = "Section divider",
  height = "h-32",
}: SectionDividerProps) {
  if (variant === "image-strip" && imageUrl) {
    return (
      <div className={`relative w-full ${height} overflow-hidden`}>
        <img src={imageUrl || "/placeholder.svg"} alt={imageAlt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>
    )
  }

  if (variant === "maroon-band") {
    return <div className="w-full h-2 bg-gradient-to-r from-[#5a0000] via-[#d4af37] to-[#5a0000]" />
  }

  return <div className="w-full h-px bg-gradient-to-r from-transparent via-[#404040] to-transparent" />
}
