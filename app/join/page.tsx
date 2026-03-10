"use client"

import type React from "react"

import { useState } from "react"
import SectionHeader from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { submitJoinApplication } from "@/lib/form-service"

export default function JoinPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "beginner",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const result = await submitJoinApplication(formData as Parameters<typeof submitJoinApplication>[0])

    setSubmitStatus({
      type: result.success ? "success" : "error",
      message: result.message,
    })

    if (result.success) {
      setFormData({ name: "", email: "", phone: "", experience: "beginner", message: "" })
    }

    setIsSubmitting(false)
  }

  return (
    <main id="main-content">
      <section className="py-24 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Join the Team"
            subtitle="Apply to join Texas A&M Powerlifting and become part of an elite competitive team"
          />

          <div className="bg-card border border-neutral-600 p-8 md:p-12">
            {submitStatus && (
              <div
                className={`mb-6 p-4 rounded ${
                  submitStatus.type === "success"
                    ? "bg-accent-maroon/20 border border-accent-maroon text-accent-maroon"
                    : "bg-destructive/20 border border-destructive text-destructive"
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Full Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="bg-neutral-800 border-neutral-600"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="bg-neutral-800 border-neutral-600"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  required
                  className="bg-neutral-800 border-neutral-600"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-semibold mb-2">
                  Powerlifting Experience
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-neutral-800 border border-neutral-600 rounded text-foreground"
                  disabled={isSubmitting}
                >
                  <option value="beginner">Beginner (0-1 years)</option>
                  <option value="intermediate">Intermediate (1-3 years)</option>
                  <option value="advanced">Advanced (3+ years)</option>
                  <option value="competitive">Competitive Experience</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Tell Us About Yourself
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your powerlifting goals and why you want to join TAMUPL..."
                  className="bg-neutral-800 border-neutral-600 min-h-32"
                  disabled={isSubmitting}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent-maroon hover:bg-accent-maroon/80 text-white uppercase tracking-wide font-semibold py-3"
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Training Facilities",
                description: "Access to state-of-the-art strength training equipment and facilities",
              },
              {
                title: "Expert Coaching",
                description: "Learn from experienced coaches with national-level competition experience",
              },
              {
                title: "Community Support",
                description: "Join a tight-knit community of dedicated powerlifting athletes",
              },
            ].map((benefit, index) => (
              <div key={index} className="bg-card border border-neutral-600 p-6">
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
