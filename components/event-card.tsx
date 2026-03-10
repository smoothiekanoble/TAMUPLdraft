import Link from "next/link"
import { Calendar, MapPin } from "lucide-react"

interface EventCardProps {
  date: string
  title: string
  location: string
  detailsUrl?: string
}

export default function EventCard({ date, title, location, detailsUrl = "#" }: EventCardProps) {
  return (
    <div className="bg-card border border-neutral-600 overflow-hidden hover:border-accent-gold transition-colors group">
      <div className="p-6">
        <div className="flex items-center gap-2 text-accent-gold mb-3">
          <Calendar size={16} />
          <span className="text-sm uppercase tracking-wide">{date}</span>
        </div>
        <h3 className="text-xl font-bold mb-2 group-hover:text-accent-gold transition-colors">{title}</h3>
        <div className="flex items-center gap-2 text-muted-foreground mb-4">
          <MapPin size={16} />
          <span className="text-sm">{location}</span>
        </div>
        <Link
          href={detailsUrl}
          className="inline-block px-4 py-2 border border-accent-maroon text-accent-maroon hover:bg-accent-maroon hover:text-white transition-all duration-300 text-sm uppercase tracking-wide font-semibold"
        >
          Details
        </Link>
      </div>
    </div>
  )
}
