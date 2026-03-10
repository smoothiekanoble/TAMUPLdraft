import SectionHeader from "@/components/SectionHeader"

export default function Sponsors() {
  return (
    <main>
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Sponsors" subtitle="Supporting excellence in powerlifting" />
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-card border border-neutral-700 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-accent">Platinum Sponsors</h3>
              <ul className="space-y-3">
                <li className="text-muted-foreground">Iron Forge Nutrition</li>
                <li className="text-muted-foreground">Strength Apparel Co.</li>
                <li className="text-muted-foreground">Premier Gym Equipment</li>
              </ul>
            </div>
            <div className="bg-card border border-neutral-700 p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4 text-accent">Gold Sponsors</h3>
              <ul className="space-y-3">
                <li className="text-muted-foreground">AggieFit Training</li>
                <li className="text-muted-foreground">Texas Strength Solutions</li>
                <li className="text-muted-foreground">Performance Coaching</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
