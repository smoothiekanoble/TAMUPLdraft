"use client"

import { useState } from "react"
import HeroVariant1 from "@/components/hero-variant-1"
import HeroVariant2 from "@/components/hero-variant-2"
import HeroVariant3 from "@/components/hero-variant-3"
import SectionDivider from "@/components/section-divider"

export default function VariantsShowcase() {
  const [activeVariant, setActiveVariant] = useState(1)

  const variants = [
    {
      id: 1,
      name: "Deep Maroon & Moody",
      description: "High intensity maroon with glow effects. Bold, confident, luxury feel.",
    },
    {
      id: 2,
      name: "Sophisticated Glow",
      description: "Subtle depth with premium lighting. Refined, elegant, contemporary.",
    },
    {
      id: 3,
      name: "Bold Minimalist",
      description: "Clean geometric overlay with strong hierarchy. Editorial, powerful, clean.",
    },
  ]

  return (
    <main className="scroll-snap-type-y-mandatory">
      {/* Variant Selector */}
      <section className="sticky top-16 z-40 bg-black/90 backdrop-blur-md border-b-2 border-[#5a0000] py-6">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Select Hero Variant</p>
          <div className="flex flex-wrap gap-4">
            {variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setActiveVariant(v.id)}
                className={`px-6 py-2 rounded transition-all duration-300 text-sm font-semibold uppercase tracking-widest ${
                  activeVariant === v.id
                    ? "bg-[#5a0000] text-white shadow-lg"
                    : "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
                }`}
              >
                {v.name}
              </button>
            ))}
          </div>
          {variants.find((v) => v.id === activeVariant) && (
            <p className="text-neutral-400 text-sm mt-4">{variants.find((v) => v.id === activeVariant)?.description}</p>
          )}
        </div>
      </section>

      {/* Hero Variants */}
      {activeVariant === 1 && <HeroVariant1 headline="BUILT. NOT. BOUGHT." ctaHref="/join" />}
      {activeVariant === 2 && <HeroVariant2 headline="BUILT. NOT. BOUGHT." ctaHref="/join" />}
      {activeVariant === 3 && <HeroVariant3 headline="BUILT. NOT. BOUGHT." ctaHref="/join" />}

      {/* About Variants Section */}
      <SectionDivider variant="maroon-band" />

      <section className="py-20 bg-gradient-to-b from-black to-neutral-900 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-8 uppercase">Design System Overview</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-[#d4af37] uppercase tracking-wider mb-3">
                Variant 1: Deep Maroon & Moody
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                This variant emphasizes luxury and intensity with deep maroon overlays and golden glow effects. The
                radiant gradients create depth and visual hierarchy. Use this for a high-impact, premium aesthetic that
                commands attention.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#d4af37] uppercase tracking-wider mb-3">
                Variant 2: Sophisticated Glow
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                Balancing elegance with subtle motion, this variant uses refined lighting effects and refined accents.
                The border styling on the CTA adds sophistication. Best for an upscale, contemporary feel that's less
                aggressive than Variant 1.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#d4af37] uppercase tracking-wider mb-3">
                Variant 3: Bold Minimalist
              </h3>
              <p className="text-neutral-300 leading-relaxed">
                A geometric, editorial approach with a striking maroon accent stripe and minimal overlay. Strong
                typography hierarchy and clean spacing create impact without distraction. Perfect for a confident,
                independent brand voice.
              </p>
            </div>
          </div>

          <div className="mt-12 p-6 bg-neutral-900 border border-neutral-700 rounded">
            <h3 className="text-lg font-bold mb-4">Key Features Across All Variants</h3>
            <ul className="space-y-2 text-neutral-300 text-sm">
              <li>✓ Hero text repositioned to bottom-left quadrant (lower and slightly right)</li>
              <li>✓ Aggie maroon integrated throughout (gradients, accents, glows)</li>
              <li>✓ Golden accent color hierarchy for typography and dividers</li>
              <li>✓ Photo-heavy layout with section dividers</li>
              <li>✓ Snap-scroll ready (scroll-snap-align-start on sections)</li>
              <li>✓ Responsive design with mobile optimization</li>
              <li>✓ Hover states with subtle transitions and glow effects</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
