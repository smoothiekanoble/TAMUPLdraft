"use client"

import type React from "react"

import { useState } from "react"
import SectionHeader from "@/components/SectionHeader"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Message sent:", formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main>
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Contact Us" subtitle="Get in touch with the team" />
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-card border border-neutral-700 p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-4">Email</h3>
              <a href="mailto:contact@tamupl.com" className="text-accent hover:text-white transition">
                contact@tamupl.com
              </a>
            </div>
            <div className="bg-card border border-neutral-700 p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-4">Phone</h3>
              <a href="tel:+19798451234" className="text-accent hover:text-white transition">
                (979) 845-1234
              </a>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="bg-card border border-neutral-700 p-8 rounded-lg space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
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
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 bg-background border border-neutral-700 rounded text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary hover:bg-primary/80 text-white font-semibold uppercase transition-colors"
            >
              Send Message
            </button>
            {submitted && (
              <div className="p-4 bg-green-900/20 border border-green-700 text-green-300 rounded">
                Message sent successfully!
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  )
}
