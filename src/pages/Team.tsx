import SectionHeader from "@/components/SectionHeader"
import LifterCard from "@/components/LifterCard"

export default function Team() {
  const team = [
    {
      name: "Jake Martinez",
      title: "Squad Lead",
      image: "/female-powerlifter.jpg",
      weight: "181 lbs",
    },
    {
      name: "Sarah Chen",
      title: "Competing Member",
      image: "/male-powerlifter.jpg",
      weight: "165 lbs",
    },
    {
      name: "Marcus Johnson",
      title: "Competing Member",
      image: "/powerlifter-in-gear.jpg",
      weight: "220 lbs",
    },
  ]

  return (
    <main>
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Meet The Team" subtitle="Our competitive powerlifters" />
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((lifter, index) => (
              <LifterCard key={index} {...lifter} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
