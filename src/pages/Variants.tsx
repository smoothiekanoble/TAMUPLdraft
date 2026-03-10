"use client"

import { useState } from "react"
import { Link } from "react-router-dom"

export default function Variants() {
  const [currentVariant, setCurrentVariant] = useState(1)

  return (
    <main>
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-8">Design Variants</h1>
          <div className="flex gap-4 mb-12">
            <button
              onClick={() => setCurrentVariant(1)}
              className={`px-6 py-2 rounded font-semibold uppercase tracking-wide transition-colors ${
                currentVariant === 1
                  ? "bg-primary text-white"
                  : "bg-card border border-neutral-700 text-white hover:border-accent"
              }`}
            >
              Variant 1
            </button>
            <button
              onClick={() => setCurrentVariant(2)}
              className={`px-6 py-2 rounded font-semibold uppercase tracking-wide transition-colors ${
                currentVariant === 2
                  ? "bg-primary text-white"
                  : "bg-card border border-neutral-700 text-white hover:border-accent"
              }`}
            >
              Variant 2
            </button>
            <button
              onClick={() => setCurrentVariant(3)}
              className={`px-6 py-2 rounded font-semibold uppercase tracking-wide transition-colors ${
                currentVariant === 3
                  ? "bg-primary text-white"
                  : "bg-card border border-neutral-700 text-white hover:border-accent"
              }`}
            >
              Variant 3
            </button>
          </div>
          <p className="text-muted-foreground mb-8">
            This is a placeholder for design variants. Each variant showcases a different hero design approach.
          </p>
          <Link to="/" className="text-accent hover:text-white transition font-semibold">
            Back to Home →
          </Link>
        </div>
      </section>
    </main>
  )
}
