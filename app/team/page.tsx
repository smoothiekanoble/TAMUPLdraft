import SectionHeader from "@/components/section-header"
import LifterCard from "@/components/lifter-card"

export default function TeamPage() {
  const lifters = [
    {
      name: "Sarah Johnson",
      weightClass: "57kg Raw",
      category: "raw",
      imageUrl: "/female-powerlifter.jpg",
    },
    {
      name: "Marcus Torres",
      weightClass: "83kg Raw",
      category: "raw",
      imageUrl: "/male-powerlifter.jpg",
    },
    {
      name: "Alex Chen",
      weightClass: "120kg Equipped",
      category: "equipped",
      imageUrl: "/powerlifter-in-gear.jpg",
    },
    {
      name: "Jessica Anderson",
      weightClass: "72kg Raw",
      category: "raw",
      imageUrl: "/female-athlete.png",
    },
    {
      name: "David Ramirez",
      weightClass: "93kg Equipped",
      category: "equipped",
      imageUrl: "/male-athlete.png",
    },
    {
      name: "Emma Wilson",
      weightClass: "63kg Raw",
      category: "raw",
      imageUrl: "/strength-athlete.jpg",
    },
  ]

  return (
    <main id="main-content">
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Meet the Team"
            subtitle="Elite powerlifters representing Texas A&M on the national stage"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lifters.map((lifter, index) => (
              <LifterCard key={index} {...lifter} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Team Statistics" subtitle="2024-2025 Season Performance" />
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Total Meets", value: "8" },
              { label: "National Placements", value: "12" },
              { label: "Records Set", value: "6" },
              { label: "Total Lifters", value: "25" },
            ].map((stat, index) => (
              <div key={index} className="bg-card border border-neutral-600 p-6 text-center">
                <div className="text-4xl font-bold text-accent-gold mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
