"use client"

import type React from "react"

import { useState } from "react"
import SectionHeader from "@/components/SectionHeader"

export default function Join() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main>
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Join the Team" subtitle="Become part of Texas A&M Powerlifting" />
          <form onSubmit={handleSubmit} className="bg-card border border-neutral-700 p-8 rounded-lg space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-neutral-700 rounded text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-neutral-700 rounded text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-neutral-700 rounded text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Experience Level</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-background border border-neutral-700 rounded text-white"
              >
                <option value="">Select...</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary hover:bg-primary/80 text-white font-semibold uppercase transition-colors"
            >
              Submit Application
            </button>
            {submitted && (
              <div className="p-4 bg-green-900/20 border border-green-700 text-green-300 rounded">
                Application submitted successfully!
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}
