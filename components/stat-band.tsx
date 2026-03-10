interface StatItem {
  label: string
  value: string | number
}

interface StatBandProps {
  stats: StatItem[]
}

export default function StatBand({ stats }: StatBandProps) {
  return (
    <section className="bg-accent-maroon py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm md:text-base uppercase tracking-wide opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
