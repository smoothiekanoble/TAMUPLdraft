"use client"

import type React from "react"

import { useState } from "react"
import SectionHeader from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"
import { submitContactMessage } from "@/lib/form-service"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    const result = await submitContactMessage(formData)

    setSubmitStatus({
      type: result.success ? "success" : "error",
      message: result.message,
    })

    if (result.success) {
      setFormData({ name: "", email: "", subject: "", message: "" })
    }

    setIsSubmitting(false)
  }

  return (
    <main id="main-content">
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Get in Touch" subtitle="Have questions? We'd love to hear from you" />

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Mail,
                title: "Email",
                value: "info@tamupl.org",
                description: "Send us a message anytime",
              },
              {
                icon: Phone,
                title: "Phone",
                value: "+1 (979) 845-PUMP",
                description: "Call us during office hours",
              },
              {
                icon: MapPin,
                title: "Location",
                value: "College Station, TX",
                description: "Texas A&M University",
              },
            ].map((contact, index) => {
              const Icon = contact.icon
              return (
                <div key={index} className="bg-card border border-neutral-600 p-6">
                  <Icon className="text-accent-gold mb-4" size={28} />
                  <h3 className="font-bold text-lg mb-2">{contact.title}</h3>
                  <p className="text-accent-gold font-semibold mb-1">{contact.value}</p>
                  <p className="text-sm text-muted-foreground">{contact.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24 bg-neutral-900">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card border border-neutral-600 p-8 md:p-12">
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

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
                  Your Name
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
                  Email Address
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
                <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  required
                  className="bg-neutral-800 border-neutral-600"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what's on your mind..."
                  required
                  className="bg-neutral-800 border-neutral-600 min-h-40"
                  disabled={isSubmitting}
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-accent-maroon hover:bg-accent-maroon/80 text-white uppercase tracking-wide font-semibold py-3"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}
