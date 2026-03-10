import SectionHeader from "@/components/section-header"

export default function SponsorsPage() {
  const sponsors = [
    { name: "Rogue Fitness", category: "Equipment Partner", logo: "RF" },
    { name: "Optimum Nutrition", category: "Nutrition Partner", logo: "ON" },
    { name: "Inzer Advance Designs", category: "Apparel Partner", logo: "IA" },
    { name: "Titan Support Systems", category: "Equipment Partner", logo: "TS" },
    { name: "MyFitnessPal", category: "Technology Partner", logo: "MF" },
    { name: "TruForm Athletics", category: "Training Partner", logo: "TA" },
  ]

  const sponsorshipTiers = [
    {
      tier: "Platinum",
      price: "$25,000+",
      benefits: [
        "Logo on website and apparel",
        "Social media promotion (monthly)",
        "Event booth at competitions",
        "VIP team dinner invitation",
        "Analytics reports",
      ],
    },
    {
      tier: "Gold",
      price: "$15,000+",
      benefits: ["Logo on website", "Social media promotion (quarterly)", "Event booth access", "Team merchandise"],
    },
    {
      tier: "Silver",
      price: "$5,000+",
      benefits: ["Logo on website", "Social media mention", "Team updates"],
    },
  ]

  return (
    <main id="main-content">
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Sponsors" subtitle="Supporting elite powerlifting at Texas A&M" />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
            {sponsors.map((sponsor, index) => (
              <div
                key={index}
                className="bg-card border border-neutral-600 p-6 flex flex-col items-center justify-center text-center hover:border-accent-gold transition-colors group"
              >
                <div className="text-3xl font-bold text-accent-gold mb-2 group-hover:scale-110 transition-transform">
                  {sponsor.logo}
                </div>
                <h3 className="font-semibold text-sm mb-1">{sponsor.name}</h3>
                <p className="text-xs text-muted-foreground">{sponsor.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Sponsorship Opportunities" subtitle="Partner with Texas A&M Powerlifting" />

          <div className="grid md:grid-cols-3 gap-8">
            {sponsorshipTiers.map((tier, index) => (
              <div key={index} className="bg-card border border-neutral-600 p-8">
                <h3 className="text-2xl font-bold mb-2">{tier.tier}</h3>
                <p className="text-accent-gold text-3xl font-bold mb-6">{tier.price}</p>
                <ul className="space-y-3 mb-8">
                  {tier.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="text-sm flex items-start">
                      <span className="text-accent-gold mr-3">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full border border-accent-maroon text-accent-maroon hover:bg-accent-maroon hover:text-white transition-all py-2 uppercase tracking-wide text-sm font-semibold">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeader title="Become a Sponsor" subtitle="Help support elite powerlifting athletes" />
          <p className="text-muted-foreground mb-8">
            For sponsorship inquiries, please contact our sponsorship coordinator at
            <span className="text-accent-gold font-semibold"> sponsors@tamupl.org</span>
          </p>
          <a
            href="mailto:sponsors@tamupl.org"
            className="inline-block px-8 py-3 bg-accent-maroon hover:bg-accent-maroon/80 text-white uppercase tracking-wide font-semibold transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  )
}
