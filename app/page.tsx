import Hero from "@/components/hero"
import StatBand from "@/components/stat-band"
import EventCard from "@/components/event-card"
import SectionHeader from "@/components/section-header"

export default function Home() {
  const stats = [
    { label: "Team Members", value: "25+" },
    { label: "National Placements", value: "12" },
    { label: "Years Active", value: "8" },
    { label: "Meets Per Year", value: "6" },
  ]

  const upcomingEvents = [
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
    <main id="main-content">
      <Hero
        headline="BUILT. NOT. BOUGHT."
        subcopy="Texas A&M Powerlifting — nationally competitive team built on discipline, data-driven training, and Aggie spirit."
        videoUrl="https://example.com/hero-video.mp4"
        ctaText="Join the Team"
        ctaHref="/join"
      />

      <StatBand stats={stats} />

      <section className="py-16 md:py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Upcoming Events" subtitle="Meet us at these premier powerlifting competitions" />
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Featured News" subtitle="Latest updates from the team" />
          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-card border border-neutral-600 p-6 hover:border-accent-gold transition-colors group cursor-pointer">
              <div className="text-sm text-accent-gold uppercase tracking-wide mb-2">News</div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-gold transition-colors">
                Team Places 2nd at National Championships
              </h3>
              <p className="text-muted-foreground mb-4">
                Our powerlifting team delivered an outstanding performance at the USPA Nationals, bringing home several
                medals and personal records.
              </p>
              <a href="#" className="text-accent-gold hover:text-accent-maroon-light transition-colors font-semibold">
                Read More →
              </a>
            </article>
            <article className="bg-card border border-neutral-600 p-6 hover:border-accent-gold transition-colors group cursor-pointer">
              <div className="text-sm text-accent-gold uppercase tracking-wide mb-2">Lifter Spotlight</div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-gold transition-colors">
                Meet Jake Martinez - 3x State Champion
              </h3>
              <p className="text-muted-foreground mb-4">
                This month we're featuring Jake Martinez, whose dedication and discipline has made him one of our top
                competitors.
              </p>
              <a href="#" className="text-accent-gold hover:text-accent-maroon-light transition-colors font-semibold">
                Read More →
              </a>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
