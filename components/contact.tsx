"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, Youtube } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = containerRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const body = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}

Message:
${formData.message}
    `.trim()

    const mailtoLink = `mailto:abhani57@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoLink

    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    }, 500)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="animate-on-scroll opacity-0 text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              {"Get in "}
              <span className="text-primary">{"Touch"}</span>
            </h2>
            <p className="animate-on-scroll opacity-0 delay-100 text-xl text-muted-foreground max-w-2xl mx-auto">
              {"We're here to help you learn, grow, and succeed! Reach out to us anytime."}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="animate-on-scroll opacity-0 delay-100">
                <h3 className="text-2xl font-bold mb-6 text-foreground">{"Contact Information"}</h3>

                <div className="space-y-6">
                  <div className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">{"Address"}</div>
                      <div className="text-sm text-muted-foreground leading-relaxed">
                        {
                          "K-101, Sonam Godavari, Phase 14, New Golden Nest, Near Hanuman Temple, Bhayander (East), Mumbai, India"
                        }
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">{"Phone"}</div>
                      <a
                        href="tel:+919004910143"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {"+91 9004910143"}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground mb-1">{"Email"}</div>
                      <a
                        href="mailto:info@nxtlearn.com"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {"info@nxtlearn.com"}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="animate-on-scroll opacity-0 delay-200">
                <h3 className="text-xl font-bold mb-4 text-foreground">{"Follow Us"}</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, href: "https://instagram.com/nxtlearn", label: "Instagram" },
                    { icon: Facebook, href: "https://facebook.com/nxtlearn", label: "Facebook" },
                    { icon: Linkedin, href: "https://linkedin.com/company/nxtlearn", label: "LinkedIn" },
                    { icon: Youtube, href: "https://youtube.com/@nxtlearn", label: "YouTube" },
                  ].map((social, idx) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-xl bg-card border border-border hover:border-primary hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all duration-300 hover:scale-110"
                        aria-label={social.label}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="animate-on-scroll opacity-0 delay-300">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20">
                <h3 className="text-2xl font-bold mb-2 text-foreground">{"Send Us a Message"}</h3>
                <p className="text-muted-foreground mb-6">
                  {"Fill out the form and we'll get back to you within 24 hours"}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-background/50 border-border focus:border-primary"
                    />
                  </div>

                  <div>
                    <Input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-background/50 border-border focus:border-primary"
                    />
                  </div>

                  <div>
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number (Optional)"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-background/50 border-border focus:border-primary"
                    />
                  </div>

                  <div>
                    <Input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="bg-background/50 border-border focus:border-primary"
                    />
                  </div>

                  <div>
                    <Textarea
                      name="message"
                      placeholder="Your Message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="bg-background/50 border-border focus:border-primary resize-none"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    {"Send Message"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
