import SectionHeader from "@/components/section-header"
import EventCard from "@/components/event-card"

export default function EventsPage() {
  const events = [
    {
      date: "Feb 15, 2025",
      title: "Texas Powerlifting Championship",
      location: "Austin, TX",
      detailsUrl: "#",
    },
    {
      date: "Mar 8, 2025",
      title: "Spring Strength Meet",
      location: "College Station, TX",
      detailsUrl: "#",
    },
    {
      date: "Apr 12, 2025",
      title: "Southern Regionals",
      location: "Houston, TX",
      detailsUrl: "#",
    },
    {
      date: "May 24, 2025",
      title: "USA Powerlifting Nationals",
      location: "Las Vegas, NV",
      detailsUrl: "#",
    },
    {
      date: "Jun 15, 2025",
      title: "Summer Qualifier",
      location: "Dallas, TX",
      detailsUrl: "#",
    },
    {
      date: "Jul 20, 2025",
      title: "Elite Athletes Meet",
      location: "San Antonio, TX",
      detailsUrl: "#",
    },
  ]

  return (
    <main id="main-content">
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Upcoming Events" subtitle="Where to find the Aggie Powerlifting Team in action" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Competition Calendar" subtitle="Full 2025 Schedule" />
          <div className="bg-card border border-neutral-600 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-600">
                  <th className="px-6 py-4 text-left font-semibold">Date</th>
                  <th className="px-6 py-4 text-left font-semibold">Event</th>
                  <th className="px-6 py-4 text-left font-semibold">Location</th>
                  <th className="px-6 py-4 text-left font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event, index) => (
                  <tr key={index} className="border-b border-neutral-700 last:border-b-0">
                    <td className="px-6 py-4 text-sm">{event.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold">{event.title}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{event.location}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-3 py-1 bg-accent-gold text-black text-xs uppercase tracking-wide rounded">
                        Upcoming
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}
