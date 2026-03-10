type StatBandProps = {
  stats: Array<{ label: string; value: string }>
}

export default function StatBand({ stats }: StatBandProps) {
  return (
    <section className="py-16 md:py-24 bg-neutral-950 border-y border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</div>
              <div className="text-sm uppercase tracking-wide text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
