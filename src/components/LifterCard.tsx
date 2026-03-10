type LifterCardProps = {
  name: string
  title: string
  image?: string
  weight?: string
}

export default function LifterCard({ name, title, image, weight }: LifterCardProps) {
  return (
    <div className="bg-card border border-neutral-700 overflow-hidden hover:border-accent transition-colors group">
      {image && (
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-1">{name}</h3>
        <p className="text-accent text-sm uppercase tracking-wide mb-3">{title}</p>
        {weight && <p className="text-muted-foreground text-sm">{weight}</p>}
      </div>
    </div>
  )
}
