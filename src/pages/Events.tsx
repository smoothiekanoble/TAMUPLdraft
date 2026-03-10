import SectionHeader from "@/components/SectionHeader"
import EventCard from "@/components/EventCard"

export default function Events() {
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
  ]

  return (
    <main>
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Events" subtitle="Our competition schedule" />
          <div className="grid md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
