"use client"

import { Target, Eye, Award, Users, Clock, TrendingUp } from "lucide-react"
import { useEffect, useRef } from "react"

const values = [
  {
    icon: Users,
    title: "All-Age Learning",
    description: "From school students to working professionals — we've got you covered",
  },
  {
    icon: Clock,
    title: "Flexible Modes",
    description: "Learn online or in our hybrid classrooms — your choice, your pace",
  },
  {
    icon: Award,
    title: "Expert Trainers",
    description: "Our mentors are experienced professionals who make learning easy",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Resume building, mock interviews, and placement support",
  },
]

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)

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

  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="animate-on-scroll opacity-0 text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              {"About "}
              <span className="text-primary">{"NxtLearn"}</span>
            </h2>
            <p className="animate-on-scroll opacity-0 delay-100 text-2xl font-semibold text-foreground/90 mb-4">
              {"Learning Made Simple, Smart, and Successful"}
            </p>
            <p className="animate-on-scroll opacity-0 delay-200 text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              {
                "At NxtLearn, we believe that education should be accessible to everyone — no matter their age, background, or experience. Our goal is to help students and professionals gain practical skills that open doors to better opportunities."
              }
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="animate-on-scroll opacity-0 delay-100 group p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">{"Our Mission"}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {
                  "To empower learners with real-world knowledge that helps them build strong careers and confident futures. We want to make learning affordable, flexible, and effective for everyone."
                }
              </p>
            </div>

            <div className="animate-on-scroll opacity-0 delay-200 group p-8 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-xl hover:shadow-secondary/10">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Eye className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">{"Our Vision"}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {
                  "To become India's most trusted platform for career-focused education, where learning goes beyond textbooks and truly prepares you for the future."
                }
              </p>
            </div>
          </div>

          {/* What Makes Us Different */}
          <div className="animate-on-scroll opacity-0 delay-300">
            <h3 className="text-3xl font-bold text-center mb-12">
              {"What Makes "}
              <span className="text-primary">{"NxtLearn"}</span>
              {" Different?"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div
                    key={index}
                    className="group flex gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2 text-foreground">{value.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Promise */}
          <div className="animate-on-scroll opacity-0 delay-400 mt-16 text-center p-8 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/20">
            <h3 className="text-2xl font-bold mb-4 text-foreground">{"Our Promise"}</h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {
                "At NxtLearn, you don't just learn — you grow. We guide you step by step, ensuring that every learner gains confidence, skills, and real results. "
              }
              <span className="font-semibold text-foreground">{"Because your success is our mission. 🌟"}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
