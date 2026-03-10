import { Link } from "react-router-dom"

type EventCardProps = {
  date: string
  title: string
  location: string
  detailsUrl: string
}

export default function EventCard({ date, title, location, detailsUrl }: EventCardProps) {
  return (
    <div className="bg-card border border-neutral-700 p-6 hover:border-accent transition-colors group">
      <div className="text-sm text-accent uppercase tracking-wide mb-2">{date}</div>
      <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{title}</h3>
      <p className="text-muted-foreground text-sm mb-4">{location}</p>
      <Link to={detailsUrl} className="text-accent hover:text-white transition-colors text-sm font-semibold">
        Learn More →
      </Link>
    </div>
  )
}
