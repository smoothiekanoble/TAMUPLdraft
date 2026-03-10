interface LifterCardProps {
  name: string
  weightClass: string
  category: "raw" | "equipped"
  imageUrl?: string
}

export default function LifterCard({
  name,
  weightClass,
  category,
  imageUrl = "/powerlifter-portrait.jpg",
}: LifterCardProps) {
  return (
    <div className="bg-card border border-neutral-600 overflow-hidden group">
      <div className="aspect-[3/4] overflow-hidden bg-neutral-600">
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg mb-1">{name}</h3>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{weightClass}</span>
          <span
            className={`text-xs uppercase tracking-wide px-2 py-1 rounded ${
              category === "raw" ? "bg-accent-maroon text-white" : "bg-accent-gold text-black"
            }`}
          >
            {category}
          </span>
        </div>
      </div>
    </div>
  )
}
